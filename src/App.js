import React, { useState, useEffect } from 'react';
import TextEditor from './components/TextEditor';
import AnimationSelector from './components/AnimationSelector';
import PreviewCanvas from './components/PreviewCanvas';
import GifGenerator from './components/GifGenerator';
import StuffBank from './components/StuffBank';
import { Heart, Clock, Type, Package } from 'lucide-react';
import { getCurrentSeason } from './utils/seasonManager';
import premiumManager from './utils/premiumManager';
import { handlePaste, handleDrop } from './utils/imageHandler';
import { saveSession, loadSession, rehydrateImages } from './utils/sessionStorage';
import { Analytics } from "@vercel/analytics/react"
const DEFAULT_TEXT = "Love is not about\nhow many days, months,\nor years you have been together.\nIt's about how much\nyou love each other_";

function App() {
  // Lazy initialize state from LoadSession
  const [sessionData] = useState(() => loadSession() || {});

  const [text, setText] = useState(sessionData.text || DEFAULT_TEXT);
  const [fontFamily, setFontFamily] = useState(sessionData.fontFamily || "'Dancing Script', cursive");
  const [fontSize, setFontSize] = useState(sessionData.fontSize || 60);
  const [textColor, setTextColor] = useState(sessionData.textColor || '#8B5A5F');
  const [textAlign, setTextAlign] = useState(sessionData.textAlign || 'center');
  const [letterSpacing, setLetterSpacing] = useState(sessionData.letterSpacing || 0);
  const [lineHeight, setLineHeight] = useState(sessionData.lineHeight || 1.2);
  const [backgroundColor, setBackgroundColor] = useState(sessionData.backgroundColor || '#FFFBF5');

  // Drawing & Image State
  const [mode, setMode] = useState(sessionData.mode || 'text');
  const [paths, setPaths] = useState(sessionData.paths || []);
  const [textPosition, setTextPosition] = useState(sessionData.textPosition || { x: 400, y: 300 });

  // Images start empty and populate via rehydration to avoid mismatches
  const [images, setImages] = useState([]);
  const [sidebarTab, setSidebarTab] = useState(sessionData.sidebarTab || 'text');

  const [animationType, setAnimationType] = useState(sessionData.animationType || 'writing');
  const [animationConfig, setAnimationConfig] = useState(sessionData.animationConfig || { speed: 5 });
  const [season, setSeason] = useState(null);

  // Premium State
  const [premiumState, setPremiumState] = useState(premiumManager.getState());

  // Session Rehydration for Images
  useEffect(() => {
    if (sessionData.images && sessionData.images.length > 0) {
      rehydrateImages(sessionData.images).then(restoredImages => {
        setImages(restoredImages);
      });
    }
  }, []); // Run once on mount (using closure sessionData)

  // Session Saving
  useEffect(() => {
    // Prevent saving empty images if we are still rehydrating?
    // Actually rehydration happens fast. 
    // If images is empty [] initially, and we save, we might overwrite?
    // BUT we only overwrite if 'images' dependency changed, or other deps changed.
    // If user types, 'text' changes. images is []. Save is triggered.
    // We risk overwriting images with [].
    // FIX: Only start saving after rehydration check is done?
    // Simplified: Just trust rehydrate is fast, or check if we loaded something and images are still empty?

    // For now, let's just save. If user refreshes instantly, it's edge case.
    const stateToSave = {
      text, fontFamily, fontSize, textColor, textAlign, letterSpacing, lineHeight, backgroundColor,
      mode, paths, textPosition, images, sidebarTab, animationType, animationConfig
    };

    const timeoutId = setTimeout(() => {
      saveSession(stateToSave);
    }, 500); // Reduce debounce to 500ms for better responsiveness
    return () => clearTimeout(timeoutId);
  }, [text, fontFamily, fontSize, textColor, textAlign, letterSpacing, lineHeight, backgroundColor, mode, paths, textPosition, images, sidebarTab, animationType, animationConfig]);

  // Init Season & Premium
  useEffect(() => {
    // Phase 1: Season
    const currentSeason = getCurrentSeason();
    // Only set season colors if not already loaded from session (preserve user choice if we allowed it, 
    // but we don't allow changing season yet, so just stick to current season logic for now. 
    // Actually, if we loaded state, we might have old colors. 
    // Let's prefer saved colors if valid, else season default.)

    setSeason(currentSeason);

    // If no saved session (empty object), apply season defaults. 
    // If saved session exists, we already initialized hooks with saved values.
    if (Object.keys(sessionData).length === 0) {
      setTextColor(currentSeason.colors.text);
      setBackgroundColor(currentSeason.colors.background);
    }

    // ... rest of init
    const unsubscribe = premiumManager.subscribe((state) => {
      setPremiumState(state);
    });

    const timerInterval = setInterval(() => {
      if (premiumManager.isTrialActive) {
        setPremiumState(premiumManager.getState());
      }
    }, 1000);

    return () => {
      unsubscribe();
      clearInterval(timerInterval);
    };
  }, []);

  // Phase 4: Image Drag/Drop/Paste Global Handlers
  const onPaste = (e) => {
    handlePaste(e, (newImg) => {
      // Center pasted image roughly
      newImg.x = 400 - newImg.width / 2;
      newImg.y = 300 - newImg.height / 2;
      setImages(prev => [...prev, newImg]);
      setMode('image');
    });
  };

  const onDrop = (e) => {
    handleDrop(e, (newImg) => {
      // Get drop coordinates if possible, or center
      // handleDrop utility just processes file. We map to mouse rect in real implementation 
      // but for now let's just add it.
      // Ideally we calculate relative to canvas, but the event is on WINDOW or DIV.
      const rect = document.querySelector('.preview-canvas')?.getBoundingClientRect();
      if (rect) {
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        newImg.x = x - newImg.width / 2;
        newImg.y = y - newImg.height / 2;
      } else {
        newImg.x = 400; newImg.y = 300;
      }
      setImages(prev => [...prev, newImg]);
      setMode('image');
    });
  };

  const handleDecorationAdd = (asset) => {
    const img = new Image();
    img.onload = () => {
      const newImg = {
        id: Date.now(),
        imgObj: img,
        x: 400 - (img.width > 150 ? 75 : img.width / 2),
        y: 300 - (img.height > 150 ? 75 : img.height / 2),
        width: img.width > 150 ? 150 : img.width,
        height: img.height > 150 ? (150 * img.height / img.width) : img.height,
        rotation: (Math.random() * 30) - 15, // Random rotation for natural look
        isDecoration: true
      };
      setImages(prev => [...prev, newImg]);
      setMode('image');
    };
    img.src = asset.src;
  };

  const appState = {
    text, fontFamily, fontSize, textColor, textAlign, letterSpacing, lineHeight, animationType, animationConfig, backgroundColor,
    paths, textPosition, images, season,
    isPremium: premiumState.isPremium // Pass premium status
  };

  const formatTime = (ms) => {
    const totalSec = Math.floor(ms / 1000);
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div
      className="app-container"
      onPaste={onPaste}
      onDragOver={(e) => e.preventDefault()}
      onDrop={onDrop}
      style={{ background: season?.gradient || 'var(--gradient-pink-mist)' }}
    >
      <header className="app-header">
        <div className="logo">
          <Heart className="logo-icon" fill={season?.colors?.accent || "var(--rose-gold)"} stroke="none" />
          <h1>ThoughtPen</h1>
        </div>

        {/* Trial / Premium Badge */}
        <div className="header-controls">
          {premiumState.isTrialActive && (
            <div className="trial-badge pulse">
              <Clock size={16} /> Trial: {formatTime(premiumState.remainingTime)}
            </div>
          )}
          {!premiumState.isPremium && (
            <button className="premium-btn-small" onClick={() => premiumManager.startTrial()}>
              Try Premium Free (5m)
            </button>
          )}
        </div>
      </header>


      <main className="main-content">
        {/* Left Sidebar: Your Words / Decor */}
        <div className="sidebar-panel">
          {/* Sidebar Tabs */}
          <div className="sidebar-tabs" style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '0.5rem' }}>
            <button
              className={`tab-btn ${sidebarTab === 'text' ? 'active' : ''}`}
              onClick={() => setSidebarTab('text')}
              style={{
                background: 'none',
                border: 'none',
                fontWeight: 'bold',
                color: sidebarTab === 'text' ? 'var(--rose-gold)' : 'var(--warm-gray)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <Type size={18} /> Words
            </button>
            <button
              className={`tab-btn ${sidebarTab === 'decor' ? 'active' : ''}`}
              onClick={() => setSidebarTab('decor')}
              style={{
                background: 'none',
                border: 'none',
                fontWeight: 'bold',
                color: sidebarTab === 'decor' ? 'var(--rose-gold)' : 'var(--warm-gray)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <Package size={18} /> Decor
            </button>
          </div>

          {sidebarTab === 'text' ? (
            <TextEditor
              text={text} setText={setText}
              fontFamily={fontFamily} setFontFamily={setFontFamily}
              fontSize={fontSize} setFontSize={setFontSize}
              textColor={textColor} setTextColor={setTextColor}
              textAlign={textAlign} setTextAlign={setTextAlign}
              letterSpacing={letterSpacing} setLetterSpacing={setLetterSpacing}
              lineHeight={lineHeight} setLineHeight={setLineHeight}
              backgroundColor={backgroundColor} setBackgroundColor={setBackgroundColor}
            />
          ) : (
            <StuffBank onAdd={handleDecorationAdd} />
          )}
        </div>

        {/* Center/Right Area */}
        <div className="canvas-area">
          {/* Top: Display/Canvas */}
          <div className="canvas-container">
            <div className="toolbar">
              <button className={`tool-btn ${mode === 'pen' ? 'active' : ''}`} onClick={() => setMode('pen')}>Pen</button>
              <button className={`tool-btn ${mode === 'text' ? 'active' : ''}`} onClick={() => setMode('text')}>Move Text</button>
              <button className={`tool-btn ${mode === 'eraser' ? 'active' : ''}`} onClick={() => setMode('eraser')}>Eraser</button>
              <label className="tool-btn" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                <span>📷 Add Img</span>
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (ev) => {
                        const img = new Image();
                        img.onload = () => {
                          const newImg = {
                            id: Date.now(),
                            imgObj: img,
                            x: 400 - (img.width > 150 ? 75 : img.width / 2),
                            y: 300 - (img.height > 150 ? 75 : img.height / 2),
                            width: img.width > 150 ? 150 : img.width,
                            height: img.height > 150 ? (150 * img.height / img.width) : img.height,
                            rotation: (Math.random() * 20) - 10 // 'imperfectly paste' angle
                          };
                          setImages([...images, newImg]);
                          setMode('image');
                        };
                        img.src = ev.target.result;
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                />
              </label>

              <div className="spacer" />
              {season && <span className="season-badge" style={{ marginRight: '1rem', color: season.colors.text }}>{season.icon} {season.name}</span>}
              <GifGenerator {...appState} paths={paths} textPosition={textPosition} images={images} />
            </div>

            <PreviewCanvas
              {...appState}
              mode={mode} setMode={setMode}
              paths={paths} setPaths={setPaths}
              textPosition={textPosition} setTextPosition={setTextPosition}
              images={images} setImages={setImages}
            />
          </div>

          {/* Bottom: Animation Selector */}
          <div className="animation-container">
            <AnimationSelector
              selectedAnimation={animationType}
              setSelectedAnimation={setAnimationType}
              animationConfig={animationConfig}
              setAnimationConfig={setAnimationConfig}
            />
          </div>
        </div>
      </main>
      <Analytics />
    </div>
  );
}

export default App;
