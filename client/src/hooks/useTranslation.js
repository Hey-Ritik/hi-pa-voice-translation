import { useState } from 'react';
import axios from 'axios';

const useTranslation = () => {
    const [translating, setTranslating] = useState(false);

    // Use relative URL if using proxy, or absolute if direct. 
    // For dev, we usually proxy in vite.config.js or direct to localhost:5000
    const API_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000/translate';

    const translateText = async (text, from, to) => {
        setTranslating(true);
        try {
            const response = await axios.post(API_URL, { text, from, to });
            return response.data.translatedText;
        } catch (error) {
            console.error('Translation error:', error);
            return text; // Fallback
        } finally {
            setTranslating(false);
        }
    };

    return { translateText, translating };
};

export default useTranslation;
