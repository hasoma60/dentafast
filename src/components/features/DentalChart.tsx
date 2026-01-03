import { useState } from 'react';
import { clsx } from 'clsx';
import type { ToothCondition } from '../../types';

interface DentalChartProps {
  conditions: ToothCondition[];
  onToothClick?: (toothNumber: number) => void;
  interactive?: boolean;
}

// Tooth numbers - Universal Numbering System
const upperTeeth = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];
const lowerTeeth = [32, 31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17];

const conditionColors: Record<string, string> = {
  healthy: 'bg-green-100 border-green-400 text-green-700',
  cavity: 'bg-yellow-100 border-yellow-400 text-yellow-700',
  filling: 'bg-blue-100 border-blue-400 text-blue-700',
  crown: 'bg-purple-100 border-purple-400 text-purple-700',
  crown_needed: 'bg-orange-100 border-orange-400 text-orange-700',
  root_canal: 'bg-indigo-100 border-indigo-400 text-indigo-700',
  root_canal_needed: 'bg-red-100 border-red-400 text-red-700',
  extraction_needed: 'bg-red-200 border-red-500 text-red-800',
  missing: 'bg-gray-200 border-gray-400 text-gray-500',
  implant: 'bg-teal-100 border-teal-400 text-teal-700',
};

const conditionLabels: Record<string, string> = {
  healthy: 'Healthy',
  cavity: 'Cavity',
  filling: 'Filling',
  crown: 'Crown',
  crown_needed: 'Crown Needed',
  root_canal: 'Root Canal',
  root_canal_needed: 'RCT Needed',
  extraction_needed: 'Extract',
  missing: 'Missing',
  implant: 'Implant',
};

export function DentalChart({ conditions, onToothClick, interactive = true }: DentalChartProps) {
  const [selectedTooth, setSelectedTooth] = useState<number | null>(null);
  const [hoveredTooth, setHoveredTooth] = useState<number | null>(null);

  const getToothCondition = (toothNumber: number): ToothCondition | undefined => {
    return conditions.find((c) => c.toothNumber === toothNumber);
  };

  const getToothStyle = (toothNumber: number): string => {
    const condition = getToothCondition(toothNumber);
    if (condition) {
      return conditionColors[condition.condition] || 'bg-gray-100 border-gray-300';
    }
    return 'bg-white border-gray-300 hover:border-dental-400';
  };

  const handleToothClick = (toothNumber: number) => {
    if (!interactive) return;
    setSelectedTooth(selectedTooth === toothNumber ? null : toothNumber);
    onToothClick?.(toothNumber);
  };

  const ToothButton = ({ number }: { number: number }) => {
    const condition = getToothCondition(number);
    const isSelected = selectedTooth === number;
    const isHovered = hoveredTooth === number;

    return (
      <button
        onClick={() => handleToothClick(number)}
        onMouseEnter={() => setHoveredTooth(number)}
        onMouseLeave={() => setHoveredTooth(null)}
        className={clsx(
          'w-10 h-12 rounded-lg border-2 flex flex-col items-center justify-center text-xs font-medium transition-all',
          getToothStyle(number),
          isSelected && 'ring-2 ring-dental-500 ring-offset-2',
          interactive && 'cursor-pointer',
          !interactive && 'cursor-default'
        )}
        disabled={!interactive}
      >
        <span className="font-bold">{number}</span>
        {condition && (
          <span className="text-[8px] leading-tight">
            {condition.condition === 'missing' ? 'X' : '●'}
          </span>
        )}
      </button>
    );
  };

  return (
    <div className="space-y-6">
      {/* Chart */}
      <div className="bg-gray-50 rounded-xl p-6">
        {/* Upper Teeth */}
        <div className="mb-2">
          <p className="text-xs text-gray-500 mb-2 text-center">Upper (Maxillary)</p>
          <div className="flex justify-center gap-1">
            {upperTeeth.map((num) => (
              <ToothButton key={num} number={num} />
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 my-4">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="text-xs text-gray-400">R</span>
          <span className="text-xs text-gray-400">L</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        {/* Lower Teeth */}
        <div>
          <div className="flex justify-center gap-1">
            {lowerTeeth.map((num) => (
              <ToothButton key={num} number={num} />
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center">Lower (Mandibular)</p>
        </div>
      </div>

      {/* Tooth Details (when selected or hovered) */}
      {(selectedTooth || hoveredTooth) && (
        <div className="bg-dental-50 rounded-lg p-4">
          <h4 className="text-sm font-medium text-dental-900">
            Tooth #{selectedTooth || hoveredTooth}
          </h4>
          {(() => {
            const condition = getToothCondition(selectedTooth || hoveredTooth || 0);
            if (condition) {
              return (
                <div className="mt-2 space-y-1">
                  <p className="text-sm text-dental-700">
                    <span className="font-medium">Condition:</span>{' '}
                    {conditionLabels[condition.condition] || condition.condition}
                  </p>
                  {condition.surface && (
                    <p className="text-sm text-dental-700">
                      <span className="font-medium">Surface:</span> {condition.surface}
                    </p>
                  )}
                  {condition.notes && (
                    <p className="text-sm text-dental-700">
                      <span className="font-medium">Notes:</span> {condition.notes}
                    </p>
                  )}
                </div>
              );
            }
            return <p className="text-sm text-dental-600 mt-1">No conditions recorded</p>;
          })()}
        </div>
      )}

      {/* Legend */}
      <div className="border-t border-gray-200 pt-4">
        <p className="text-xs font-medium text-gray-500 mb-2">Legend</p>
        <div className="flex flex-wrap gap-2">
          {Object.entries(conditionLabels).map(([key, label]) => (
            <div
              key={key}
              className={clsx(
                'px-2 py-1 rounded text-xs font-medium border',
                conditionColors[key]
              )}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
