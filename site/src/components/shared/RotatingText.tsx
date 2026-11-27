'use client';
import { cn } from '@/utils/cn';
import { ReactNode, useEffect, useState } from 'react';

export interface RotatingItem {
  label: string;
  icon?: ReactNode;
}

interface RotatingTextProps {
  items: RotatingItem[];
  intervalMs?: number;
  className?: string;
}

/**
 * Cycles through `items` (optional icon + label) with a fade/slide. Every item stays in the DOM, stacked in one grid
 * cell, so the widest one reserves the space (no layout jump). Screen readers get the full list once instead of the
 * changing text.
 */
const RotatingText = ({ items, intervalMs = 2800, className }: RotatingTextProps) => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (items.length < 2) {
      return;
    }
    const id = setInterval(() => setActive((current) => (current + 1) % items.length), intervalMs);
    return () => clearInterval(id);
  }, [items.length, intervalMs]);

  return (
    <span className={cn('relative inline-grid text-left', className)}>
      <span className="sr-only">{items.map((item) => item.label).join(', ')}</span>
      {items.map((item, index) => (
        <span
          key={item.label}
          aria-hidden
          className={cn(
            'col-start-1 row-start-1 inline-flex items-center gap-2 justify-self-center whitespace-nowrap transition-all duration-500 ease-out motion-reduce:transition-none sm:justify-self-start',
            index === active ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0',
          )}>
          {item.icon}
          {item.label}
        </span>
      ))}
    </span>
  );
};

export default RotatingText;
