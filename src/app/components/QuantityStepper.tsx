import { Minus, Plus } from 'lucide-react';
import { MAX_QTY } from '../cart/CartContext';

interface Props {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  size?: 'sm' | 'md';
  label?: string;
}

export function QuantityStepper({ value, onChange, min = 1, size = 'md', label = 'Quantidade' }: Props) {
  const btn = size === 'sm' ? 'w-8 h-8' : 'w-11 h-11';
  const icon = size === 'sm' ? 14 : 18;
  return (
    <div
      className="inline-flex items-center rounded-full bg-white"
      style={{ border: '1.5px solid #e8dece' }}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        className={`${btn} rounded-full flex items-center justify-center transition-colors hover:bg-[#F7F3E9] disabled:opacity-30 disabled:hover:bg-transparent`}
        style={{ color: '#4A2E1F' }}
        aria-label="Diminuir quantidade"
      >
        <Minus size={icon} />
      </button>
      <span
        className={`${size === 'sm' ? 'w-7 text-sm' : 'w-9 text-base'} text-center font-semibold tabular-nums`}
        style={{ color: '#4A2E1F' }}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QTY}
        className={`${btn} rounded-full flex items-center justify-center transition-colors hover:bg-[#F7F3E9] disabled:opacity-30`}
        style={{ color: '#4A2E1F' }}
        aria-label="Aumentar quantidade"
      >
        <Plus size={icon} />
      </button>
    </div>
  );
}
