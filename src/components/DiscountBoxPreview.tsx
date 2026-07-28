import type { CSSProperties } from 'react';
import type { CustomizationState } from '../types/customization';
import './DiscountBoxPreview.css';

interface Props {
    style: CustomizationState;
    placeholderText: string;
    buttonText: string;
}

export default function DiscountBoxPreview({ style, placeholderText, buttonText }: Props) {
    const inputStyle: CSSProperties = {
        width: `${style.input_width}px`,
        height: `${style.input_height}px`,
        border: `${style.border_width}px ${style.input_border} ${style.border_color}`,
        borderRadius: `${style.input_border_radius}px`,
        background: style.input_background_color,
    };

    const buttonStyle: CSSProperties = {
        width: `${style.button_width}px`,
        height: `${style.button_height}px`,
        border: `${style.border_width}px ${style.button_border} ${style.border_color}`,
        background: style.button_background_color,
        color: style.button_text_color,
    };

    return (
        <div className="cart-mock">
            <h2 className="cart-title">Your cart</h2>

            {[0, 1].map((i) => (
                <div className="cart-item" key={i}>
                    <div className="cart-item-thumb" />
                    <div className="cart-item-lines">
                        <div className="cart-line cart-line-wide" />
                        <div className="cart-line cart-line-short" />
                    </div>
                </div>
            ))}

            <div className={`discount-box discount-box-${style.direction}`}>
                <input className="discount-input" style={inputStyle} placeholder={placeholderText} readOnly />
                <button className="discount-button" style={buttonStyle}>{buttonText}</button>
            </div>

            <div className="cart-line cart-summary-line" />

            {style.css && <style>{`.cart-mock { ${style.css} }`}</style>}
        </div>
    );
}