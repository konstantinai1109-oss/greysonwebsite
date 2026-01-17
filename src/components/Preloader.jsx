import React, { useEffect, useState } from 'react';
import './Preloader.css';

const Preloader = ({ onLoadComplete }) => {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // Wait for all images and resources to load
        const handleLoad = () => {
            // Add a small delay to ensure smooth transition
            setTimeout(() => {
                setIsLoaded(true);
                if (onLoadComplete) {
                    // Wait for fade-out animation to complete
                    setTimeout(onLoadComplete, 800);
                }
            }, 500);
        };

        if (document.readyState === 'complete') {
            handleLoad();
        } else {
            window.addEventListener('load', handleLoad);
            return () => window.removeEventListener('load', handleLoad);
        }
    }, [onLoadComplete]);

    return (
        <div className={`preloader ${isLoaded ? 'hidden' : ''}`}>
            <img
                src="/Logo.jpg"
                alt="Grayson Logo"
                className="preloader-logo"
            />
            <div className="preloader-text">Загрузка...</div>
        </div>
    );
};

export default Preloader;
