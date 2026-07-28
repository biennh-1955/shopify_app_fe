import { useState, type ReactNode } from 'react';
import './CollapsibleSection.css';

interface Props {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

export default function CollapsibleSection({ title, defaultOpen = true, children }: Props) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="section">
      <button type="button" className="section-header" onClick={() => setOpen((o) => !o)}>
        <span>{title}</span>
        <span className={`chevron ${open ? 'chevron-open' : ''}`}>▾</span>
      </button>
      {open && <div className="section-body">{children}</div>}
    </div>
  );
}