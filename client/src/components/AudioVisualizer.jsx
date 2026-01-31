import { useEffect, useState } from 'react';

const AudioVisualizer = ({ isListening }) => {
    const [bars, setBars] = useState(Array(10).fill(10));

    useEffect(() => {
        if (!isListening) {
            setBars(Array(10).fill(10));
            return;
        }

        const interval = setInterval(() => {
            setBars(bars.map(() => Math.random() * 40 + 10));
        }, 100);

        return () => clearInterval(interval);
    }, [isListening]);

    return (
        <div style={{ display: 'flex', gap: '4px', height: '60px', alignItems: 'center', justifyContent: 'center' }}>
            {bars.map((height, i) => (
                <div
                    key={i}
                    className="visualizer-bar"
                    style={{ height: `${height}px`, opacity: isListening ? 1 : 0.3 }}
                />
            ))}
        </div>
    );
};

export default AudioVisualizer;
