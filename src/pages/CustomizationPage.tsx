import { useState } from 'react';
import CollapsibleSection from '../components/CollapsibleSection';
import ColorSwatch from '../components/ColorSwatch';
import RangeField from '../components/RangeField';
import DiscountBoxPreview from '../components/DiscountBoxPreview';
import { type CustomizationState, BORDER_STYLES, BUTTON_VARIANTS } from '../types/customization';
import { defaultCustomization } from '../mock/mockData';
import './CustomizationPage.css';

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function CustomizationPage() {
    const [style, setStyle] = useState<CustomizationState>(defaultCustomization);
    const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
    const [savedMsg, setSavedMsg] = useState(false);

    const updateField = <K extends keyof CustomizationState>(key: K, value: CustomizationState[K]) => {
        setStyle((prev) => ({ ...prev, [key]: value }));
    };

    const handleSave = () => {
        // TODO: nối API PUT /customization ở bước sau
        console.log('Saving customization (local only):', style);
        setSavedMsg(true);
        setTimeout(() => setSavedMsg(false), 1500);
    };

    return (
        <div className="app-shell">
            <p className="breadcrumb">Embed on product page</p>

            <div className="panel">
                <div className="panel-toolbar">
                    <div className="device-toggle">
                        <button
                            className={device === 'desktop' ? 'active' : ''}
                            onClick={() => setDevice('desktop')}
                            type="button"
                        >
                        </button>
                        <button
                            className={device === 'mobile' ? 'active' : ''}
                            onClick={() => setDevice('mobile')}
                            type="button"
                        >
                        </button>
                    </div>
                    <button className="btn-save" onClick={handleSave} type="button">
                        {savedMsg ? 'Saved!' : 'Save'}
                    </button>
                </div>

                <div className="panel-body">
                    <aside className="sidebar">
                        <CollapsibleSection title="Discount box size">
                            <div className="field-row">
                                <div className="field">
                                    <label>Box width</label>
                                    <input
                                        type="number"
                                        value={style.input_width}
                                        onChange={(e) => updateField('input_width', e.target.value)}
                                    />
                                </div>
                                <div className="field">
                                    <label>Box height</label>
                                    <input
                                        type="number"
                                        value={style.input_height}
                                        onChange={(e) => updateField('input_height', e.target.value)}
                                    />
                                </div>
                            </div>
                        </CollapsibleSection>

                        <CollapsibleSection title="Discount box border">
                            <ColorSwatch
                                label="Border color"
                                color={style.border_color}
                                onChange={(c) => updateField('border_color', c)}
                            />
                            <div className="field">
                                <label>Border style</label>
                                <select
                                    value={style.input_border}
                                    onChange={(e) => updateField('input_border', e.target.value as CustomizationState['input_border'])}
                                >
                                    {BORDER_STYLES.map((s) => (
                                        <option key={s} value={s}>{capitalize(s)}</option>
                                    ))}
                                </select>
                            </div>
                            <RangeField
                                label="Border radius"
                                value={Number(style.input_border_radius)}
                                onChange={(v) => updateField('input_border_radius', String(v))}
                            />
                        </CollapsibleSection>

                        <CollapsibleSection title="Discount box color">
                            <ColorSwatch
                                label="Discount box color"
                                color={style.input_background_color}
                                onChange={(c) => updateField('input_background_color', c)}
                            />
                        </CollapsibleSection>

                        <CollapsibleSection title="Button">
                            <div className="field">
                                <label>Button type</label>
                                <select
                                    value={style.button_variant}
                                    onChange={(e) => updateField('button_variant', e.target.value as CustomizationState['button_variant'])}
                                >
                                    {BUTTON_VARIANTS.map((v) => (
                                        <option key={v} value={v}>{capitalize(v)}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="field-row">
                                <div className="field">
                                    <label>Button width</label>
                                    <input
                                        type="number"
                                        value={style.button_width}
                                        onChange={(e) => updateField('button_width', e.target.value)}
                                    />
                                </div>
                                <div className="field">
                                    <label>Button height</label>
                                    <input
                                        type="number"
                                        value={style.button_height}
                                        onChange={(e) => updateField('button_height', e.target.value)}
                                    />
                                </div>
                            </div>

                            <ColorSwatch
                                label="Button color"
                                color={style.button_background_color}
                                onChange={(c) => updateField('button_background_color', c)}
                            />
                            <ColorSwatch
                                label="Text color"
                                color={style.button_text_color}
                                onChange={(c) => updateField('button_text_color', c)}
                            />

                            <div className="field">
                                <label>Border style</label>
                                <select
                                    value={style.button_border}
                                    onChange={(e) => updateField('button_border', e.target.value as CustomizationState['button_border'])}
                                >
                                    {BORDER_STYLES.map((s) => (
                                        <option key={s} value={s}>{capitalize(s)}</option>
                                    ))}
                                </select>
                            </div>

                            <RangeField
                                label="Border width"
                                value={Number(style.border_width)}
                                onChange={(v) => updateField('border_width', String(v))}
                            />

                            <ColorSwatch
                                label="Border color"
                                color={style.border_color}
                                onChange={(c) => updateField('border_color', c)}
                            />
                        </CollapsibleSection>

                        <CollapsibleSection title="Layout">
                            <div className="radio-group">
                                <label className="radio-row">
                                    <input
                                        type="radio"
                                        name="direction"
                                        checked={style.direction === 'vertical'}
                                        onChange={() => updateField('direction', 'vertical')}
                                    />
                                    Vertical
                                </label>
                                <label className="radio-row">
                                    <input
                                        type="radio"
                                        name="direction"
                                        checked={style.direction === 'horizontal'}
                                        onChange={() => updateField('direction', 'horizontal')}
                                    />
                                    Horizontal
                                </label>
                            </div>
                        </CollapsibleSection>

                        <CollapsibleSection title="Custom CSS">
                            <textarea
                                className="css-textarea"
                                placeholder="Value"
                                value={style.css}
                                onChange={(e) => updateField('css', e.target.value)}
                            />
                        </CollapsibleSection>
                    </aside>

                    <section className={`preview-area preview-${device}`}>
                        <DiscountBoxPreview style={style} placeholderText="Discount code" buttonText="Apply" />
                    </section>
                </div>
            </div>
        </div>
    );
}