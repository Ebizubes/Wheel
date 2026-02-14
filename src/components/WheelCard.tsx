import { useState, useEffect, useRef } from 'react';
import { Trash2, Plus, RotateCw, Pencil, Check, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import type { Wheel, Segment } from '../types';
import { generateId, getColor, getSegmentAngle, pickWinner } from '../utils';
import WheelSVG from './WheelSVG';

type Props = {
  wheel: Wheel;
  onUpdate: (wheel: Wheel) => void;
  onDelete: (id: string) => void;
};

export default function WheelCard({ wheel, onUpdate, onDelete }: Props) {
  const [newLabel, setNewLabel] = useState('');
  const [newWeight, setNewWeight] = useState('1');
  const [rotation, setRotation] = useState(0);
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState(wheel.title);

  function addSegment() {
    const label = newLabel.trim();
    if (!label) return;
    const weight = Math.max(1, parseInt(newWeight) || 1);
    const seg: Segment = {
      id: generateId(),
      label,
      weight,
      color: getColor(wheel.segments.length),
    };
    onUpdate({ ...wheel, segments: [...wheel.segments, seg] });
    setNewLabel('');
    setNewWeight('1');
  }

  function removeSegment(segId: string) {
    onUpdate({ ...wheel, segments: wheel.segments.filter(s => s.id !== segId), winner: wheel.winner?.id === segId ? null : wheel.winner });
  }

  function spin() {
    if (wheel.isSpinning || wheel.segments.length < 2) return;

    const winnerId = pickWinner(wheel.segments);
    const winnerIndex = wheel.segments.findIndex(s => s.id === winnerId);
    const { start, end } = getSegmentAngle(wheel.segments, winnerIndex);
    const midAngle = (start + end) / 2;

    // We need the pointer (at top = 0 degrees) to land on the winner segment.
    // The wheel rotates clockwise. To land on midAngle, we rotate so that segment is at top.
    const targetAngle = 360 - midAngle;
    const fullSpins = 5 + Math.floor(Math.random() * 5);
    const newRotation = rotation + fullSpins * 360 + targetAngle - (rotation % 360);

    setRotation(newRotation);
    onUpdate({ ...wheel, isSpinning: true, winner: null });

    // Store winner to set after animation
    (window as unknown as Record<string, string>)[`__winner_${wheel.id}`] = winnerId;
  }

  function onSpinEnd() {
    const winnerId = (window as unknown as Record<string, string>)[`__winner_${wheel.id}`];
    const winner = wheel.segments.find(s => s.id === winnerId) || null;
    onUpdate({ ...wheel, isSpinning: false, winner });

    // Fire confetti
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
    });
  }

  const spinFnRef = useRef(spin);
  spinFnRef.current = spin;

  useEffect(() => {
    const handler = () => spinFnRef.current();
    window.addEventListener('spin-all', handler);
    return () => window.removeEventListener('spin-all', handler);
  }, []);

  function saveTitle() {
    onUpdate({ ...wheel, title: titleDraft.trim() || 'Untitled Wheel' });
    setEditingTitle(false);
  }

  return (
    <div className="bg-slate-800 rounded-2xl p-5 shadow-xl border border-slate-700 flex flex-col items-center gap-4">
      {/* Title */}
      <div className="flex items-center gap-2 w-full">
        {editingTitle ? (
          <div className="flex items-center gap-1 flex-1">
            <input
              className="bg-slate-700 text-white rounded px-2 py-1 text-lg font-bold flex-1 outline-none focus:ring-2 focus:ring-blue-500"
              value={titleDraft}
              onChange={e => setTitleDraft(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && saveTitle()}
              autoFocus
            />
            <button onClick={saveTitle} className="p-1 hover:text-green-400 transition-colors" aria-label="Save title">
              <Check size={16} />
            </button>
            <button onClick={() => { setEditingTitle(false); setTitleDraft(wheel.title); }} className="p-1 hover:text-red-400 transition-colors" aria-label="Cancel edit">
              <X size={16} />
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-lg font-bold flex-1 truncate">{wheel.title}</h2>
            <button onClick={() => setEditingTitle(true)} className="p-1 hover:text-blue-400 transition-colors" aria-label="Edit title">
              <Pencil size={14} />
            </button>
          </>
        )}
        <button onClick={() => onDelete(wheel.id)} className="p-1 hover:text-red-400 transition-colors" aria-label="Delete wheel">
          <Trash2 size={16} />
        </button>
      </div>

      {/* Wheel SVG */}
      <WheelSVG segments={wheel.segments} rotation={rotation} isSpinning={wheel.isSpinning} onSpinEnd={onSpinEnd} />

      {/* Winner */}
      {wheel.winner && !wheel.isSpinning && (
        <div className="bg-yellow-400/10 border border-yellow-400/30 rounded-lg px-4 py-2 text-center animate-pulse">
          <span className="text-yellow-400 font-bold text-lg">{wheel.winner.label}</span>
        </div>
      )}

      {/* Spin Button */}
      <button
        onClick={spin}
        disabled={wheel.isSpinning || wheel.segments.length < 2}
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-semibold px-6 py-2 rounded-xl transition-colors"
        aria-label="Spin this wheel"
      >
        <RotateCw size={18} className={wheel.isSpinning ? 'animate-spin' : ''} />
        {wheel.isSpinning ? 'Spinning...' : 'Spin'}
      </button>

      {/* Segment List */}
      <div className="w-full space-y-1 max-h-40 overflow-y-auto">
        {wheel.segments.map(seg => (
          <div key={seg.id} className="flex items-center gap-2 text-sm">
            <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: seg.color }} />
            <span className="flex-1 truncate">{seg.label}</span>
            <span className="text-slate-400">w:{seg.weight}</span>
            <button onClick={() => removeSegment(seg.id)} className="p-0.5 hover:text-red-400 transition-colors" aria-label={`Remove ${seg.label}`}>
              <X size={14} />
            </button>
          </div>
        ))}
      </div>

      {/* Add Segment */}
      <div className="flex gap-2 w-full">
        <input
          className="bg-slate-700 text-white rounded-lg px-3 py-1.5 text-sm flex-1 outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400"
          placeholder="Label"
          value={newLabel}
          onChange={e => setNewLabel(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addSegment()}
        />
        <input
          className="bg-slate-700 text-white rounded-lg px-3 py-1.5 text-sm w-16 outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400"
          placeholder="Wt"
          type="number"
          min={1}
          value={newWeight}
          onChange={e => setNewWeight(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addSegment()}
        />
        <button
          onClick={addSegment}
          className="bg-green-600 hover:bg-green-500 text-white px-3 py-1.5 rounded-lg transition-colors"
          aria-label="Add segment"
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}
