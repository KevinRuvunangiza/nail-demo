import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router';
import { HiArrowRight, HiSparkles, HiGift } from 'react-icons/hi';
import { FaWifi } from 'react-icons/fa';

const Home = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <div className="bg-black text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1920&q=80"
            alt="Luxury Nails"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black"></div>
        </div>

        {/* Content */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="relative z-10 text-center px-6 max-w-5xl"
        >
          <motion.div
            variants={fadeInUp}
            className="mb-6"
          >
            <span className="text-gold text-xs tracking-[0.3em] uppercase">
              Sandton's Premier Beauty Destination
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="font-serif text-5xl md:text-7xl lg:text-8xl mb-8 tracking-wide"
          >
            <span className="text-white">Glitter Bar</span>
            <br />
            <span className="text-gold italic">Nails and Beauty</span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-white/70 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Experience exquisite nail artistry, eyelash extensions, and body massages in the heart of Sandton City
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <Link to="/booking">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-gold text-black font-medium tracking-[0.15em] text-sm uppercase hover:bg-gold/90 transition-all duration-300 group"
              >
                Make Your Appointment
                <HiArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
            <Link to="/services">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 border border-gold text-gold font-medium tracking-[0.15em] text-sm uppercase hover:bg-gold hover:text-black transition-all duration-300"
              >
                View Services
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-px h-16 bg-gradient-to-b from-transparent via-gold to-transparent"
          ></motion.div>
        </motion.div>
      </section>

      {/* Featured Services */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <span className="text-gold text-xs tracking-[0.3em] uppercase block mb-4">
              Our Services
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white">
              Signature Treatments
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Acrylics',
                description: 'Premium acrylic extensions and overlays',
                image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800&q=80',
                link: '/services'
              },
              {
                title: 'Gelish & Bio Sculpture',
                description: 'Long-lasting gel manicures and pedicures',
                image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80',
                link: '/services'
              },
              {
                title: 'Eyelashes',
                description: 'Classic, hybrid, and volume lash extensions',
                image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
                link: '/services'
              },
              {
                title: 'Body Massage',
                description: 'Swedish, deep tissue, and aromatherapy',
                image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80',
                link: '/services'
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <Link to={service.link}>
                  <div className="relative overflow-hidden mb-6 aspect-square">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 right-6">
                      <h3 className="font-serif text-xl text-white mb-2 tracking-wide">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-white/60 leading-relaxed text-sm">
                    {service.description}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="py-20 px-6 lg:px-12 bg-gradient-to-b from-black to-neutral-950">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border border-gold/20 p-12 bg-gradient-to-br from-neutral-950 to-black"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <FaWifi className="text-gold text-4xl mx-auto mb-4" />
                <h3 className="text-white text-lg font-serif mb-2">Free WiFi</h3>
                <p className="text-white/60 text-sm">Stay connected while you relax</p>
              </div>
              <div>
                <HiSparkles className="text-gold text-4xl mx-auto mb-4" />
                <h3 className="text-white text-lg font-serif mb-2">Champagne & Treats</h3>
                <p className="text-white/60 text-sm">Complimentary refreshments</p>
              </div>
              <div>
                <HiGift className="text-gold text-4xl mx-auto mb-4" />
                <h3 className="text-white text-lg font-serif mb-2">Premium Experience</h3>
                <p className="text-white/60 text-sm">Juice and sweets included</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Location & House Calls */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-gold text-xs tracking-[0.3em] uppercase block mb-6">
                Convenient Location
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-white mb-8">
                Visit Us at Sandton City
              </h2>
              <div className="space-y-4 text-white/70 mb-8">
                <p className="text-lg">3rd Floor, Sandton City Office Towers</p>
                <p className="text-lg">Sandton City Mall, South Africa</p>
                <p className="text-lg">Call / WhatsApp: <a href="tel:0631329626" className="text-gold hover:underline">063 132 9626</a></p>
              </div>
              <div className="border-l-2 border-gold pl-6 mb-8">
                <h3 className="text-white text-xl font-serif mb-4">House Calls Available</h3>
                <p className="text-white/70 leading-relaxed">
                  We also offer house call services throughout Johannesburg. Call-out and transport fees depend on area and distance.
                </p>
              </div>
              <a href="tel:0631329626">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="text-gold tracking-[0.15em] text-sm uppercase group"
                >
                  Call for House Call Info
                  <HiArrowRight className="inline-block ml-2 group-hover:translate-x-2 transition-transform" />
                </motion.button>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80"
                  alt="Salon Interior"
                  className="w-full h-64 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80"
                  alt="Nail Art"
                  className="w-full h-64 object-cover mt-12"
                />
                <img
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80"
                  alt="Detailed Work"
                  className="w-full h-64 object-cover -mt-12"
                />
                <img
                  src="https://images.unsplash.com/photo-1599206676335-193c82b13c9e?w=600&q=80"
                  alt="Luxury Experience"
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 w-48 h-48 border border-gold/30"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 lg:px-12 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=1920&q=80"
            alt="Background"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center max-w-3xl mx-auto"
        >
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-8">
            Ready for Your
            <br />
            <span className="text-gold italic">Luxury Experience?</span>
          </h2>
          <p className="text-white/70 text-lg mb-6">
            50% booking fee required (non-refundable)
          </p>
          <p className="text-white/50 text-sm mb-12">
            Enjoy complimentary WiFi, champagne, juice, and sweets during your visit
          </p>
          <Link to="/booking">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-5 bg-gold text-black font-medium tracking-[0.15em] text-sm uppercase hover:bg-gold/90 transition-all duration-300"
            >
              Book Now
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;