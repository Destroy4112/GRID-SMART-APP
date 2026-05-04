import { http } from "@/config/axios.config";
import { ENDPOINTS } from "@/models/endpoints/endpoints.model";

const URL = ENDPOINTS.INFLUX;

export async function getAllSeriesByField(measurement, mode = 'realtime') {
    try {
        const path = `${URL}/series-all/${encodeURIComponent(measurement)}?mode=${mode}&order=asc`;
        const res = await http.get(path, { headers: { "Cache-Control": "no-cache" } });
        const obj = res.data || {};

        const normalized = {};
        for (const [field, arr] of Object.entries(obj)) {
            const rows = (arr || [])
                .map(r => ({ _time: r._time, _value: Number(r._value) }))
                .filter(r => Number.isFinite(new Date(r._time).getTime()) && Number.isFinite(r._value))
                .sort((a, b) => new Date(a._time) - new Date(b._time));
            if (rows.length) normalized[field] = rows;
        }
        return normalized;
    } catch (error) {
        throw error;
    }
}