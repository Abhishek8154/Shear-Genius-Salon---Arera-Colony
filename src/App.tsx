/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Instagram, 
  Facebook, 
  Scissors, 
  User, 
  Sparkles, 
  ChevronRight,
  Menu,
  X,
  Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SERVICES = [
  {
    title: "Hair Styling",
    description: "Expert cuts, styling, and blowouts tailored to your unique look.",
    price: "Starting from ₹300",
    icon: <Scissors className="w-6 h-6" />
  },
  {
    title: "Hair Coloring",
    description: "Professional Matrix coloring services from highlights to full transformations.",
    price: "Starting from ₹1500",
    icon: <Sparkles className="w-6 h-6" />
  },
  {
    title: "Skin Care",
    description: "Rejuvenating facials and skin treatments for a radiant glow.",
    price: "Starting from ₹800",
    icon: <User className="w-6 h-6" />
  },
  {
    title: "Bridal & Party Makeup",
    description: "Stunning makeup looks for your most special occasions.",
    price: "Consult for pricing",
    icon: <Star className="w-6 h-6" />
  }
];

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1595476108010-b4d1f802b1b1?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=800"
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfcfb] text-[#1a1a1a] font-sans selection:bg-[#d4af37] selection:text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-2xl font-serif tracking-tighter font-bold uppercase">Shear Genius</span>
            <span className="text-[10px] tracking-[0.2em] uppercase opacity-60 -mt-1">Matrix Unisex Salon</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium uppercase tracking-widest">
            {['Services', 'Gallery', 'About', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className="hover:text-[#d4af37] transition-colors"
              >
                {item}
              </button>
            ))}
            <a 
              href="tel:07552425250"
              className="bg-[#1a1a1a] text-white px-6 py-2 rounded-full hover:bg-[#d4af37] transition-all duration-300"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col space-y-8 text-2xl font-serif">
              {['Services', 'Gallery', 'About', 'Contact'].map((item) => (
                <button 
                  key={item} 
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-left border-b border-gray-100 pb-4"
                >
                  {item}
                </button>
              ))}
              <a 
                href="tel:07552425250"
                className="text-[#d4af37]"
              >
                Call to Book: 07552425250
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=2000" 
            alt="Salon Interior" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#fdfcfb] via-[#fdfcfb]/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block text-[#d4af37] font-medium tracking-[0.3em] uppercase mb-4">Arera Colony, Bhopal</span>
            <h1 className="text-6xl md:text-8xl font-serif leading-[0.9] mb-8">
              Elevate Your <br />
              <span className="italic text-[#d4af37]">Natural Style</span>
            </h1>
            <p className="text-lg text-gray-600 mb-10 max-w-md leading-relaxed">
              Experience the perfect blend of Matrix expertise and personalized care at Bhopal's premier unisex salon.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => scrollToSection('services')}
                className="bg-[#1a1a1a] text-white px-10 py-4 rounded-full flex items-center justify-center gap-2 hover:bg-[#d4af37] transition-all group"
              >
                Explore Services
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <a 
                href="https://maps.app.goo.gl/WdKaQQrsLu61MaMMA"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#1a1a1a] px-10 py-4 rounded-full flex items-center justify-center gap-2 hover:bg-[#1a1a1a] hover:text-white transition-all"
              >
                Find Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-serif mb-4">Our Expertise</h2>
              <p className="text-gray-500">From classic cuts to modern transformations, our skilled stylists use premium Matrix products to deliver exceptional results.</p>
            </div>
            <div className="text-right">
              <span className="text-sm uppercase tracking-widest opacity-40">Unisex Services</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 border border-gray-100 rounded-3xl hover:border-[#d4af37]/30 hover:shadow-xl hover:shadow-[#d4af37]/5 transition-all group"
              >
                <div className="w-12 h-12 bg-[#fdfcfb] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#d4af37] group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-serif mb-3">{service.title}</h3>
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">{service.description}</p>
                <span className="text-sm font-medium text-[#d4af37]">{service.price}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-[#fdfcfb]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Salon Gallery</h2>
            <p className="text-gray-500 max-w-lg mx-auto">A glimpse into our world of beauty and professional care.</p>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {GALLERY_IMAGES.map((img, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative overflow-hidden rounded-3xl group"
              >
                <img 
                  src={img} 
                  alt={`Gallery ${index}`} 
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-[40px] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1000" 
                  alt="Stylist at work" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-[#d4af37] text-white p-10 rounded-3xl hidden md:block">
                <p className="text-4xl font-serif mb-1">10+</p>
                <p className="text-xs uppercase tracking-widest font-medium">Years of Excellence</p>
              </div>
            </div>
            <div>
              <span className="text-[#d4af37] font-medium tracking-[0.3em] uppercase mb-4 block">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">Where Artistry Meets <br />Professional Care</h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  Shear Genius (Arera Colony) is a premier Matrix Unisex Salon dedicated to providing top-tier hair and beauty services in the heart of Bhopal. 
                </p>
                <p>
                  Our team of expert stylists and beauty therapists are trained in the latest international techniques, ensuring that every client leaves our salon feeling confident and rejuvenated. We exclusively use professional Matrix products to guarantee the best results for your hair and skin.
                </p>
                <div className="grid grid-cols-2 gap-8 pt-6">
                  <div>
                    <h4 className="font-serif text-lg mb-2">Expert Team</h4>
                    <p className="text-sm">Certified professionals with years of experience.</p>
                  </div>
                  <div>
                    <h4 className="font-serif text-lg mb-2">Premium Products</h4>
                    <p className="text-sm">Exclusively using Matrix professional range.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-[#1a1a1a] text-white rounded-t-[60px]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif mb-12">Visit Us</h2>
              <div className="space-y-10">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-[#d4af37]" />
                  </div>
                  <div>
                    <h4 className="text-sm uppercase tracking-widest text-[#d4af37] mb-2">Location</h4>
                    <p className="text-lg opacity-80 leading-relaxed">
                      E 4/67 Opposite Tawa Complex,<br />
                      near Bittan Market, Arera Colony,<br />
                      Bhopal, Madhya Pradesh 462016
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-[#d4af37]" />
                  </div>
                  <div>
                    <h4 className="text-sm uppercase tracking-widest text-[#d4af37] mb-2">Contact</h4>
                    <a href="tel:07552425250" className="text-2xl font-serif hover:text-[#d4af37] transition-colors">
                      0755 242 5250
                    </a>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-[#d4af37]" />
                  </div>
                  <div>
                    <h4 className="text-sm uppercase tracking-widest text-[#d4af37] mb-2">Hours</h4>
                    <p className="text-lg opacity-80">Open Daily: 10:00 AM - 8:30 PM</p>
                  </div>
                </div>
              </div>

              <div className="mt-16 flex gap-4">
                <a href="#" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#d4af37] transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#d4af37] transition-all">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="h-[500px] rounded-[40px] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 border border-white/10">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3666.864386927941!2d77.4326!3d23.211!2m3!1f0!2f0!3f0!3m2!1i1026!2i768!4f13.1!3m3!1m2!1s0x397c427000000001%3A0x7b7b7b7b7b7b7b7b!2sShear%20Genius%20(Arera%20colony)%20Matrix%20Unisex%20salon%20bhopal!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-24 pt-8 border-t border-white/10 flex flex-col md:row justify-between items-center gap-6 text-sm opacity-40">
          <p>© 2026 Shear Genius Matrix Unisex Salon. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </section>
    </div>
  );
}
