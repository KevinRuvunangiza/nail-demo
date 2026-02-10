import React from 'react';
import { motion } from 'framer-motion';
import { HiCheck } from 'react-icons/hi';

const Services = () => {
  const services = [
    {
      category: 'Acrylics & GEL Services',
      image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800&q=80',
      items: [
        { name: 'Acrylic Tips & GEL', price: 'R420', description: 'Full set of acrylic tips with gel polish' },
        { name: 'Soft GEL Tips & GEL', price: 'R400', description: 'Gentle soft gel tips with gel polish' },
        { name: 'Acrylic Color & Tips', price: 'R400', description: 'Colored acrylic with tips' },
        { name: 'Acrylic Overlay & GEL', price: 'R320', description: 'Natural nail overlay with gel' },
        { name: 'Overlay / Soft GEL Fill & GEL', price: 'R350', description: 'Fill and refresh with gel polish' },
        { name: 'Acrylic Dip & GEL', price: 'R340', description: 'Dip powder with gel finish' },
        { name: 'Acrylic Overlays, Tips Soak Off', price: 'R100', description: 'Professional removal service' },
      ]
    },
    {
      category: 'GELISH / EVO / BIOSCUPTURE',
      image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80',
      items: [
        { name: 'Application Only', price: 'R300', description: 'Premium gel brand application' },
        { name: 'Soak Off and Re-Application', price: 'R350', description: 'Remove old gel and apply fresh coat' },
        { name: 'Soft GEL Tip & GELISH/EVO', price: 'R500', description: 'Soft tips with premium gel' },
        { name: 'Acrylic Tips & GELISH/EVO', price: 'R450', description: 'Acrylic tips with premium gel' },
        { name: 'Signature Manicure & GELISH', price: 'R430', description: 'Complete manicure with premium gel' },
        { name: 'Signature Pedicure & GELISH', price: 'R480', description: 'Luxurious pedicure with premium gel' },
      ]
    },
    {
      category: 'Nail Art Services',
      image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=800&q=80',
      items: [
        { name: 'Simple Art', price: 'R15 per nail', description: 'Basic designs and patterns' },
        { name: 'Complex Art', price: 'R20 per nail', description: 'Intricate detailed designs' },
        { name: 'Ombre', price: 'R180 per set', description: 'Beautiful gradient effect' },
        { name: 'Cat Eye GEL', price: 'R180 per set', description: 'Mesmerizing magnetic effect' },
      ]
    },
    {
      category: 'Eyelashes',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
      items: [
        { name: 'Removal', price: 'R200', description: 'Professional lash removal' },
        { name: 'Cluster', price: 'R350', description: 'Cluster lash application' },
        { name: 'Classic', price: 'R550', description: 'Classic individual lashes' },
        { name: 'Hybrid', price: 'R650', description: 'Mix of classic and volume' },
        { name: 'Volume', price: 'R800', description: 'Full volume lash extensions' },
      ]
    },
    {
      category: 'GEL / FEET',
      image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=800&q=80',
      items: [
        { name: 'GEL Application (Feet)', price: 'R250', description: 'Gel polish on toes' },
        { name: 'GEL Soak Off & Re-Application', price: 'R300', description: 'Remove and reapply gel' },
        { name: 'Pedicure & GEL Application', price: 'R430', description: 'Full pedicure with gel' },
        { name: 'Pedicure On Own', price: 'R300', description: 'Soak, scrub, exfoliate, massage' },
        { name: 'Foot Massage (30 Minutes)', price: 'R250', description: 'Relaxing foot massage' },
      ]
    },
    {
      category: 'GEL / HANDS',
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80',
      items: [
        { name: 'GEL Application (Hands)', price: 'R250', description: 'Gel polish on natural nails' },
        { name: 'GEL Soak Off & Re-Application', price: 'R300', description: 'Remove and reapply gel' },
        { name: 'Manicure with GEL Application', price: 'R395', description: 'Complete manicure with gel' },
        { name: 'Manicure On Own', price: 'R300', description: 'File, soak, scrub, exfoliation, buff, massage' },
        { name: 'Buff & Shine', price: 'R200', description: 'Natural nail buffing and shine' },
      ]
    },
    {
      category: 'Body Massage',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80',
      items: [
        { name: 'Scalp and Shoulders', price: 'R350 (30min)', description: 'Targeted upper body relief' },
        { name: 'Swedish', price: 'R450 (1hour)', description: 'Classic relaxation massage' },
        { name: 'Hot Stone', price: 'R550 (1hour)', description: 'Therapeutic heated stones' },
        { name: 'Aromatherapy', price: 'R600 (1hour)', description: 'Essential oils and relaxation' },
        { name: 'Deep Tissue', price: 'R600 (1hour)', description: 'Intensive muscle therapy' },
      ]
    },
    {
      category: 'Nail Add-Ons',
      image: 'https://images.unsplash.com/photo-1599206676335-193c82b13c9e?w=800&q=80',
      items: [
        { name: 'Soak Off GEL', price: 'R70', description: 'Gel removal service' },
        { name: 'GEL Hardener Full Set', price: 'R60', description: 'Strengthening treatment' },
        { name: 'French Full Set', price: 'R60', description: 'Classic French tips' },
        { name: 'Chrome Full Set', price: 'R60', description: 'Mirror chrome finish' },
        { name: 'Nail Repair / Fix', price: 'R40', description: 'Single nail repair' },
        { name: 'Nail Treatment', price: 'R300', description: 'Intensive nail care' },
        { name: 'Shape & Length', price: 'R60', description: 'Coffin, stiletto, or almond' },
      ]
    },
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
              Our Menu
            </span>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-8">
              Services & Pricing
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Discover our comprehensive selection of nail, beauty, and massage services
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="px-6 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-32">
          {services.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.05, duration: 0.8 }}
            >
              {/* Category Header with Image */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
                <div className="relative overflow-hidden h-64 lg:h-80">
                  <img
                    src={category.image}
                    alt={category.category}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <h2 className="absolute bottom-8 left-8 font-serif text-3xl md:text-4xl text-gold tracking-wide">
                    {category.category}
                  </h2>
                </div>
                
                {/* Service Items */}
                <div className="space-y-8">
                  {category.items.map((service, serviceIndex) => (
                    <motion.div
                      key={serviceIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: serviceIndex * 0.05, duration: 0.6 }}
                      className="border-b border-white/5 pb-6 last:border-0"
                    >
                      <div className="flex justify-between items-baseline mb-2">
                        <h3 className="font-serif text-xl text-white">
                          {service.name}
                        </h3>
                        <span className="text-gold text-lg font-light whitespace-nowrap ml-4">
                          {service.price}
                        </span>
                      </div>
                      <p className="text-white/60 text-sm">
                        {service.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Business Hours */}
      <section className="px-6 lg:px-12 mt-32">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border border-gold/20 p-8 md:p-12 bg-gradient-to-b from-neutral-950 to-black"
          >
            <h3 className="font-serif text-2xl text-gold mb-8 tracking-wide text-center">
              Business Hours
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-white/70">
              <div className="flex justify-between">
                <span>Monday</span>
                <span className="text-white">9:00 AM – 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Tuesday</span>
                <span className="text-white">9:00 AM – 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Wednesday</span>
                <span className="text-white">9:00 AM – 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Thursday</span>
                <span className="text-white">9:00 AM – 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Friday</span>
                <span className="text-white">9:00 AM – 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span className="text-white">9:00 AM – 4:00 PM</span>
              </div>
              <div className="flex justify-between md:col-span-2 border-t border-gold/10 pt-6 mt-6">
                <span>Sunday</span>
                <span className="text-gold">Closed</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Important Info */}
      <section className="px-6 lg:px-12 mt-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border border-gold/20 p-8 md:p-12"
          >
            <h3 className="font-serif text-2xl text-gold mb-8 tracking-wide">
              Important Information
            </h3>
            <div className="space-y-6 text-white/70">
              <div>
                <h4 className="text-white text-sm tracking-[0.15em] uppercase mb-2">
                  Booking Fee
                </h4>
                <p className="text-sm leading-relaxed">
                  50% booking fee required to secure your appointment (non-refundable).
                </p>
              </div>
              <div>
                <h4 className="text-white text-sm tracking-[0.15em] uppercase mb-2">
                  House Calls
                </h4>
                <p className="text-sm leading-relaxed">
                  We offer house call services throughout Johannesburg. Call-out and transport fees depend on area and distance. Call 063 132 9626 for more information.
                </p>
              </div>
              <div>
                <h4 className="text-white text-sm tracking-[0.15em] uppercase mb-2">
                  Complimentary Amenities
                </h4>
                <p className="text-sm leading-relaxed">
                  Enjoy free WiFi, champagne, juice, and sweets during your visit.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
