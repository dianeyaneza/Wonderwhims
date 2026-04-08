import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, Sparkles } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah M.',
    role: 'Birthday Party Mom',
    text: "Absolutely incredible! My daughter's unicorn face paint was a showstopper at her birthday party. Every child was lined up wanting their own design. The artistry was beyond what we expected- detailed, creative, and the kids LOVED it. Will definitely book again!",
    rating: 5,
    service: 'Face Painting',
  },
  {
    name: 'David R.',
    role: 'Independent Film Director',
    text: "Working with Wonderfully Whimsical Artistry on our indie film was a game-changer. The production makeup was absolutely flawless on camera. From subtle aging effects to full creature prosthetics. Professional, punctual, and incredibly talented. Our cast looked phenomenal.",
    rating: 5,
    service: 'Production Makeup',
  },
  {
    name: 'Jessica T.',
    role: 'Event Coordinator',
    text: "We hired them for our community fall festival and they were the highlight of the entire event! The line at the face painting station never stopped. Every design was unique and beautifully done. Parents were raving about how long the paint lasted too. A true professional!",
    rating: 5,
    service: 'Face Painting',
  },
  {
    name: 'Marcus L.',
    role: 'Theater Producer',
    text: "Our stage production needed makeup that would read from the back row and still look great up close. They nailed it. The character designs were creative, consistent across multiple shows, and the actors felt so confident. An essential part of our production team.",
    rating: 5,
    service: 'Production Makeup',
  },
  {
    name: 'Amanda K.',
    role: 'Corporate Event Planner',
    text: "We booked face painting for our company family day and it was the best decision we made. They were so professional, great with the kids AND the adults who wanted designs too! The setup was clean, organized, and the art was gallery-worthy. Highly recommend!",
    rating: 5,
    service: 'Face Painting',
  },
  {
    name: 'Chris W.',
    role: 'Photography Studio Owner',
    text: "Needed creative makeup for a fantasy-themed editorial shoot. The looks they created were absolutely stunning! Each one unique and perfectly suited to our vision. Great communication throughout the process and amazing attention to detail. The photos turned out incredible.",
    rating: 5,
    service: 'Production Makeup',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const visibleCount = typeof window !== 'undefined' && window.innerWidth >= 768 ? 3 : 1;

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const getVisibleTestimonials = () => {
    const items = [];
    for (let i = 0; i < Math.min(visibleCount, testimonials.length); i++) {
      items.push(testimonials[(current + i) % testimonials.length]);
    }
    return items;
  };

  return (
    <section id="testimonials" className="py-24 hero-gradient relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.3 + 0.1,
              animation: `sparkle ${2 + Math.random() * 3}s ease-in-out infinite ${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-accent-400 text-sm font-semibold tracking-wider uppercase mb-4">
            <Sparkles className="w-4 h-4" />
            Testimonials
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            What Clients Are
            <span className="text-gradient"> Saying</span>
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            Don't just take my word for it! Hear from the amazing people I've had the pleasure of working with.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-400 to-accent-400 mx-auto rounded-full mt-6" />
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {getVisibleTestimonials().map((testimonial, index) => (
            <div
              key={`${current}-${index}`}
              className="glass rounded-2xl p-8 hover:bg-white/10 hover:border-accent-500/50 transition-all duration-300 group"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-accent-400/50 mb-4 group-hover:text-accent-300 transition-colors" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-rose-400 fill-rose-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-white/80 leading-relaxed mb-6 text-sm">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-semibold">{testimonial.name}</p>
                  <p className="text-white/50 text-sm">{testimonial.role}</p>
                </div>
                <span className={`text-xs font-medium px-3 py-1 rounded-full border ${
                  testimonial.service === 'Face Painting'
                    ? 'bg-primary-500/20 text-primary-300 border-primary-400/30'
                    : 'bg-accent-500/20 text-accent-300 border-accent-400/30'
                }`}>
                  {testimonial.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="w-12 h-12 rounded-full glass flex items-center justify-center text-white/70 hover:text-accent-400 hover:bg-accent-500/10 transition-all border border-white/10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === current
                    ? 'w-8 h-2 bg-gradient-to-r from-primary-400 to-accent-400'
                    : 'w-2 h-2 bg-white/30 hover:bg-accent-400/50'
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-12 h-12 rounded-full glass flex items-center justify-center text-white/70 hover:text-accent-400 hover:bg-accent-500/10 transition-all border border-white/10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}