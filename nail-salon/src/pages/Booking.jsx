import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HiCalendar, HiClock, HiUser, HiMail, HiPhone } from 'react-icons/hi';

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    notes: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Booking submitted:', formData);
    alert('Thank you for your booking request! We will contact you shortly to confirm.');
  };

  const services = [
    'Classic Manicure',
    'Luxury Manicure',
    'Gel Manicure',
    'Classic Pedicure',
    'Spa Pedicure',
    'Gel Pedicure',
    'Custom Nail Art',
    'Acrylic Extensions',
    'Gel Extensions',
    'Other'
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
    '5:00 PM', '6:00 PM', '7:00 PM'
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
              Reserve Your Spot
            </span>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-8">
              Book an Appointment
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Select your preferred service and time. We'll confirm your appointment within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="border border-gold/20 p-8 md:p-12 bg-gradient-to-b from-neutral-950 to-black"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <div>
                <h2 className="font-serif text-2xl text-gold mb-8 tracking-wide">
                  Personal Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white/70 text-sm tracking-wider uppercase mb-3">
                      Full Name *
                    </label>
                    <div className="relative">
                      <HiUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gold/50" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-black border border-gold/20 text-white pl-12 pr-4 py-4 focus:border-gold focus:outline-none transition-colors duration-300"
                        placeholder="Jane Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white/70 text-sm tracking-wider uppercase mb-3">
                      Email Address *
                    </label>
                    <div className="relative">
                      <HiMail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gold/50" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-black border border-gold/20 text-white pl-12 pr-4 py-4 focus:border-gold focus:outline-none transition-colors duration-300"
                        placeholder="jane@example.com"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-white/70 text-sm tracking-wider uppercase mb-3">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <HiPhone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gold/50" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full bg-black border border-gold/20 text-white pl-12 pr-4 py-4 focus:border-gold focus:outline-none transition-colors duration-300"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Appointment Details */}
              <div className="pt-8 border-t border-gold/10">
                <h2 className="font-serif text-2xl text-gold mb-8 tracking-wide">
                  Appointment Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-white/70 text-sm tracking-wider uppercase mb-3">
                      Select Service *
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full bg-black border border-gold/20 text-white px-4 py-4 focus:border-gold focus:outline-none transition-colors duration-300 cursor-pointer"
                    >
                      <option value="">Choose a service</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-white/70 text-sm tracking-wider uppercase mb-3">
                      Preferred Date *
                    </label>
                    <div className="relative">
                      <HiCalendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gold/50" />
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full bg-black border border-gold/20 text-white pl-12 pr-4 py-4 focus:border-gold focus:outline-none transition-colors duration-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white/70 text-sm tracking-wider uppercase mb-3">
                      Preferred Time *
                    </label>
                    <div className="relative">
                      <HiClock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gold/50" />
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        className="w-full bg-black border border-gold/20 text-white pl-12 pr-4 py-4 focus:border-gold focus:outline-none transition-colors duration-300 cursor-pointer appearance-none"
                      >
                        <option value="">Choose a time</option>
                        {timeSlots.map((time, index) => (
                          <option key={index} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-white/70 text-sm tracking-wider uppercase mb-3">
                      Additional Notes
                    </label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows="4"
                      className="w-full bg-black border border-gold/20 text-white px-4 py-4 focus:border-gold focus:outline-none transition-colors duration-300 resize-none"
                      placeholder="Any special requests or preferences..."
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-8">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gold text-black py-5 font-medium tracking-[0.15em] text-sm uppercase hover:bg-gold/90 transition-all duration-300"
                >
                  Request Appointment
                </motion.button>
                <p className="text-white/40 text-xs text-center mt-4">
                  * We'll contact you within 24 hours to confirm your appointment
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="px-6 lg:px-12 mt-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h3 className="font-serif text-2xl text-gold mb-6">
              Prefer to Book by Phone?
            </h3>
            <p className="text-white/70 mb-6">
              Call us directly to speak with our team
            </p>
            <a
              href="tel:+15551234567"
              className="text-white text-2xl hover:text-gold transition-colors duration-300"
            >
              +1 (555) 123-4567
            </a>
            <div className="mt-8 text-white/50 text-sm">
              <p>Monday - Friday: 9:00 AM - 8:00 PM</p>
              <p>Saturday: 9:00 AM - 7:00 PM</p>
              <p>Sunday: 10:00 AM - 6:00 PM</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Booking;