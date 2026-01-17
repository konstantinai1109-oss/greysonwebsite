import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
    return (
        <div className="hero-container">
            <div className="hero-background">
                <img src="/HERO.jpg" alt="Background" />
                <div className="hero-overlay"></div>
            </div>

            <div className="hero-content">
                <img src="/Logo.png" alt="Grayson Logo" className="hero-logo-img" />
            </div>
        </div>
    );
};

export default HeroSection;
