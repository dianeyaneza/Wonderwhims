import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Wand, ZoomIn } from 'lucide-react';

// 📸 Your gallery images - category field kept for modal caption (optional)
const galleryImages = [
  {
    id: 1,
    src: '/images/gallery/girl-rainbow-facepaint.jpg',
    alt: 'Rainbow unicorn face painting for birthday party',
  },
  {
    id: 2,
    src: '/images/gallery/boy-dragon-facepaint.jpg',
    alt: 'Dragon face paint design for kids party',
  },
  {
    id: 3,
    src: '/images/gallery/girl-wonderwoman-facepaint.jpg',
    alt: 'Wonder Woman superhero face paint',
  },
  {
    id: 4,
    src: '/images/gallery/boy-spiderman-facepaint.jpg',
    alt: 'Spider-Man mask face painting',
  },
  {
    id: 5,
    src: '/images/gallery/girl-flowers-facepaint.jpg',
    alt: 'Floral face paint design with glitter accents',
  },
  {
    id: 6,
    src: '/images/gallery/boy-tiger-facepaint.jpg',
    alt: 'Tiger face paint for festival event',
  },
  {
    id: 7,
    src: '/images/gallery/rose-nightsky.jpg',
    alt: 'Night sky rose makeup for editorial shoot',
  },
  {
    id: 8,
    src: '/images/gallery/rose-avatar.jpg',
    alt: 'Fantasy Avatar-inspired makeup design',
  },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openModal = (id: number) => setSelectedImage(id);
  const closeModal = () => setSelectedImage(null);

  const nextImage = () => {
    if (selectedImage === null) return;
    const currentIndex = galleryImages.findIndex((img) => img.id === selectedImage);
    const nextIndex = (currentIndex + 1) % galleryImages.length;
    setSelectedImage(galleryImages[nextIndex].id);
  };

  const prevImage = () => {
    if (selectedImage === null) return;
    const currentIndex = galleryImages.findIndex((img) => img.id === selectedImage);
    const prevIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    setSelectedImage(galleryImages[prevIndex].id);
  };

  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  const selectedImageData = galleryImages.find((img) => img.id === selectedImage);

  return (
    <section id="gallery" className="py-24 bg-gradient-to-b from-light-50 to-light-100 relative overflow-hidden">
      {/* Decorative elements */}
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
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-accent-500 text-sm font-semibold tracking-wider uppercase mb-4">
            <Wand className="w-4 h-4" />
            Portfolio
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-900 mb-4">
            A Gallery of
            <span className="text-gradient"> Magical Transformations</span>
          </h2>
          <p className="text-primary-700/80 max-w-2xl mx-auto text-lg">
            Browse my recent work - from whimsical face painting to professional production makeup. 
            Click any image to view it full size.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-400 to-accent-400 mx-auto rounded-full mt-6" />
        </div>

        {/* ✅ Filter Buttons REMOVED */}

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 bg-white border border-primary-100"
              onClick={() => openModal(image.id)}
            >
              {/* Image */}
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              
              {/* Overlay on hover - Simplified */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div className="flex items-center gap-1 text-white text-xs">
                  <ZoomIn className="w-3 h-3" />
                  View full size
                </div>
              </div>

              {/* ✅ Category badge REMOVED */}
            </div>
          ))}
        </div>

        {/* View More CTA */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-accent-500/25 transition-all duration-300 hover:scale-105"
          >
            <Wand className="w-4 h-4" />
            Book Your Transformation
          </a>
        </div>
      </div>

      {/* 🔍 Image Modal/Lightbox */}
      {selectedImageData && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          onClick={closeModal}
        >
          {/* Close button */}
          <button
            onClick={closeModal}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation arrows */}
          <button
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Image container */}
          <div 
            className="max-w-5xl w-full max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImageData.src}
              alt={selectedImageData.alt}
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
            />
            <p className="mt-4 text-white/90 text-center max-w-2xl">
              {selectedImageData.alt}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}