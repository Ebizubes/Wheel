import { useState } from 'react';
import { Plus, RotateCw } from 'lucide-react';
import type { Wheel } from './types';
import { generateId, getColor } from './utils';
import WheelCard from './components/WheelCard';

function createDefaultWheel(): Wheel {
  return {
    id: generateId(),
    title: 'New Wheel',
    segments: [
      { id: generateId(), label: 'Option A', weight: 1, color: getColor(0) },
      { id: generateId(), label: 'Option B', weight: 1, color: getColor(1) },
      { id: generateId(), label: 'Option C', weight: 1, color: getColor(2) },
    ],
    isSpinning: false,
    winner: null,
  };
}

export default function App() {
  const [wheels, setWheels] = useState<Wheel[]>([createDefaultWheel()]);

  function addWheel() {
    setWheels(prev => [...prev, createDefaultWheel()]);
  }

  function updateWheel(updated: Wheel) {
    setWheels(prev => prev.map(w => (w.id === updated.id ? updated : w)));
  }

  function deleteWheel(id: string) {
    setWheels(prev => prev.filter(w => w.id !== id));
  }

  function spinAll() {
    // Trigger spin on each wheel card by dispatching a custom event
    window.dispatchEvent(new CustomEvent('spin-all'));
  }

  const anySpinning = wheels.some(w => w.isSpinning);
  const canSpinAll = wheels.some(w => w.segments.length >= 2) && !anySpinning;

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-slate-900/80 backdrop-blur-md border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Wheel Picker
          </h1>
          <div className="flex gap-3">
            <button
              onClick={spinAll}
              disabled={!canSpinAll}
              className="flex items-center gap-2 bg-purple-600 hover:bg-purple-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-semibold px-5 py-2 rounded-xl transition-colors"
              aria-label="Spin all wheels"
            >
              <RotateCw size={18} className={anySpinning ? 'animate-spin' : ''} />
              Spin All
            </button>
            <button
              onClick={addWheel}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-semibold px-5 py-2 rounded-xl transition-colors"
              aria-label="Add a new wheel"
            >
              <Plus size={18} />
              Add Wheel
            </button>
          </div>
        </div>
      </header>

      {/* Dashboard Grid */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {wheels.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-slate-400 text-lg mb-4">No wheels yet. Add one to get started!</p>
            <button
              onClick={addWheel}
              className="flex items-center gap-2 mx-auto bg-green-600 hover:bg-green-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              aria-label="Add a new wheel"
            >
              <Plus size={20} />
              Add Your First Wheel
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {wheels.map(wheel => (
              <WheelCard
                key={wheel.id}
                wheel={wheel}
                onUpdate={updateWheel}
                onDelete={deleteWheel}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
