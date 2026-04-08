import { Palette, Clapperboard, Star, ArrowRight, Wand } from 'lucide-react';

const services = [
  {
    id: 'face-painting',
    icon: Palette,
    title: 'Face Painting',
    subtitle: 'Magical Transformations for Every Event',
    description:
      'From enchanting butterflies and fierce tigers to beloved superheroes and sparkling princesses, I bring imagination to life with professional face painting that delights guests of all ages.',
    features: [
      'Birthday parties & celebrations',
      'Festivals & community events',
      'Corporate events & grand openings',
      'Holiday & seasonal themes',
      'Custom designs & character requests',
      'Quick designs to elaborate full-face art',
    ],
    gradient: 'from-primary-500 to-primary-600',
    lightGradient: 'from-primary-200 to-primary-100',
    accentColor: 'primary',
    image: '🎨',
  },
  {
    id: 'production-makeup',
    icon: Clapperboard,
    title: 'Production Makeup',
    subtitle: 'Camera-Ready Artistry for Stage & Screen',
    description:
      'Professional production makeup services for film, theatre, television, and photo shoots. From natural beauty looks to dramatic SFX transformations, I deliver polished, camera-ready results every time.',
    features: [
      'Film & television production',
      'Theater & stage performances',
      'Photo shoots & editorial',
      'Special effects (SFX) makeup',
      'Character & creature creation',
      'Prosthetics application & aging',
    ],
    gradient: 'from-accent-500 to-accent-600',
    lightGradient: 'from-accent-200 to-accent-100',
    accentColor: 'accent',
    image: '🎬',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-light-50 to-light-100 relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute top-1/4 right-0 w-64 h-64 bg-primary-200/40 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-accent-200/40 rounded-full blur-3xl" />

      {/* Gold Firefly particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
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
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-flex items-center gap-2 text-accent-500 text-sm font-semibold tracking-wider uppercase mb-4">
            <Wand className="w-4 h-4" />
            What I Offer
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-900 mb-4">
            Two Worlds of
            <span className="text-gradient"> Creative Artistry</span>
          </h2>
          <p className="text-primary-700/80 max-w-2xl mx-auto text-lg">
            Whether you need whimsical face painting for a party or professional production makeup for a shoot, I've got you covered.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-400 to-accent-400 mx-auto rounded-full mt-6" />
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {services.map((service) => (
            <div
              key={service.id}
              className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden card-glow border border-primary-200"
            >
              {/* Top gradient bar */}
              <div className={`h-2 bg-gradient-to-r ${service.gradient}`} />

              {/* Card Content */}
              <div className="p-8 lg:p-10">
                {/* Icon + Emoji */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.lightGradient} flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300 border border-white/50`}>
                    <service.icon className={`w-8 h-8 ${service.accentColor === 'primary' ? 'text-primary-600' : 'text-accent-600'}`} />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-primary-900">
                      {service.title}
                    </h3>
                    <p className={`text-sm font-medium ${service.accentColor === 'primary' ? 'text-primary-600' : 'text-accent-600'}`}>
                      {service.subtitle}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-primary-800/80 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Feature List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2">
                      <Star className={`w-4 h-4 mt-0.5 flex-shrink-0 ${service.accentColor === 'primary' ? 'text-primary-500' : 'text-accent-500'}`} />
                      <span className="text-sm text-primary-800/80">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href="#contact"
                  className={`inline-flex items-center gap-2 bg-gradient-to-r ${service.gradient} text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-accent-500/25 transition-all duration-300 hover:scale-105 group/btn`}
                >
                  Inquire About {service.title}
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 bg-white rounded-2xl shadow-md px-8 py-4 border border-primary-200">
            <div className="w-10 h-10 rounded-full bg-accent-100 flex items-center justify-center border border-accent-300">
              <Star className="w-5 h-5 text-accent-600" />
            </div>
            <p className="text-primary-700/80">
              <strong className="text-primary-900">Custom packages available!</strong> Every event is unique. Let's create a tailored plan for yours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}