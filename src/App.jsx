import React, { useState } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import ParallaxHero from './components/ParallaxHero';
import GallerySection from './components/GallerySection';
import MenuSection from './components/MenuSection';
import ReviewsSection from './components/ReviewsSection';
import ContactsSection from './components/ContactsSection';
import './index.css';

function App() {
  const [showPreloader, setShowPreloader] = useState(true);

  return (
    <>
      {showPreloader && <Preloader onLoadComplete={() => setShowPreloader(false)} />}
      <div className="app">
        <Navbar />
        <div id="hero"><ParallaxHero /></div>
        <div id="gallery"><GallerySection /></div>
        <div id="menu"><MenuSection /></div>
        <div id="reviews"><ReviewsSection /></div>
        <div id="contacts"><ContactsSection /></div>
      </div>
    </>
  );
}

export default App;
