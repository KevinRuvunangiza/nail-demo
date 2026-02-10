import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX } from 'react-icons/hi';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('all');

  const images = [
    { url: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80', category: 'manicure', alt: 'Elegant manicure' },
    { url: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800&q=80', category: 'manicure', alt: 'French manicure' },
    { url: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=800&q=80', category: 'nail-art', alt: 'Artistic nail design' },
    { url: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=800&q=80', category: 'pedicure', alt: 'Luxury pedicure' },
    { url: 'https://images.unsplash.com/photo-1599206676335-193c82b13c9e?w=800&q=80', category: 'nail-art', alt: 'Gold accent nails' },
    { url: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80', category: 'salon', alt: 'Salon interior' },
    { url: 'https://images.unsplash.com/photo-1606155901393-d5c6b2b8f7b2?w=800&q=80', category: 'manicure', alt: 'Classic nails' },
    { url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80', category: 'nail-art', alt: 'Detailed nail art' },
    { url: 'https://images.unsplash.com/photo-1598452963314-b09f397a5c48?w=800&q=80', category: 'pedicure', alt: 'Spa pedicure treatment' },
    { url: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=80', category: 'salon', alt: 'Salon atmosphere' },
    { url: 'https://images.unsplash.com/photo-1562979314-bee7453e911c?w=800&q=80', category: 'nail-art', alt: 'Creative designs' },
    { url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80', category: 'manicure', alt: 'Professional manicure' },
  ];

  const categories = [
    { name: 'All', value: 'all' },
    { name: 'Manicure', value: 'manicure' },
    { name: 'Pedicure', value: 'pedicure' },
    { name: 'Nail Art', value: 'nail-art' },
    { name: 'Salon', value: 'salon' },
  ];

  const filteredImages = filter === 'all' 
    ? images 
    : images.filter(img => img.category === filter);

  return (
    <div className="bg-black text-white pt-32 pb-20">
      {/* Hero */}
      <section className="px-6 lg:px-12 mb-20">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold text-xs tracking-[0.3em] uppercase block mb-6">
              Our Work
            </span>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-8">
              Gallery
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Explore our portfolio of exquisite nail artistry and luxurious treatments
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="px-6 lg:px-12 mb-16">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setFilter(category.value)}
                className={`px-6 py-3 text-sm tracking-[0.15em] uppercase transition-all duration-300 ${
                  filter === category.value
                    ? 'bg-gold text-black'
                    : 'border border-gold/30 text-white/70 hover:border-gold hover:text-gold'
                }`}
              >
                {category.name}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.url}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="group relative aspect-square overflow-hidden cursor-pointer"
                  onClick={() => setSelectedImage(image)}
                >
                  <img
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute bottom-6 left-6 right-6">
                      <p className="text-white text-sm tracking-wider uppercase">
                        {image.alt}
                      </p>
                    </div>
                  </div>
                  {/* Gold border effect on hover */}
                  <div className="absolute inset-0 border-2 border-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-6"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-8 right-8 text-gold hover:text-white transition-colors duration-300 text-4xl"
            >
              <HiX />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={selectedImage.url}
              alt={selectedImage.alt}
              className="max-w-full max-h-[90vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <section className="px-6 lg:px-12 mt-32">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">
              Ready to Create Your Own
              <br />
              <span className="text-gold italic">Masterpiece?</span>
            </h2>
            <p className="text-white/70 mb-8">
              Book your appointment and let our artists bring your vision to life
            </p>
            <motion.a
              href="/booking"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-10 py-4 bg-gold text-black font-medium tracking-[0.15em] text-sm uppercase hover:bg-gold/90 transition-all duration-300"
            >
              Book Now
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;