import React, { useEffect, useState, useRef } from 'react';
import ReactDOM from 'react-dom';
import './GallerySection.css';

const GallerySection = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const timeoutRef = useRef(null);
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    const images = [
        { src: '/Gallery/1.webp', alt: 'Atmosphere' },
        { src: '/Gallery/2.webp', alt: 'Interior' },
        { src: '/Gallery/3.webp', alt: 'Hookah' },
        { src: '/Gallery/4.webp', alt: 'Details' },
        { src: '/Gallery/5.webp', alt: 'Lounge' },
        { src: '/Gallery/6.webp', alt: 'Relax' },
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setVisible(entry.isIntersecting);
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    // Auto-play logic
    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % images.length);
        }, 3000); // 3 seconds per slide

        return () => clearInterval(interval);
    }, [isPaused, images.length]);

    const handleInteraction = (direction) => {
        // Pause auto-play
        setIsPaused(true);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);

        // Change slide
        if (direction === 'next') {
            setActiveIndex((prev) => (prev + 1) % images.length);
        } else {
            setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
        }

        // Resume after 5 seconds
        timeoutRef.current = setTimeout(() => {
            setIsPaused(false);
        }, 5000);
    };

    return (
        <section className="gallery-section" ref={sectionRef}>
            <div className={`gallery-content-wrapper ${visible ? 'visible' : ''}`}>
                <div className="section-header anim-item">
                    <h2 className="gallery-title">ФОТО</h2>
                    <p className="section-subtitle">Атмосфера уюта и элегантности, созданная Грейсоном</p>
                </div>

                <div className="carousel-container">
                    <button className="carousel-nav prev" onClick={() => handleInteraction('prev')}>&#10094;</button>

                    <div className="carousel-track">
                        {images.map((img, index) => {
                            // Calculate offset for circular logic
                            let offset = index - activeIndex;
                            const half = Math.floor(images.length / 2);
                            if (offset < -half) offset += images.length;
                            if (offset > half) offset -= images.length;

                            return (
                                <div
                                    key={index}
                                    className={`carousel-item ${offset === 0 ? 'active' : ''}`}
                                    style={{
                                        '--offset': offset,
                                        '--abs-offset': Math.abs(offset),
                                    }}
                                >
                                    <img src={img.src} alt={img.alt} />
                                </div>
                            );
                        })}
                    </div>

                    <button className="carousel-nav next" onClick={() => handleInteraction('next')}>&#10095;</button>
                </div>
            </div>
        </section>
    );
};

export default GallerySection;
