import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-luxury-dark text-luxury-cream border-t border-luxury-gold/20 pt-16 pb-8 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Logo & About */}
          <div className="space-y-4">
            <h3 className="font-playfair text-xl font-bold tracking-widest text-luxury-goldLight uppercase">
              MAHESWARI
            </h3>
            <p className="text-[10px] tracking-[0.3em] font-medium text-luxury-gold uppercase -mt-3">
              Home Atelier
            </p>
            <p className="text-xs text-luxury-cream/75 leading-relaxed pt-2">
              Premium home decor, bespoke furniture, and curated decorative furnishings designed to enhance the timeless beauty of your living spaces.
            </p>
            <div className="flex space-x-4 pt-3">
              <a href="#" className="text-luxury-cream/70 hover:text-luxury-gold transition-colors duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="text-luxury-cream/70 hover:text-luxury-gold transition-colors duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="text-luxury-cream/70 hover:text-luxury-gold transition-colors duration-300">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-luxury-gold">
              Collections
            </h4>
            <ul className="space-y-2 text-xs text-luxury-cream/75">
              <li><a href="#" className="hover:text-luxury-goldLight transition-colors">Lighting Collection</a></li>
              <li><a href="#" className="hover:text-luxury-goldLight transition-colors">Bespoke Furniture</a></li>
              <li><a href="#" className="hover:text-luxury-goldLight transition-colors">Modern Rugs & Textiles</a></li>
              <li><a href="#" className="hover:text-luxury-goldLight transition-colors">Decorative Ceramic Vases</a></li>
              <li><a href="#" className="hover:text-luxury-goldLight transition-colors">Abstract Wall Sculptures</a></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-luxury-gold">
              Atelier Info
            </h4>
            <ul className="space-y-3 text-xs text-luxury-cream/75">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-luxury-gold flex-shrink-0 mt-0.5" />
                <span>102 Palace Orchard Road, Sadashivanagar, Bangalore, KA, India</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-luxury-gold flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-luxury-gold flex-shrink-0" />
                <span>concierge@maheswarihome.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / Signup */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-luxury-gold">
              Join the Atelier
            </h4>
            <p className="text-xs text-luxury-cream/75 leading-relaxed">
              Subscribe to receive updates on seasonal exhibitions, private collections, and exclusive designs.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col space-y-2">
              <input
                type="email"
                placeholder="Enter email address"
                className="w-full bg-luxury-charcoal/80 border border-luxury-gold/30 text-xs px-3 py-2 text-luxury-cream focus:outline-none focus:border-luxury-gold transition-colors duration-300"
              />
              <button type="submit" className="luxury-btn-gold py-2 w-full text-center">
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="mt-16 pt-8 border-t border-luxury-gold/10 text-center flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-luxury-cream/60">
          <p>© {new Date().getFullYear()} Maheswari Home Atelier. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-luxury-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-luxury-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-luxury-gold transition-colors">Shipping & Returns</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
