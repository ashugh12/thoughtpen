import React from 'react';
import '../styles/App.css';
import { STICKERS } from '../utils/assets';
import { Package, Plus } from 'lucide-react';

const StuffBank = ({ onAdd, onClose }) => {
    return (
        <div className="te-container glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <h3 className="section-title">
                <Package size={20} className="icon-mr" />
                Decorations
            </h3>

            <div className="stuff-grid" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))',
                gap: '1rem',
                overflowY: 'auto',
                flex: 1
            }}>
                {STICKERS.map(item => (
                    <div
                        key={item.id}
                        className="stuff-item glass-card"
                        onClick={() => onAdd(item)}
                        style={{
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            padding: '0.5rem',
                            minHeight: '100px',
                            justifyContent: 'center'
                        }}
                    >
                        <img
                            src={item.src}
                            alt={item.name}
                            style={{
                                width: '100%',
                                height: '60px',
                                objectFit: 'contain',
                                marginBottom: '0.5rem'
                            }}
                        />
                        <span style={{ fontSize: '0.8rem', textAlign: 'center' }}>{item.name}</span>
                        <div className="add-overlay">
                            <Plus size={16} />
                        </div>
                    </div>
                ))}
            </div>

            <style>{`
                .stuff-item {
                    transition: transform 0.2s;
                    position: relative;
                }
                .stuff-item:hover {
                    transform: translateY(-2px);
                    background: rgba(255,255,255,0.8);
                }
                .add-overlay {
                    position: absolute;
                    top: 5px;
                    right: 5px;
                    opacity: 0;
                    transition: opacity 0.2s;
                    background: var(--rose-gold);
                    color: white;
                    border-radius: 50%;
                    padding: 2px;
                    display: flex;
                }
                .stuff-item:hover .add-overlay {
                    opacity: 1;
                }
            `}</style>
        </div>
    );
};

export default StuffBank;
