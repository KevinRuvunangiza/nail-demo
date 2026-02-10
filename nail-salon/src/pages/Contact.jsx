import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HiMail, HiPhone, HiLocationMarker, HiClock } from 'react-icons/hi';
import { FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Redirect to WhatsApp with message
    const message = `Hi, I'm ${formData.name}. ${formData.message}`;
    window.open(`https://wa.me/27631329626?text=${encodeURIComponent(message)}`, '_blank');
  };

  const contactInfo = [
    {
      icon: HiLocationMarker,
      title: 'Visit Us',
      details: ['3rd Floor', 'Sandton City Office Towers', 'Sandton City Mall', 'South Africa']
    },
    {
      icon: HiPhone,
      title: 'Call / WhatsApp',
      details: ['063 132 9626']
    },
    {
      icon: HiClock,
      title: 'Hours',
      details: ['Mon-Fri: 9:00 AM - 6:00 PM', 'Sat: 9:00 AM - 4:00 PM', 'Sun: Closed']
    }
  ];

  const serviceAreas = [
    'Sandton', 'Midrand', 'Alexandra', 'Wynberg', 'Bryanston', 'Hyde Park',
    'Houghton Estate', 'Inanda', 'Morningside', 'Rivonia', 'Rosebank',
    'Atholl', 'Waverley', 'Parkmore', 'Woodmead', 'Fourways', 'Dainfern',
    'Randburg', 'Doornfontein'
  ];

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
              Get In Touch
            </span>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-8">
              Contact Us
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Reach out via WhatsApp, call, or visit us at Sandton City
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information Grid */}
      <section className="px-6 lg:px-12 mb-32">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className="border border-gold/20 p-8 text-center hover:border-gold/40 transition-all duration-300 bg-gradient-to-b from-neutral-950 to-black"
              >
                <div className="w-16 h-16 mx-auto mb-6 border border-gold/30 rounded-full flex items-center justify-center">
                  <info.icon className="text-gold text-2xl" />
                </div>
                <h3 className="text-gold text-sm tracking-[0.15em] uppercase mb-4">
                  {info.title}
                </h3>
                <div className="space-y-2">
                  {info.details.map((detail, i) => (
                    <p key={i} className="text-white/70 text-sm">
                      {detail}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-3xl md:text-4xl text-gold mb-4 tracking-wide">
                Send Us a Message
              </h2>
              <p className="text-white/60 mb-8">Messages will be sent via WhatsApp</p>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-white/70 text-sm tracking-wider uppercase mb-3">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-black border border-gold/20 text-white px-4 py-4 focus:border-gold focus:outline-none transition-colors duration-300"
                    placeholder="Jane Doe"
                  />
                </div>

                <div>
                  <label className="block text-white/70 text-sm tracking-wider uppercase mb-3">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-black border border-gold/20 text-white px-4 py-4 focus:border-gold focus:outline-none transition-colors duration-300"
                    placeholder="jane@example.com"
                  />
                </div>

                <div>
                  <label className="block text-white/70 text-sm tracking-wider uppercase mb-3">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-black border border-gold/20 text-white px-4 py-4 focus:border-gold focus:outline-none transition-colors duration-300"
                    placeholder="063 123 4567"
                  />
                </div>

                <div>
                  <label className="block text-white/70 text-sm tracking-wider uppercase mb-3">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full bg-black border border-gold/20 text-white px-4 py-4 focus:border-gold focus:outline-none transition-colors duration-300 resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gold text-black py-5 font-medium tracking-[0.15em] text-sm uppercase hover:bg-gold/90 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <FaWhatsapp className="text-lg" />
                  Send via WhatsApp
                </motion.button>
              </form>
            </motion.div>

            {/* Location & Social */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* Map Placeholder */}
              <div className="h-96 bg-neutral-900 border border-gold/20 relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80"
                  alt="Sandton Location"
                  className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/80 to-transparent">
                  <div className="text-center">
                    <HiLocationMarker className="text-gold text-6xl mx-auto mb-4" />
                    <p className="text-white text-lg font-serif">3rd Floor</p>
                    <p className="text-white text-lg font-serif">Sandton City Office Towers</p>
                    <p className="text-white/70">Sandton City Mall</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="border border-gold/20 p-8 bg-gradient-to-b from-neutral-950 to-black">
                <h3 className="font-serif text-2xl text-gold mb-6 tracking-wide">
                  Quick Contact
                </h3>
                <div className="space-y-4">
                  <a
                    href="https://wa.me/27631329626"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 border border-gold/20 hover:border-gold hover:bg-gold/5 transition-all duration-300 group"
                  >
                    <span className="flex items-center gap-3">
                      <FaWhatsapp className="text-gold text-xl" />
                      <span className="text-white">WhatsApp Us</span>
                    </span>
                    <span className="text-white/60 group-hover:text-gold transition-colors">063 132 9626</span>
                  </a>
                  <a
                    href="tel:0631329626"
                    className="flex items-center justify-between p-4 border border-gold/20 hover:border-gold hover:bg-gold/5 transition-all duration-300 group"
                  >
                    <span className="flex items-center gap-3">
                      <HiPhone className="text-gold text-xl" />
                      <span className="text-white">Call Us</span>
                    </span>
                    <span className="text-white/60 group-hover:text-gold transition-colors">063 132 9626</span>
                  </a>
                </div>
              </div>

              {/* Social Media */}
              <div className="border border-gold/20 p-8 bg-gradient-to-b from-neutral-950 to-black">
                <h3 className="font-serif text-2xl text-gold mb-6 tracking-wide">
                  Follow Us
                </h3>
                <p className="text-white/70 mb-6">
                  Stay updated with our latest work and special offers
                </p>
                <div className="flex space-x-4">
                  {[
                    { icon: FaInstagram, link: '#' },
                    { icon: FaFacebookF, link: '#' },
                    { icon: FaWhatsapp, link: 'https://wa.me/27631329626' }
                  ].map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="w-12 h-12 border border-gold/30 rounded-full flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all duration-300"
                    >
                      <social.icon />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="px-6 lg:px-12 mt-32">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-gold mb-4">
              We Serve Johannesburg
            </h2>
            <p className="text-white/70">
              House call services available in these areas and surrounding neighborhoods
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="border border-gold/20 p-8 md:p-12 bg-gradient-to-b from-neutral-950 to-black"
          >
            <div className="flex flex-wrap gap-3 justify-center">
              {serviceAreas.map((area, index) => (
                <span
                  key={index}
                  className="px-4 py-2 border border-gold/20 text-white/70 text-sm hover:border-gold hover:text-gold transition-all duration-300"
                >
                  {area}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
