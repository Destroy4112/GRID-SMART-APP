// components/Chart.js
import React, { useEffect, useMemo, useRef } from 'react';
import { View, Text, useWindowDimensions } from 'react-native';
import { LineChart, BarChart } from 'react-native-gifted-charts';

const MS = 60 * 1000;
const hhmm = (t) => {
  const d = new Date(t);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
};

function fmtY(v, unit = 'W') {
  const n = Number(v);
  if (!isFinite(n)) return '';
  return `${n.toLocaleString()} ${unit}`;
}

function xLabelByMode(ts, mode) {
  const d = new Date(ts);
  switch (mode) {
    case 'day':
      return `${String(d.getHours()).padStart(2, '0')}:00`; // 00:00, 01:00...
    case 'week':
      return d.toLocaleDateString(undefined, { weekday: 'short' }); // lun, mar...
    case 'month':
      return String(d.getDate()); // 1, 2, 3...
    case 'year':
      return d.toLocaleDateString(undefined, { month: 'short' }); // ene, feb...
    default:
      return '';
  }
}

export default function Chart({ data, mode, title, unit = 'W', height }) {
  const { width } = useWindowDimensions();
  const chartRef = useRef(null);

  const safe = Array.isArray(data) ? data : [];
  const len = safe.length;

  // Y max
  const maxRaw = len ? Math.max(...safe.map(d => Number(d?._value || 0))) : 0;
  const maxValue = maxRaw > 0 ? maxRaw * 1.1 : 1;

  // ====================== TIEMPO REAL (línea + tooltip) ======================
  if (mode === 'realtime') {
    const windowed = safe.slice(-600); // ajusta según tu frecuencia

    const points = useMemo(() => {
      return windowed.map(it => {
        const t = new Date(it?._time).getTime();
        return {
          value: Number(it?._value || 0),
          label: hhmm(t),           // el tooltip leerá esta hora
          frontColor: '#177AD5',
        };
      });
    }, [windowed]);

    const spacing = useMemo(() => {
      const target = Math.min(45, Math.max(25, points.length || 1));
      const s = Math.floor((width - 32) / target);
      return Math.max(8, Math.min(18, s));
    }, [width, points.length]);

    // Autoscroll al final cuando entra un punto nuevo
    useEffect(() => {
      const id = setTimeout(() => chartRef.current?.scrollToEnd?.(), 20);
      return () => clearTimeout(id);
    }, [points.length]);

    return (
      <LineChart
        ref={chartRef}
        data={points}
        curved
        areaChart
        hideDataPoints
        isAnimated={false}
        noOfSections={5}
        maxValue={maxValue}
        height={height}

        // Eje X oculto
        xAxisLabelsHeight={0}
        xAxisThickness={0}

        // Eje Y / rejilla
        yAxisThickness={1}
        yAxisColor="#CBD5E1"
        yAxisTextStyle={{ color: '#64748B', fontSize: 11 }}
        rulesType="solid"
        rulesColor="#E2E8F0"

        // Scroll horizontal
        spacing={spacing}
        initialSpacing={0}
        adjustToWidth={false}
        scrollToEnd
        showScrollIndicator={false}

        // Tooltip interactivo
        showPointerStrip
        pointerConfig={{
          pointerStripHeight: height - 8,
          pointerStripColor: '#CBD5E1',
          pointerStripWidth: 1,
          pointerColor: '#2563eb',
          radius: 3,
          pointerLabelComponent: (items) => {
            const p = Array.isArray(items) ? items[0] : items;
            const timeTxt = p?.label ?? '';
            const valTxt = fmtY(p?.value, unit);
            return (
              <View
                style={{
                  backgroundColor: 'white',
                  borderColor: '#E2E8F0',
                  borderWidth: 1,
                  borderRadius: 8,
                  paddingVertical: 6,
                  paddingHorizontal: 8,
                  shadowColor: '#000',
                  shadowOpacity: 0.06,
                  shadowRadius: 4,
                  elevation: 2,
                }}
              >
                <Text style={{ fontSize: 12, color: '#0f172a', fontWeight: '600' }}>{timeTxt}</Text>
                <Text style={{ fontSize: 12, color: '#334155' }}>{valTxt}</Text>
              </View>
            );
          },
          pointerLabelWidth: 88,
          pointerLabelHeight: 44,
          pointerLabelXOffset: 8,
          pointerLabelYOffset: -10,
          pointerStripUptoDataPoint: true,
          // activatePointersOnLongPress: true, // si prefieres solo con long-press
        }}
      />
    );
  }

  // ====================== AGREGADOS (barras con etiquetas) ======================
  const bars = useMemo(() => {
    return safe.map((item) => ({
      value: Number(item?._value || 0),
      label: xLabelByMode(item?._time, mode),
      frontColor: '#177AD5',
    }));
  }, [safe, mode]);

  // Calcula ancho de barra según la cantidad de barras y el ancho disponible
  const barWidth = useMemo(() => {
    const n = Math.max(1, bars.length);
    // margen horizontal ~32px; deja ~4px entre barras
    const est = Math.floor((width - 32) / n) - 4;
    return Math.max(10, Math.min(28, est)); // límites razonables
  }, [bars.length, width]);

  return (
    <BarChart
      data={bars}
      barWidth={barWidth}
      noOfSections={5}
      maxValue={maxValue}
      isAnimated
      height={height}

      // Eje X visible con tus etiquetas por modo
      xAxisThickness={1}
      xAxisColor="#CBD5E1"
      xAxisLabelsHeight={42}
      xAxisLabelTextStyle={{ color: '#475569', fontSize: 11 }}

      // Eje Y / rejilla
      yAxisThickness={1}
      yAxisColor="#CBD5E1"
      yAxisTextStyle={{ color: '#64748B', fontSize: 11 }}
      rulesType="solid"
      rulesColor="#E2E8F0"

      showValuesOnTopOfBars={false}
      barBorderTopLeftRadius={4}
      barBorderTopRightRadius={4}
    />
  );
}
