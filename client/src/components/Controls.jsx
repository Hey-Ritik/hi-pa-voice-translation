import React from 'react';
import { Mic, MicOff, RefreshCw, Volume2, VolumeX } from 'lucide-react';

const Controls = ({
    isListening,
    onToggleListening,
    language,
    onToggleLanguage,
    muted,
    onToggleMute,
    onClear
}) => {
    return (
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>

            {/* Language Toggle */}
            <div className="language-toggle">
                <span className={language === 'hi-IN' ? 'active-lang' : ''}>Hindi</span>
                <button onClick={onToggleLanguage} className="btn btn-icon">
                    <RefreshCw size={20} />
                </button>
                <span className={language === 'pa-IN' ? 'active-lang' : ''}>Punjabi</span>
            </div>

            {/* Main Mic Control */}
            <button
                onClick={onToggleListening}
                className={isListening ? 'btn btn-danger' : 'btn btn-primary'}
                style={{ minWidth: '160px', fontSize: '1.1rem' }}
            >
                {isListening ? (
                    <>
                        <MicOff size={24} /> Stop
                    </>
                ) : (
                    <>
                        <Mic size={24} /> Start Listening
                    </>
                )}
            </button>

            {/* Secondary Controls */}
            <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={onToggleMute} className="btn btn-icon" title={muted ? "Unmute" : "Mute"}>
                    {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
                <button onClick={onClear} className="btn btn-icon" title="Clear Transcripts">
                    Clear
                </button>
            </div>

        </div>
    );
};

export default Controls;
