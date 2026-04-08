import { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-primary-900/95 backdrop-blur-md shadow-lg py-2 border-b border-accent-500/30'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <Sparkles
              className={`w-6 h-6 transition-colors duration-300 ${
                scrolled ? 'text-accent-400' : 'text-accent-300'
              } group-hover:text-rose-400`}
            />
            <span
              className={`font-script text-2xl font-bold transition-colors duration-300 ${
                scrolled ? 'text-white' : 'text-white'
              }`}
            >
              Wonderfully Whimsical
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-all duration-300 hover:scale-105 ${
                  scrolled
                    ? 'text-white/90 hover:text-accent-400'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-5 py-2 rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-accent-500/25 transition-all duration-300 hover:scale-105 border border-accent-500/30"
            >
              Book Now
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden transition-colors ${
              scrolled ? 'text-white' : 'text-white'
            }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 animate-fade-in-up">
            <div className={`rounded-2xl p-4 space-y-2 glass`}>
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    scrolled
                      ? 'text-white/90 hover:bg-primary-700/30 hover:text-accent-400'
                      : 'text-white/90 hover:bg-white/10 hover:text-accent-400'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="block text-center bg-gradient-to-r from-primary-500 to-accent-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold mt-2 hover:shadow-lg hover:shadow-accent-500/25 transition-all duration-300"
              >
                Book Now
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}