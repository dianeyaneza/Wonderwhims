import { Heart, Palette, Award, Wand } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-light-50 to-light-100 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-200/40 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent-200/40 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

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
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-accent-500 text-sm font-semibold tracking-wider uppercase mb-4">
            <Wand className="w-4 h-4" />
            About the Artist
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-900 mb-4">
            The Creative Soul Behind
            <span className="text-gradient"> the Magic</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-400 to-accent-400 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image / Visual Side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              {/* YOUR PHOTO HERE */}
              <img 
                src="/images/about-artist.jpg" 
                alt="Face painting artist at work - Wonderfully Whimsical Artistry"
                className="w-full h-full object-cover"
              />
              
              {/* Optional: Overlay gradient for better text contrast if needed */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/20 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
            </div>
            
            {/* Floating accent cards */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 animate-float border border-primary-200">
              <div className="w-12 h-12 rounded-full bg-accent-100 flex items-center justify-center border border-accent-300">
                <Heart className="w-6 h-6 text-accent-600" />
              </div>
              <div>
                <p className="font-bold text-primary-900 text-sm">Loved by Clients</p>
                <p className="text-xs text-primary-600">5-star rated</p>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 animate-float-delayed border border-primary-200">
              <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center border border-primary-300">
                <Award className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <p className="font-bold text-primary-900 text-sm">Professional Grade</p>
                <p className="text-xs text-primary-600">FDA compliant</p>
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div>
            <h3 className="font-script text-3xl font-bold text-primary-900 mb-6">
              Bringing colour, creativity &amp; joy to every face I touch
            </h3>
            <div className="space-y-4 text-primary-800/80 leading-relaxed">
              <p>
                Welcome to <strong className="text-accent-600">Wonderfully Whimsical Artistry</strong> - where 
                imagination knows no bounds and every face becomes a canvas for something extraordinary. 
              </p>
              <p>
                Hi, I'm <strong className="text-accent-600">Rosemarie O'Keefe</strong>. With a decade of experience in both face painting and production makeup, I bring a unique blend of creativity, precision, and passion to every project.
              </p>
              <p>
                Whether I'm painting a child's face into their favorite superhero at a birthday party, crafting 
                intricate fantasy designs at a festival, or applying camera-ready production makeup for film and 
                theater, my goal is always the same: to create moments of pure wonder and delight.
              </p>
              <p>
                I use only the highest quality, hypoallergenic, TGA-compliant professional-grade paints and 
                cosmetics. Safety and artistry go hand-in-hand in everything I do. Every design is crafted with 
                care, whether it's a whimsical butterfly for a little one or dramatic SFX makeup for a production set.
              </p>
            </div>

            {/* Feature Pills */}
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                'Hypoallergenic Products',
                'TGA-Compliant Ingredients',  // ✅ Updated
                'Professionally Insured',
                'All Ages Welcome',
                'Custom Designs',
                'Meets Australian Safety Standards',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full bg-primary-50 text-primary-700 text-sm font-medium border border-primary-200 hover:bg-accent-100 hover:border-accent-300 hover:text-accent-700 transition-all cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-8 bg-gradient-to-r from-primary-500 to-accent-500 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-accent-500/25 transition-all duration-300 hover:scale-105"
            >
              <Wand className="w-4 h-4" />
              Let's Create Together
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}