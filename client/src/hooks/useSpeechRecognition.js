import { useState, useEffect, useRef } from 'react';

const useSpeechRecognition = (language, onResult) => {
    const [isListening, setIsListening] = useState(false);
    const recognitionRef = useRef(null);

    useEffect(() => {
        if (!('webkitSpeechRecognition' in window)) {
            console.error('Browser does not support Speech Recognition');
            return;
        }

        const recognition = new window.webkitSpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = language; // 'hi-IN' or 'pa-IN'

        recognition.onresult = (event) => {
            let finalTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                }
            }
            if (finalTranscript) {
                onResult(finalTranscript);
            }
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error', event.error);
            setIsListening(false);
        };

        recognition.onend = () => {
            if (isListening) {
                recognition.start();
            }
        };

        recognitionRef.current = recognition;

        return () => {
            recognition.stop();
        };
    }, [language, isListening]); // Re-init if language changes (might need logic tweak to avoid constant restart)

    // Better approach: Update lang on ref dynamics or restart on lang change
    useEffect(() => {
        if (recognitionRef.current) {
            recognitionRef.current.lang = language;
        }
    }, [language]);

    const startListening = () => {
        setIsListening(true);
        recognitionRef.current?.start();
    };

    const stopListening = () => {
        setIsListening(false);
        recognitionRef.current?.stop();
    };

    return { isListening, startListening, stopListening };
};

export default useSpeechRecognition;
