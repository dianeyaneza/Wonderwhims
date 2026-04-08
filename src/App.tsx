import Hero from './components/Hero';
import Navbar from './components/Navbar';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';  
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Gallery />  {/* ✅ ADD THIS LINE - was missing! */}
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}

export default App;