import { useState, useEffect, useRef } from 'react';
import Controls from './components/Controls';
import AudioVisualizer from './components/AudioVisualizer';
import useSpeechRecognition from './hooks/useSpeechRecognition';
import useTranslation from './hooks/useTranslation';
import useTTS from './hooks/useTTS';

function App() {
    const [language, setLanguage] = useState('hi-IN'); // 'hi-IN' or 'pa-IN'
    const [transcript, setTranscript] = useState('');
    const [translatedText, setTranslatedText] = useState('');
    const [muted, setMuted] = useState(false);
    const scrollRef = useRef(null);

    const { translateText, translating } = useTranslation();
    const { speak } = useTTS();

    const handleSpeechResult = async (text) => {
        setTranscript(text);

        const targetLang = language === 'hi-IN' ? 'pa' : 'hi';
        const result = await translateText(text, language.split('-')[0], targetLang);

        setTranslatedText(result);

        if (!muted) {
            speak(result, targetLang === 'hi' ? 'hi-IN' : 'pa-IN');
        }
    };

    const { isListening, startListening, stopListening } = useSpeechRecognition(language, handleSpeechResult);

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'hi-IN' ? 'pa-IN' : 'hi-IN');
        setTranscript('');
        setTranslatedText('');
        stopListening();
    };

    const toggleListening = () => {
        if (isListening) stopListening();
        else startListening();
    };

    // Auto-scroll
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [transcript, translatedText]);

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem', width: '100%' }}>

            {/* Header */}
            <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.5rem' }}>
                    Voice Translator
                </h1>
                <p style={{ color: 'var(--text-muted)' }}>Real-time Hindi ⇄ Punjabi AI Translation</p>
            </header>

            {/* Main Display */}
            <main style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                <div className="glass-panel" style={{ position: 'relative', overflow: 'hidden' }}>
                    {/* Visualizer Overlay */}
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '1rem', display: 'flex', justifyContent: 'center' }}>
                        <AudioVisualizer isListening={isListening} />
                    </div>

                    <div className="transcript-box" ref={scrollRef} style={{ marginTop: '2rem' }}>
                        {transcript ? (
                            <div style={{ animation: 'fadeIn 0.3s' }}>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                    {language === 'hi-IN' ? 'Hindi Input' : 'Punjabi Input'}
                                </p>
                                <p style={{ fontSize: '1.25rem', lineHeight: '1.6' }}>{transcript}</p>

                                <div style={{ margin: '1.5rem 0', height: '1px', background: 'rgba(255,255,255,0.1)' }} />

                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                    Translation ({language === 'hi-IN' ? 'Punjabi' : 'Hindi'})
                                </p>
                                <div className="translation-text">
                                    {translatedText || (translating ? 'Translating...' : '')}
                                </div>
                            </div>
                        ) : (
                            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.3)', fontStyle: 'italic' }}>
                                {isListening ? 'Listening for speech...' : 'Press Start to begin'}
                            </div>
                        )}
                    </div>
                </div>

                <Controls
                    isListening={isListening}
                    onToggleListening={toggleListening}
                    language={language}
                    onToggleLanguage={toggleLanguage}
                    muted={muted}
                    onToggleMute={() => setMuted(!muted)}
                    onClear={() => { setTranscript(''); setTranslatedText(''); }}
                />

            </main>

            {/* Footer */}
            <footer>
                <p>Built in collaboration with <strong>Broadrange.AI & RV University, Bangalore</strong></p>
            </footer>
        </div>
    );
}

export default App;
