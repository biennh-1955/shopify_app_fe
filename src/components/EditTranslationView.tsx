import { useState } from 'react';
import type { Translation } from '../types/translation';
import './EditTranslationView.css';

interface Props {
    translation: Translation;
    onBack: () => void;
    onSave: (updated: Translation['translate']) => void;
}

const DEFAULT_TEXT = { placeholder_text: 'Discount code', button_text: 'Apply' };

export default function EditTranslationView({ translation, onBack, onSave }: Props) {
    const [placeholderText, setPlaceholderText] = useState(translation.translate.placeholder_text);
    const [buttonText, setButtonText] = useState(translation.translate.button_text);

    const handleReset = () => {
        setPlaceholderText(DEFAULT_TEXT.placeholder_text);
        setButtonText(DEFAULT_TEXT.button_text);
    };

    const handleSave = () => {
        onSave({ placeholder_text: placeholderText, button_text: buttonText });
    };

    return (
        <div className="app-shell">
            <div className="edit-translation-page">
                <div className="edit-header-row">
                    <div>
                        <button className="back-btn" onClick={onBack} type="button">
                            ← <span>Edit {translation.language_name} text</span>
                        </button>
                        <p className="page-subtitle">Edit and translate every texts into your desired language</p>
                    </div>
                    <button className="btn-save" onClick={handleSave} type="button">Save</button>
                </div>

                <div className="text-card">
                    <div className="text-card-header">
                        <span>Text</span>
                        <button className="link-btn" onClick={handleReset} type="button">Reset to default</button>
                    </div>

                    <div className="text-row">
                        <label>Discount box placeholder text</label>
                        <input value={placeholderText} onChange={(e) => setPlaceholderText(e.target.value)} />
                    </div>

                    <div className="text-row">
                        <label>Button text</label>
                        <input value={buttonText} onChange={(e) => setButtonText(e.target.value)} />
                    </div>
                </div>
            </div>
        </div>
    );
}