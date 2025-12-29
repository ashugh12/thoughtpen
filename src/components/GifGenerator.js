import React, { useState } from 'react';
import GIF from 'gif.js';
import { Download } from 'lucide-react';
import { drawScene } from '../utils/canvasRenderer';
import '../styles/App.css';

import { initiatePayment } from '../utils/payment';
import premiumManager from '../utils/premiumManager';

const GifGenerator = (props) => {
    const [isGenerating, setIsGenerating] = useState(false);
    const [progress, setProgress] = useState(0);
    const [generatedGif, setGeneratedGif] = useState(null); // Blob URL
    const [showModal, setShowModal] = useState(false);
    const [showProModal, setShowProModal] = useState(false);

    const proAnimations = ['sparkle', 'floating', 'glow']; // Define Premium Animations

    const handleGenerate = () => {
        // 1. Check Pro Logic
        if (proAnimations.includes(props.animationType)) {
            setShowProModal(true);
            return;
        }

        // 2. Start Generation
        startGeneration();
    };

    const startGeneration = () => {
        setIsGenerating(true);
        setProgress(0);
        setGeneratedGif(null);

        // ... Config ...
        // ... Config ...
        const width = 800;
        const height = 600;

        // Calculate dynamic duration
        // Renderer speed factor is roughly (speed) * factor. 
        // Typewriter logic: charsToShow = elapsed * speed * 15.
        // Total time to show all chars = TotalChars / (speed * 15)
        // Let's safe side it.
        const speedVal = (props.animationConfig?.speed || 5);
        const textLen = props.text ? props.text.length : 0;
        let pDuration = 3000;

        if (props.animationType === 'typewriter' || props.animationType === 'writing') {
            // Time (s) = Chars / (0.2 + (speed/5 * 15)) ... approximate from renderer
            // Simple Estimate: 
            const estimatedSeconds = textLen / (speedVal * 2);
            pDuration = Math.max(3000, estimatedSeconds * 1000 + 2000); // +2s buffer for reading
        }

        const duration = pDuration;
        const fps = 12; // Lower FPS for speed
        const totalFrames = Math.floor((duration / 1000) * fps);
        const delay = 1000 / fps;

        const gif = new GIF({
            workers: 4, // More workers
            quality: 10, // Faster quality (1 is best/slowest, 10 is good default)
            width: width,
            height: height,
            workerScript: '/gif.worker.js',
            transparent: 0x000000
        });

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');

        let frameIndex = 0;
        const captureFrame = () => {
            if (frameIndex < totalFrames) {
                const time = frameIndex * delay;
                drawScene(ctx, width, height, time, props, true);
                gif.addFrame(ctx, { copy: true, delay: delay });
                frameIndex++;
                setProgress(Math.round((frameIndex / totalFrames) * 50));
                setTimeout(captureFrame, 0);
            } else {
                gif.on('progress', (p) => setProgress(50 + Math.round(p * 50)));
                gif.on('finished', (blob) => {
                    setIsGenerating(false);
                    const url = URL.createObjectURL(blob);
                    setGeneratedGif(url);
                    setShowModal(true);
                });
                gif.render();
            }
        };
        captureFrame();
    };

    const handleDownload = () => {
        if (!generatedGif) return;
        const a = document.createElement('a');
        a.href = generatedGif;
        a.download = 'thoughtpen-love.gif';
        a.click();
    };

    const handleUnlockClick = () => {
        initiatePayment();
        // For DEMO purposes only: Automatically unlock after they click the link
        // In reality, you'd wait for a webhook/API confirmation
        setTimeout(() => {
            premiumManager.setPremium(true);
            setShowProModal(false);
            alert("Thanks for your support! Premium features unlocked.");
        }, 2000);
    };

    return (
        <div className="gif-controls">
            <button
                className={`tool-btn active generate-btn-small`}
                onClick={handleGenerate}
                disabled={isGenerating}
            >
                {isGenerating ? `${progress}%` : <Download size={18} />}
            </button>

            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content glass-card big-modal">
                        <h3>Your GIF is Ready!</h3>
                        {generatedGif && <img src={generatedGif} alt="Generated" className="gif-preview-img" />}
                        <div className="modal-actions">
                            <button className="tool-btn" onClick={() => setShowModal(false)}>Close</button>
                            <button className="tool-btn active" onClick={handleDownload}>Download</button>
                        </div>
                    </div>
                </div>
            )}

            {showProModal && (
                <div className="modal-overlay">
                    <div className="modal-content glass-card">
                        <h3>👑 Premium Feature</h3>
                        <p>This animation is locked. Please upgrade to unlock.</p>
                        <div className="modal-actions">
                            <button className="tool-btn" onClick={() => setShowProModal(false)}>Cancel</button>
                            <button className="tool-btn active" onClick={handleUnlockClick}>
                                Unlock for $2.99
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GifGenerator;
