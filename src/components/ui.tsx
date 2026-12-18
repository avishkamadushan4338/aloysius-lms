import type { CSSProperties, ReactNode } from 'react';

export function PageHead({ eyebrow, title, children }: { eyebrow: ReactNode; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="page-head">
      <div className="titles">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="display">{title}</h1>
      </div>
      {children}
    </div>
  );
}

export function Bar({ pct, thick, brand, style }: { pct: number; thick?: boolean; brand?: boolean; style?: CSSProperties }) {
  return (
    <div className={`bar${thick ? ' thick' : ''}${brand ? ' brand' : ''}`} style={style}>
      <span style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} />
    </div>
  );
}

/** Donut used for attendance: amber arc on a neutral track. */
export function Ring({ pct, size, thickness, children }: { pct: number; size: number; thickness: number; children: ReactNode }) {
  return (
    <div
      className="ring"
      style={{ width: size, height: size, background: `conic-gradient(var(--amber) 0 ${pct}%, var(--surface2) ${pct}% 100%)` }}
      role="img"
      aria-label={`${pct}%`}
    >
      <div style={{ width: size - thickness * 2, height: size - thickness * 2 }}>{children}</div>
    </div>
  );
}

export function Toggle({ label, on, onFlip }: { label: string; on: boolean; onFlip: () => void }) {
  return (
    <button className="toggle-row" role="switch" aria-checked={on} onClick={onFlip}>
      <span>{label}</span>
      <span className={`switch${on ? ' on' : ''}`} />
    </button>
  );
}

export function Modal({ onClose, children, wide }: { onClose: () => void; children: ReactNode; wide?: number }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" style={wide ? { maxWidth: wide, padding: 0, gap: 0 } : undefined} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        {children}
      </div>
    </div>
  );
}
