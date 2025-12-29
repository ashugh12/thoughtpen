import { Sparkles, Activity, Wind, Type, Zap, Lock } from 'lucide-react';

const ANIMATIONS = [
    { id: 'none', name: 'No Animation', icon: null },
    { id: 'fadeIn', name: 'Fade In', icon: Wind },
    { id: 'typewriter', name: 'Typewriter', icon: Type },
    { id: 'heartbeat', name: 'Heartbeat', icon: Activity },
    { id: 'floating', name: 'Floating', icon: Wind, isPro: true },
    { id: 'glow', name: 'Glow', icon: Zap, isPro: true },
    { id: 'sparkle', name: 'Sparkle', icon: Sparkles, isPro: true },
    { id: 'writing', name: 'Writing', icon: Type },
];

const AnimationSelector = ({ selectedAnimation, setSelectedAnimation, animationConfig, setAnimationConfig }) => {
    return (
        <div className="anim-selector-container glass-card">
            <h3 className="section-title">
                <Sparkles size={20} className="icon-mr" />
                Animation Style
            </h3>

            <div className="anim-grid">
                {ANIMATIONS.map((anim) => {
                    const Icon = anim.icon;
                    return (
                        <button
                            key={anim.id}
                            className={`anim-card ${selectedAnimation === anim.id ? 'active' : ''}`}
                            onClick={() => setSelectedAnimation(anim.id)}
                            style={{ position: 'relative' }}
                        >
                            {Icon && <Icon size={24} className="anim-icon" />}
                            <span className="anim-name">{anim.name}</span>
                            {anim.isPro && (
                                <div style={{ position: 'absolute', top: 5, right: 5 }}>
                                    <Lock size={12} color="#C9184A" />
                                </div>
                            )}
                        </button>
                    );
                })}
            </div>

            {selectedAnimation !== 'none' && (
                <div className="anim-controls">
                    <div className="control-group">
                        <label>Speed</label>
                        <input
                            type="range"
                            min="1"
                            max="10"
                            value={animationConfig.speed || 5}
                            onChange={(e) => setAnimationConfig({ ...animationConfig, speed: Number(e.target.value) })}
                            className="slider"
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default AnimationSelector;
