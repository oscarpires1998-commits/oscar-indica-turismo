import React, { useState } from 'react';
import Header from './Header';
import Hero from './Hero';
import About from './About';
import Combos from './Combos';
import IndividualTours from './IndividualTours';
import Differentials from './Differentials';
import Gallery from './Gallery';
import FAQ from './FAQ';
import Footer from './Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <About />
      <Combos />
      <IndividualTours />
      <Differentials />
      <Gallery />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Home;