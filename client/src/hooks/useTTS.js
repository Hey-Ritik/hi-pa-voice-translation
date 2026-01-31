import { useEffect, useCallback } from 'react';

const useTTS = () => {
    const speak = useCallback((text, lang) => {
        if (!text) return;

        // Cancel previous
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang; // 'hi-IN' or 'pa-IN'

        // Attempt to find a specific voice if available (optional optimization)
        // const voices = window.speechSynthesis.getVoices();
        // const voice = voices.find(v => v.lang === lang);
        // if (voice) utterance.voice = voice;

        window.speechSynthesis.speak(utterance);
    }, []);

    return { speak };
};

export default useTTS;
