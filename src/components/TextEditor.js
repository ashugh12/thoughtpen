import React from 'react';
import { ChromePicker } from 'react-color';
import { AlignLeft, AlignCenter, AlignRight, Type } from 'lucide-react';
import '../styles/App.css'; // We'll put component styles in App.css for now or separate css

const ROMANTIC_FONTS = [
    { name: 'Dancing Script', value: "'Dancing Script', cursive" },
    { name: 'Great Vibes', value: "'Great Vibes', cursive" },
    { name: 'Parisienne', value: "'Parisienne', cursive" },
    { name: 'Allura', value: "'Allura', cursive" },
    { name: 'Sacramento', value: "'Sacramento', cursive" },
    { name: 'Amatic SC', value: "'Amatic SC', cursive" },
    { name: 'Caveat', value: "'Caveat', cursive" },
    { name: 'Patrick Hand', value: "'Patrick Hand', cursive" },
    { name: 'Playfair Display', value: "'Playfair Display', serif" },
    { name: 'Cormorant Garamond', value: "'Cormorant Garamond', serif" },
];

const TextEditor = ({
    text, setText,
    fontFamily, setFontFamily,
    fontSize, setFontSize,
    textColor, setTextColor,
    textAlign, setTextAlign,
    letterSpacing, setLetterSpacing,
    lineHeight, setLineHeight,
    backgroundColor, setBackgroundColor
}) => {
    const [showColorPicker, setShowColorPicker] = React.useState(false);
    const [showBgColorPicker, setShowBgColorPicker] = React.useState(false);

    return (
        <div className="te-container glass-card">
            <h3 className="section-title">
                <Type size={20} className="icon-mr" />
                Your Words
            </h3>

            <div className="control-group">
                <textarea
                    className="text-input"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type your romantic message..."
                    rows={3}
                />
            </div>

            <div className="control-row">
                <div className="control-group flex-grow">
                    <label>Font</label>
                    <select
                        value={fontFamily}
                        onChange={(e) => setFontFamily(e.target.value)}
                        className="font-select"
                        style={{ fontFamily: fontFamily }}
                    >
                        {ROMANTIC_FONTS.map(font => (
                            <option key={font.name} value={font.value}>
                                {font.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="control-row">
                <div className="control-group half">
                    <label>Size: {fontSize}px</label>
                    <input
                        type="range"
                        min="20"
                        max="120"
                        value={fontSize}
                        onChange={(e) => setFontSize(Number(e.target.value))}
                        className="slider"
                    />
                </div>
                <div className="control-group half">
                    <label>Color</label>
                    <div className="color-trigger-wrapper">
                        <div
                            className="color-preview"
                            style={{ backgroundColor: textColor }}
                            onClick={() => setShowColorPicker(!showColorPicker)}
                        />
                        {showColorPicker && (
                            <div className="popover">
                                <div className="cover" onClick={() => setShowColorPicker(false)} />
                                <ChromePicker
                                    color={textColor}
                                    onChange={(color) => setTextColor(color.hex)}
                                    disableAlpha={true}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="control-row">
                <div className="control-group">
                    <label>Alignment</label>
                    <div className="toggle-group">
                        <button
                            className={`toggle-btn ${textAlign === 'left' ? 'active' : ''}`}
                            onClick={() => setTextAlign('left')}
                        >
                            <AlignLeft size={18} />
                        </button>
                        <button
                            className={`toggle-btn ${textAlign === 'center' ? 'active' : ''}`}
                            onClick={() => setTextAlign('center')}
                        >
                            <AlignCenter size={18} />
                        </button>
                        <button
                            className={`toggle-btn ${textAlign === 'right' ? 'active' : ''}`}
                            onClick={() => setTextAlign('right')}
                        >
                            <AlignRight size={18} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="control-row">
                <div className="control-group half">
                    <label>Spacing: {letterSpacing}px</label>
                    <input
                        type="range"
                        min="-2"
                        max="20"
                        value={letterSpacing}
                        onChange={(e) => setLetterSpacing(Number(e.target.value))}
                        className="slider"
                    />
                </div>
                <div className="control-group half">
                    <label>Line Height: {lineHeight}</label>
                    <input
                        type="range"
                        min="0.8"
                        max="3"
                        step="0.1"
                        value={lineHeight}
                        onChange={(e) => setLineHeight(Number(e.target.value))}
                        className="slider"
                    />
                </div>
            </div>

            <div className="control-row">
                <div className="control-group">
                    <label>Background Color</label>
                    <div className="color-trigger-wrapper">
                        <div
                            className="color-preview"
                            style={{ backgroundColor: backgroundColor, border: '1px solid rgba(0,0,0,0.1)' }}
                            onClick={() => setShowBgColorPicker(!showBgColorPicker)}
                        />
                        {showBgColorPicker && (
                            <div className="popover">
                                <div className="cover" onClick={() => setShowBgColorPicker(false)} />
                                <ChromePicker
                                    color={backgroundColor}
                                    onChange={(color) => setBackgroundColor(color.hex)}
                                    disableAlpha={false}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>

        </div>
    );
};

export default TextEditor;
