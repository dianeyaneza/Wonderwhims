import { Wand, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating paint blobs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-500/15 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-primary-700/10 rounded-full blur-3xl animate-float" />
        <div className="absolute top-10 right-1/4 w-48 h-48 bg-primary-300/10 rounded-full blur-2xl animate-float-delayed" />

        {/* Gold Firefly particles */}
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full animate-firefly"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              background: i % 3 === 0 
                ? 'radial-gradient(circle, #FFD700 0%, transparent 70%)'
                : i % 3 === 1
                ? 'radial-gradient(circle, #FFC107 0%, transparent 70%)'
                : 'radial-gradient(circle, #FFB300 0%, transparent 70%)',
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${6 + Math.random() * 4}s`,
            }}
          />
        ))}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8 animate-fade-in-up">
          <Wand className="w-4 h-4 text-accent-400" />
          <span className="text-white/90 text-sm font-medium tracking-wide">
            Professional Face Painting & Production Makeup
          </span>
        </div>

        {/* Main Heading */}
        <h1
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight animate-fade-in-up"
          style={{ animationDelay: '0.2s', animationFillMode: 'both' }}
        >
          <span className="block">Wonderfully</span>
          <span className="block text-gradient">Whimsical</span>
          <span className="block">Artistry</span>
        </h1>

        {/* Tagline */}
        <p
          className="text-lg sm:text-xl md:text-2xl text-white/80 max-w-2xl mx-auto mb-10 font-light leading-relaxed animate-fade-in-up"
          style={{ animationDelay: '0.4s', animationFillMode: 'both' }}
        >
          Where imagination meets artistry — transforming faces into
          <span className="text-accent-400 font-normal"> magical canvases </span>
          for every occasion.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
          style={{ animationDelay: '0.6s', animationFillMode: 'both' }}
        >
          <a
            href="#contact"
            className="group relative bg-gradient-to-r from-primary-500 via-primary-600 to-accent-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl hover:shadow-accent-500/30 transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10">Book Your Experience</span>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-600 via-accent-600 to-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
          <a
            href="#services"
            className="group flex items-center gap-2 text-white/90 hover:text-white px-8 py-4 rounded-full border border-white/30 hover:border-accent-400 hover:bg-white/10 transition-all duration-300"
          >
            Explore Services
            <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Stats */}
        <div
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-in-up"
          style={{ animationDelay: '0.8s', animationFillMode: 'both' }}
        >
          {[
            { value: '500+', label: 'Happy Faces' },
            { value: '10+', label: 'Years of Magic' },
            { value: '100%', label: 'Creativity' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white font-display">{stat.value}</div>
              <div className="text-xs sm:text-sm text-accent-400/80 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5 text-white/40" />
      </div>
    </section>
  );
}