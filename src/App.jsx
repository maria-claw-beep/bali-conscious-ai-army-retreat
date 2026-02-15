import Navigation from './components/Navigation';
import Hero from './components/Hero';
import WhatIsOpenClaw from './components/WhatIsOpenClaw';
import Benefits from './components/Benefits';
import Struggles from './components/Struggles';
import Comparison from './components/Comparison';
import Curriculum from './components/Curriculum';
import Packages from './components/Packages';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Signup from './components/Signup';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <ScrollProgress />
      <Navigation />
      <main>
        <Hero />
        <WhatIsOpenClaw />
        <Benefits />
        <Struggles />
        <Comparison />
        <Curriculum />
        <Packages />
        <Testimonials />
        <FAQ />
        <Signup />
      </main>
      <Footer />
    </div>
  );
}

export default App;