import React from 'react';
import { Link } from 'react-router';
import { FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-gold/10 mt-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl tracking-[0.2em] text-gold mb-4">
              GLITTER BAR
            </h3>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Nails and Beauty
            </p>
            <p className="text-white/60 text-sm leading-relaxed">
              Where luxury meets artistry in the heart of Sandton City.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold text-xs tracking-[0.15em] uppercase mb-6">
              Navigate
            </h4>
            <div className="space-y-3">
              {['Home', 'Services', 'Booking', 'Gallery', 'About Us', 'Contact Us'].map((link) => (
                <Link
                  key={link}
                  to={link === 'Home' ? '/' : `/${link.toLowerCase().replace(' ', '-')}`}
                  className="block text-white/60 hover:text-gold text-sm transition-colors duration-300"
                >
                  {link}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-gold text-xs tracking-[0.15em] uppercase mb-6">
              Connect
            </h4>
            <div className="space-y-3 mb-6">
              <p className="text-white/60 text-sm">3rd Floor, Sandton City Office Towers</p>
              <p className="text-white/60 text-sm">Sandton City Mall, South Africa</p>
              <a href="tel:0631329626" className="block text-white/60 hover:text-gold text-sm transition-colors">
                Call / WhatsApp: 063 132 9626
              </a>
            </div>
            <div className="flex space-x-4">
              {[
                { Icon: FaInstagram, link: '#' },
                { Icon: FaFacebookF, link: '#' },
                { Icon: FaWhatsapp, link: 'https://wa.me/27631329626' }
              ].map(({ Icon, link }, index) => (
                <motion.a
                  key={index}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 border border-gold/30 rounded-full flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all duration-300"
                >
                  <Icon className="text-sm" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gold/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-white/40 text-xs tracking-wider">
            © {currentYear} GLITTER BAR NAILS AND BEAUTY. ALL RIGHTS RESERVED.
          </p>
          <p className="text-white/40 text-xs tracking-wider">
            WEBSITE DESIGN BY NEMKSJ
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;