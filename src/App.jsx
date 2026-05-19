import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import Features from './components/Features';
import CTA from './components/CTA';
import Footer from './components/Footer';
import './styles/index.css';

function App() {
  return (
    <>
      <Navigation />
      <Hero />
      <Ticker />
      <Features />
      <CTA />
      <Footer />
    </>
  );
}

export default App;
