import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [hideNav, setHideNav] = useState(true);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Parallax container is 500vh, so hide nav until we're past it
            const parallaxHeight = window.innerHeight * 5;
            const isPastParallax = window.scrollY > parallaxHeight;

            setHideNav(!isPastParallax);

            if (window.scrollY > parallaxHeight + 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Check initial state
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setMobileMenuOpen(false); // Close mobile menu after navigation
    };

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    if (hideNav) return null;

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <button className="burger-menu" onClick={toggleMobileMenu} aria-label="Toggle menu">
                <span className={mobileMenuOpen ? 'open' : ''}></span>
                <span className={mobileMenuOpen ? 'open' : ''}></span>
                <span className={mobileMenuOpen ? 'open' : ''}></span>
            </button>

            <ul className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
                <li className="nav-link" onClick={() => scrollToSection('hero')}>Главная</li>
                <li className="nav-link" onClick={() => scrollToSection('gallery')}>Фото</li>
                <li className="nav-link" onClick={() => scrollToSection('menu')}>Меню</li>
                <li className="nav-link" onClick={() => scrollToSection('reviews')}>Отзывы</li>
                <li className="nav-link" onClick={() => scrollToSection('contacts')}>Контакты</li>
            </ul>
        </nav>
    );
};

export default Navbar;
