import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import AboutUs from './components/AboutUs/AboutUs';
import Services from './components/Services/Services';
import Portfolio from './components/Portfolio/Portfolio';
import Estimator from './components/Estimator/Estimator';
import SocialProof from './components/SocialProof/SocialProof';
import Footer from './components/Footer/Footer';
import './index.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <AboutUs />
      <Services />
      <Portfolio />
      <Estimator />
      <SocialProof />
      <Footer />
    </div>
  );
}

export default App;
