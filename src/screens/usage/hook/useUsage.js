// hook/useUsage.js  ✅ REEMPLAZA este archivo
import { URL_BACK } from '@/models/endpoints/endpoints.model';
import { useEffect, useMemo, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import apiQueryUsage from '../api/apiQueryUsage'; // tu hook HTTP actual

const WINDOW_MS = 10 * 60 * 1000; // últimos 10 minutos
const WS_ORIGIN = URL_BACK.replace(/\/+$/, ''); // sin barra final. ej: http://192.168.1.34:3000

const keepLastWindow = (obj) => {
    const now = Date.now();
    const from = now - WINDOW_MS;
    const out = {};
    for (const [field, arr] of Object.entries(obj || {})) {
        const filtered = (arr || []).filter(p => new Date(p._time).getTime() >= from);
        if (filtered.length) out[field] = filtered;
    }
    return out;
};

export default function useUsage(medidor) {
    const [mode, setMode] = useState('realtime');

    // ===== HTTP (igual que antes) =====
    const { dataByField: httpData, isLoading: httpLoading, refetch } =
        apiQueryUsage(medidor, mode);

    // ===== SOLO realtime por WebSocket =====
    const [rtData, setRtData] = useState({});
    const [rtLoading, setRtLoading] = useState(false);
    const socketRef = useRef(null);

    useEffect(() => {
        if (!medidor) return;

        if (mode !== 'realtime') {
            // cierra WS si quedó abierto
            if (socketRef.current) {
                try {
                    socketRef.current.emit('unsubscribe');
                    socketRef.current.disconnect();
                } catch { }
                socketRef.current = null;
            }
            // HTTP normal
            refetch();
            return;
        }

        // ---- Tiempo real: semilla + WS ----
        let mounted = true;
        setRtLoading(true);
        setRtData({});

        // 1) Semilla por HTTP (para no arrancar vacío)
        (async () => {
            try {
                const seed = await apiQueryUsage(medidor, 'realtime').queryFn?.() // si tu hook expone .queryFn
                    ?? (await apiQueryUsage(medidor, 'realtime')).dataByField        // fallback si no
                    ?? {};
                if (!mounted) return;
                setRtData(keepLastWindow(seed || {}));
            } catch {
                // si falla, seguimos igual con WS
            } finally {
                if (mounted) setRtLoading(false);
            }
        })();

        // 2) Conexión WS
        const socket = io(`${WS_ORIGIN}/usage`, {
            path: '/socket.io',               // 👈 debe coincidir con tu Nest Gateway
            transports: ['websocket'],
            reconnection: true,
            reconnectionAttempts: Infinity,
            reconnectionDelay: 1000,
        });
        socketRef.current = socket;

        socket.on('connect', () => {
            console.log('[WS] connected', socket.id);
            socket.emit('subscribe', { measurement: medidor, periodMs: 3000 });
        });

        socket.on('usage', (point) => {
            // { measurement, field, _time, _value }
            setRtData(prev => {
                const arr = prev[point.field] || [];
                const next = {
                    ...prev,
                    [point.field]: [...arr, { _time: point._time, _value: Number(point._value) || 0 }],
                };
                return keepLastWindow(next);
            });
        });

        socket.on('connect_error', (e) => console.warn('[WS] connect_error', e?.message || e));
        socket.on('error', (e) => console.warn('[WS] error', e?.message || e));

        return () => {
            mounted = false;
            try {
                socket.emit('unsubscribe');
                socket.disconnect();
            } catch { }
            socketRef.current = null;
        };
    }, [mode, medidor, refetch]);

    // ========= salida del hook =========
    const fields = useMemo(() => {
        const source = mode === 'realtime' ? rtData : (httpData || {});
        return Object.keys(source);
    }, [mode, rtData, httpData]);

    const dataByField = mode === 'realtime' ? rtData : (httpData || {});
    const isLoading = mode === 'realtime' ? rtLoading : httpLoading;

    const handleChangeMode = (value) => setMode(value);

    return { isLoading, fields, dataByField, mode, handleChangeMode };
}
