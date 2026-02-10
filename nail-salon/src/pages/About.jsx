import React from 'react';
import { motion } from 'framer-motion';
import { HiSparkles, HiHeart, HiStar, HiLocationMarker } from 'react-icons/hi';
import { FaWifi } from 'react-icons/fa';

const About = () => {
  const values = [
    {
      icon: HiSparkles,
      title: 'Excellence',
      description: 'Premium products and expert techniques for flawless results every time'
    },
    {
      icon: HiHeart,
      title: 'Luxury',
      description: 'Complimentary WiFi, champagne, juice, and sweets while you indulge'
    },
    {
      icon: HiStar,
      title: 'Convenience',
      description: 'Located in Sandton City with house call services available'
    }
  ];

  return (
    <div className="bg-black text-white pt-32 pb-20">
      {/* Hero */}
      <section className="px-6 lg:px-12 mb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-gold text-xs tracking-[0.3em] uppercase block mb-6">
                Our Story
              </span>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-8">
                About
                <br />
                <span className="text-gold italic">Glitter Bar</span>
              </h1>
              <p className="text-white/70 text-lg leading-relaxed mb-6">
                Glitter Bar is Sandton's premier destination for luxury nail care, eyelash extensions, 
                and body massage services. Located in the heart of Sandton City Mall, we bring you an 
                unparalleled beauty experience.
              </p>
              <p className="text-white/70 text-lg leading-relaxed">
                From intricate nail art to relaxing Swedish massages, our expert technicians deliver 
                exceptional results with every visit.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80"
                  alt="Nail Services"
                  className="w-full h-72 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=600&q=80"
                  alt="Manicure"
                  className="w-full h-72 object-cover mt-12"
                />
                <img
                  src="https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=600&q=80"
                  alt="Nail Art"
                  className="w-full h-72 object-cover -mt-12"
                />
                <img
                  src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80"
                  alt="Eyelashes"
                  className="w-full h-72 object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 border border-gold/30"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 px-6 lg:px-12 bg-gradient-to-b from-black to-neutral-950">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <span className="text-gold text-xs tracking-[0.3em] uppercase block mb-4">
              What We Offer
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-white">
              The Glitter Bar Experience
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className="text-center"
              >
                <div className="w-20 h-20 mx-auto mb-6 border border-gold/30 rounded-full flex items-center justify-center">
                  <value.icon className="text-gold text-3xl" />
                </div>
                <h3 className="font-serif text-2xl text-gold mb-4 tracking-wide">
                  {value.title}
                </h3>
                <p className="text-white/60 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview with Images */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">
              Our Services
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              From nails to lashes to massage, we offer comprehensive beauty and wellness treatments
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Nail Services',
                items: ['Acrylics', 'Gel Manicure & Pedicure', 'Nail Art', 'Bio Sculpture'],
                image: 'https://images.unsplash.com/photo-1599206676335-193c82b13c9e?w=800&q=80'
              },
              {
                title: 'Eyelash Extensions',
                items: ['Classic', 'Hybrid', 'Volume', 'Cluster'],
                image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80'
              },
              {
                title: 'Body Massage',
                items: ['Swedish', 'Deep Tissue', 'Hot Stone', 'Aromatherapy'],
                image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80'
              },
              {
                title: 'Specialty Add-Ons',
                items: ['French Tips', 'Chrome Finish', 'Nail Treatment', 'Custom Shapes'],
                image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80'
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className="group relative overflow-hidden"
              >
                <div className="relative h-80">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="font-serif text-2xl text-gold mb-4">
                      {service.title}
                    </h3>
                    <ul className="space-y-2">
                      {service.items.map((item, i) => (
                        <li key={i} className="text-white/70 text-sm flex items-center">
                          <span className="w-1 h-1 bg-gold rounded-full mr-3"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-32 px-6 lg:px-12 bg-gradient-to-b from-neutral-950 to-black">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border border-gold/20 p-12 md:p-16 text-center"
          >
            <HiLocationMarker className="text-gold text-6xl mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-4xl text-gold mb-8">
              Visit Us at Sandton City
            </h2>
            <div className="space-y-3 text-white/70 mb-8">
              <p className="text-lg">3rd Floor, Sandton City Office Towers</p>
              <p className="text-lg">Sandton City Mall, South Africa</p>
            </div>
            <div className="border-t border-gold/10 pt-8 mt-8">
              <h3 className="text-white text-lg font-serif mb-4">Business Hours</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-white/60">Monday - Friday</div>
                <div className="text-white">9:00 AM – 6:00 PM</div>
                <div className="text-white/60">Saturday</div>
                <div className="text-white">9:00 AM – 4:00 PM</div>
                <div className="text-white/60">Sunday</div>
                <div className="text-gold">Closed</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
