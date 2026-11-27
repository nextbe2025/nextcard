'use client';
import { cn } from '@/utils/cn';
import { useEffect, useState } from 'react';

interface RotatingTextProps {
  items: string[];
  intervalMs?: number;
  className?: string;
}

/**
 * Cycles through `items` with a fade/slide. Every item stays in the DOM, stacked in one grid cell, so the widest
 * one reserves the space (no layout jump). Screen readers get the full list once instead of the changing text.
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
      <span className="sr-only">{items.join(', ')}</span>
      {items.map((item, index) => (
        <span
          key={item}
          aria-hidden
          className={cn(
            'col-start-1 row-start-1 whitespace-nowrap transition-all duration-500 ease-out motion-reduce:transition-none',
            index === active ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0',
          )}>
          {item}
        </span>
      ))}
    </span>
  );
};

export default RotatingText;
