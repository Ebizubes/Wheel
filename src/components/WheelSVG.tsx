import { motion } from 'framer-motion';
import type { Segment } from '../types';
import { describeArc, getSegmentAngle, polarToCartesian } from '../utils';

type Props = {
  segments: Segment[];
  rotation: number;
  isSpinning: boolean;
  onSpinEnd?: () => void;
};

const SIZE = 280;
const CX = SIZE / 2;
const CY = SIZE / 2;
const RADIUS = SIZE / 2 - 10;

export default function WheelSVG({ segments, rotation, isSpinning, onSpinEnd }: Props) {
  if (segments.length === 0) {
    return (
      <div className="flex items-center justify-center" style={{ width: SIZE, height: SIZE }}>
        <div className="rounded-full border-4 border-dashed border-slate-600 flex items-center justify-center"
          style={{ width: SIZE - 20, height: SIZE - 20 }}>
          <span className="text-slate-500 text-sm">Add segments</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative" style={{ width: SIZE, height: SIZE }}>
      {/* Pointer */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 z-10">
        <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-t-[20px] border-l-transparent border-r-transparent border-t-yellow-400 drop-shadow-lg" />
      </div>

      <motion.svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        animate={{ rotate: rotation }}
        transition={
          isSpinning
            ? { duration: 4 + Math.random() * 2, ease: [0.15, 0.85, 0.35, 1] }
            : { duration: 0 }
        }
        onAnimationComplete={() => {
          if (isSpinning && onSpinEnd) onSpinEnd();
        }}
        style={{ originX: '50%', originY: '50%' }}
      >
        {segments.map((seg, i) => {
          const { start, end } = getSegmentAngle(segments, i);
          const mid = (start + end) / 2;
          const labelPos = polarToCartesian(CX, CY, RADIUS * 0.65, mid);
          const arcAngle = end - start;

          return (
            <g key={seg.id}>
              <path d={describeArc(CX, CY, RADIUS, start, end)} fill={seg.color} stroke="#0f172a" strokeWidth="2" />
              {arcAngle > 15 && (
                <text
                  x={labelPos.x}
                  y={labelPos.y}
                  fill="white"
                  fontSize={arcAngle < 30 ? 9 : 11}
                  fontWeight="bold"
                  textAnchor="middle"
                  dominantBaseline="central"
                  style={{ pointerEvents: 'none', textShadow: '0 1px 3px rgba(0,0,0,0.6)' }}
                >
                  {seg.label.length > 10 ? seg.label.slice(0, 9) + '...' : seg.label}
                </text>
              )}
            </g>
          );
        })}
        {/* Center circle */}
        <circle cx={CX} cy={CY} r={18} fill="#1e293b" stroke="#475569" strokeWidth="3" />
      </motion.svg>
    </div>
  );
}
