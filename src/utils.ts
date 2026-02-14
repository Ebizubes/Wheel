const COLORS = [
  '#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4',
  '#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6', '#f59e0b',
  '#6366f1', '#d946ef', '#0ea5e9', '#84cc16', '#e11d48',
];

export function getColor(index: number): string {
  return COLORS[index % COLORS.length];
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

export function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

export function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number): string {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return [
    'M', cx, cy,
    'L', start.x, start.y,
    'A', r, r, 0, largeArc, 0, end.x, end.y,
    'Z',
  ].join(' ');
}

export function pickWinner(segments: { id: string; weight: number }[]): string {
  const totalWeight = segments.reduce((sum, s) => sum + s.weight, 0);
  let rand = Math.random() * totalWeight;
  for (const seg of segments) {
    rand -= seg.weight;
    if (rand <= 0) return seg.id;
  }
  return segments[segments.length - 1].id;
}

export function getSegmentAngle(segments: { weight: number }[], index: number): { start: number; end: number } {
  const totalWeight = segments.reduce((sum, s) => sum + s.weight, 0);
  let start = 0;
  for (let i = 0; i < index; i++) {
    start += (segments[i].weight / totalWeight) * 360;
  }
  const end = start + (segments[index].weight / totalWeight) * 360;
  return { start, end };
}
