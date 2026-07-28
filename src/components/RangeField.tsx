interface Props {
    label: string;
    value: number;
    min?: number;
    max?: number;
    unit?: string;
    onChange: (value: number) => void;
}

export default function RangeField({ label, value, min = 0, max = 20, unit = 'px', onChange }: Props) {
    return (
        <div className="field">
            <label>{label}</label>
            <div className="range-row">
                <input
                    type="range"
                    min={min}
                    max={max}
                    value={value}
                    onChange={(e) => onChange(Number(e.target.value))}
                />
                <span className="range-value">{value} {unit}</span>
            </div>
        </div>
    );
}