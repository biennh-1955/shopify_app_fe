import { useState, useRef, useEffect } from 'react';
import { HexColorPicker, HexColorInput } from 'react-colorful';
import './ColorSwatch.css';

interface Props {
    label: string;
    color: string;
    onChange: (color: string) => void;
}

export default function ColorSwatch({ label, color, onChange }: Props) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="color-swatch-wrap" ref={ref}>
            <button type="button" className="color-swatch-trigger" onClick={() => setOpen((o) => !o)}>
                <span className="color-circle" style={{ background: color }} />
                <span className="color-label">{label}</span>
            </button>

            {open && (
                <div className="color-popover">
                    <HexColorPicker color={color} onChange={onChange} />
                    <div className="hex-input-row">
                        <span>#</span>
                        <HexColorInput color={color} onChange={onChange} prefixed={false} />
                    </div>
                </div>
            )}
        </div>
    );
}