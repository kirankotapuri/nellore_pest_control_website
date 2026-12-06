import React, { useState, useRef } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterCompareProps {
  beforeSrc?: string;
  afterSrc?: string;
  alt: string;
}

export const BeforeAfterCompare: React.FC<BeforeAfterCompareProps> = ({
  beforeSrc = '/images/termite-before-after.jpg',
  afterSrc = '/images/piping-site.jpg',
  alt,
}) => {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.round(Math.max(5, Math.min(95, pct))));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setDragging(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(5, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(95, p + 5));
    }
  };

  return (
    <div className="rounded-3xl overflow-hidden border border-slate-700 bg-slate-900 shadow-xl">
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={alt}
        aria-valuemin={5}
        aria-valuemax={95}
        aria-valuenow={position}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative w-full h-64 sm:h-80 select-none overflow-hidden touch-none cursor-ew-resize"
      >
        {/* AFTER Layer (Base full width) */}
        <img
          src={afterSrc}
          alt="Protected structure with pre-construction HDPE anti-termite piping"
          loading="lazy"
          decoding="async"
          width={800}
          height={450}
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* BEFORE Layer (Clipped from right based on slider position) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeSrc}
            alt="Unprotected wooden structure with termite mud-tube damage"
            loading="lazy"
            decoding="async"
            width={800}
            height={450}
            draggable={false}
            className="w-full h-full object-cover object-left"
          />
          <div className="absolute inset-0 bg-rose-950/15" />
        </div>

        {/* Interactive Divider Line & Drag Handle */}
        <div
          className="absolute inset-y-0 w-0.5 bg-teal-300 shadow-[0_0_14px_rgba(45,212,191,0.95)] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-teal-500 text-slate-950 flex items-center justify-center shadow-xl border-2 border-white">
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>

        {/* Labels */}
        <span className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-rose-950/90 border border-rose-400/60 text-rose-100 text-xs font-semibold pointer-events-none">
          Before: Termite Damage
        </span>
        <span className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-teal-950/90 border border-teal-400/60 text-teal-100 text-xs font-semibold pointer-events-none">
          After: Piping Protected
        </span>

        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-slate-950/80 border border-slate-700 text-slate-200 text-xs font-medium pointer-events-none">
          Drag left or right to compare
        </span>
      </div>
    </div>
  );
};
