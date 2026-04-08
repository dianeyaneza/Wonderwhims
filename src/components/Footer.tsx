import { Sparkles, Heart, Facebook, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-primary-900 text-white relative overflow-hidden">
      {/* Decorative top border */}
      <div className="h-1 bg-gradient-to-r from-primary-500 via-accent-500 to-rose-500" />

      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-accent-400" />
              <span className="font-script text-2xl font-bold text-white">
                Wonderfully Whimsical
              </span>
            </div>
            <p className="text-white/70 leading-relaxed mb-6">
              Professional face painting and production makeup artistry. Creating magical experiences, one brushstroke at a time.
            </p>
            <a
              href="https://www.facebook.com/people/Wonderfully-Whimsical-Artistry/100063550795317/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/70 hover:text-accent-400 transition-colors"
            >
              <Facebook className="w-5 h-5" />
              <span className="text-sm">Follow on Facebook</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-bold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About', href: '#about' },
                { label: 'Face Painting', href: '#services' },
                { label: 'Production Makeup', href: '#services' },
                { label: 'Testimonials', href: '#testimonials' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-accent-400 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg font-bold mb-4 text-white">Services</h4>
            <div className="space-y-4">
              <div className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-accent-500/50 transition-colors">
                <p className="font-semibold text-sm text-white">🎨 Face Painting</p>
                <p className="text-white/60 text-xs mt-1">
                  Parties, festivals, events &amp; more
                </p>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-rose-500/50 transition-colors">
                <p className="font-semibold text-sm text-white">🎬 Production Makeup</p>
                <p className="text-white/60 text-xs mt-1">
                  Film, theater, TV &amp; photo shoots
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm flex items-center gap-1">
            © {new Date().getFullYear()} Wonderfully Whimsical Artistry. Made with{' '}
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline" /> and a whole lot of glitter.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-white/70 hover:text-accent-400 transition-colors text-sm group"
          >
            Back to top
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}