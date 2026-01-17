import React, { useRef, useEffect, useState } from 'react';
import './ParallaxHero.css';

const frameCount = 240;

const ParallaxHero = () => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const uiLayerRef = useRef(null);
    const scrollIndicatorRef = useRef(null);
    const [images, setImages] = useState([]);
    const [loaded, setLoaded] = useState(false);

    // Preload Images
    useEffect(() => {
        const loadImages = async () => {
            const imgs = [];
            const promises = [];

            for (let i = 0; i < frameCount; i++) {
                const img = new Image();
                const num = i.toString().padStart(3, '0');
                img.src = `/man/frame_${num}.jpg`;
                promises.push(
                    new Promise((resolve) => {
                        img.onload = () => resolve(img);
                        img.onerror = () => resolve(null); // Continue even if one fails
                    })
                );
                imgs.push(img);
            }

            await Promise.all(promises);
            setImages(imgs);
            setLoaded(true);
        };

        loadImages();
    }, []);

    // Draw Frame based on Scroll
    useEffect(() => {
        if (!loaded) return;

        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        const container = containerRef.current;

        // Set canvas dimensions
        const updateCanvasSize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            // Redraw current frame after resize
            requestAnimationFrame(() => updateFrame());
        };

        window.addEventListener('resize', updateCanvasSize);
        updateCanvasSize();

        const updateFrame = () => {
            if (!container) return;

            const stickyHeight = window.innerHeight;
            const totalHeight = container.getBoundingClientRect().height - stickyHeight;
            const scrollY = -container.getBoundingClientRect().top; // Distance scrolled from top of container

            let progress = scrollY / totalHeight;
            progress = Math.max(0, Math.min(progress, 1));

            // UI Opacity Logic: Fade out based on scroll
            // Fade out completely by 500px of scrolling
            const fadeThreshold = 500;
            const opacity = Math.max(0, 1 - scrollY / fadeThreshold);

            if (uiLayerRef.current) {
                uiLayerRef.current.style.opacity = opacity;
                // Disable pointer events if barely visible to prevent accidental clicks
                uiLayerRef.current.style.pointerEvents = opacity > 0.1 ? 'auto' : 'none';
            }

            if (scrollIndicatorRef.current) {
                scrollIndicatorRef.current.style.opacity = opacity;
            }

            const frameIndex = Math.min(
                frameCount - 1,
                Math.floor(progress * (frameCount - 1))
            );

            const img = images[frameIndex];
            if (img) {
                // Draw image covering the canvas (object-fit: cover equivalent)
                const hRatio = canvas.width / img.width;
                const vRatio = canvas.height / img.height;
                const ratio = Math.max(hRatio, vRatio);

                const centerShift_x = (canvas.width - img.width * ratio) / 2;
                const centerShift_y = (canvas.height - img.height * ratio) / 2;

                context.clearRect(0, 0, canvas.width, canvas.height);
                context.drawImage(
                    img,
                    0, 0, img.width, img.height,
                    centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
                );
            }
        };

        window.addEventListener('scroll', updateFrame);
        // Initial draw
        updateFrame();

        return () => {
            window.removeEventListener('scroll', updateFrame);
            window.removeEventListener('resize', updateCanvasSize);
        };
    }, [loaded, images]);

    return (
        <div className="parallax-container" ref={containerRef}>
            <div className="sticky-wrapper">
                <canvas ref={canvasRef} className="parallax-canvas" />

                <div className="hero-overlay">
                    <img src="/Logo.png" alt="Grayson Logo" className="hero-logo-img" />

                    {/* Header Buttons Layer */}
                    <div className="hero-ui-layer" ref={uiLayerRef}>
                        <a href="#contacts" className="hero-btn top-left">
                            <span>г. Новороссийск</span>
                            <span className="btn-subtitle">ул. Свердлова, 35</span>
                        </a>

                        <a href="https://instagram.com/grayson.lounge" target="_blank" rel="noopener noreferrer" className="hero-btn top-right">
                            <span>INSTAGRAM</span>
                        </a>

                        <a href="tel:+79883335876" className="hero-btn center-btn">
                            Забронировать стол
                        </a>
                    </div>
                </div>

                <div className="scroll-indicator" ref={scrollIndicatorRef}>
                    ЛИСТАТЬ ВНИЗ
                </div>
            </div>
        </div>
    );
};

export default ParallaxHero;
