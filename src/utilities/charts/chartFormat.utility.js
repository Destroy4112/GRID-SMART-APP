// utils/chartFormat.js
export function toRows(data = []) {
  return (data || [])
    .map(d => [new Date(d._time).getTime(), Number(d._value)])
    .filter(([t, v]) => Number.isFinite(t) && Number.isFinite(v))
    .sort((a, b) => a[0] - b[0]);
}

export function fmtY(v, unit = 'W') {
  if (v == null || isNaN(v)) return '';
  const abs = Math.abs(v);
  if (abs >= 1_000_000) return (v / 1_000_000).toFixed(2) + 'M ' + unit;
  if (abs >= 1_000)     return (v / 1_000).toFixed(2) + 'k ' + unit;
  return Number(v).toLocaleString() + ' ' + unit;
}

export function labelFromTime(ts, mode) {
  const d = new Date(ts);
  if (mode === 'day')   return d.toLocaleTimeString([], { hour12: false, hour: '2-digit' }) + 'h';
  if (mode === 'week')  return d.toLocaleDateString([], { weekday: 'short' });
  if (mode === 'month') return d.toLocaleDateString([], { day: '2-digit' });
  return d.toLocaleDateString([], { month: 'short' }); // year
}

export function sparseLabels(timestamps, mode, N = 6) {
  const len = timestamps.length || 0;
  if (!len) return [];
  const step = Math.max(1, Math.floor(len / N));
  return timestamps.map((t, i) => (i % step === 0 ? (
    mode === 'realtime'
      ? new Date(t).toLocaleTimeString([], { hour12: false })
      : labelFromTime(t, mode)
  ) : ''));
}
