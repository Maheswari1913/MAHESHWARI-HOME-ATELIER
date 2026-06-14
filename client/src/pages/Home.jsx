import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import { CartContext } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import { SlidersHorizontal, ArrowRight, ShieldCheck, Truck, RotateCcw, Send, CheckCircle2 } from 'lucide-react';

const Home = ({ searchVal, selectedCategory, onCategorySelect }) => {
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters state
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [showFiltersPanel, setShowFiltersPanel] = useState(false);
  
  // Modal state
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // Contact Message state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactLoading, setContactLoading] = useState(false);

  // Fetch products based on category, search, prices
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let url = `/products?search=${searchVal || ''}`;
        if (selectedCategory && selectedCategory !== 'All') {
          url += `&category=${selectedCategory}`;
        }
        if (minPrice) url += `&minPrice=${minPrice}`;
        if (maxPrice) url += `&maxPrice=${maxPrice}`;
        
        let sortQuery = 'createdAt';
        if (sortBy === 'priceAsc') sortQuery = 'priceAsc';
        else if (sortBy === 'priceDesc') sortQuery = 'priceDesc';
        else if (sortBy === 'rating') sortQuery = 'rating';
        url += `&sort=${sortQuery}`;

        const response = await axios.get(url);
        if (response.data.success) {
          setProducts(response.data.data);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    // Add brief debounce if search changes rapidly
    const delayDebounce = setTimeout(() => {
      fetchProducts();
    }, 250);

    return () => clearTimeout(delayDebounce);
  }, [searchVal, selectedCategory, minPrice, maxPrice, sortBy]);

  // Buy Now function
  const handleBuyNow = (product, quantity = 1) => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  // Submit Contact message
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMsg) return;

    setContactLoading(true);
    try {
      const response = await axios.post('/messages', {
        name: contactName,
        email: contactEmail,
        message: contactMsg
      });
      if (response.data.success) {
        setContactSuccess(true);
        setContactName('');
        setContactEmail('');
        setContactMsg('');
        setTimeout(() => setContactSuccess(false), 5000);
      }
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setContactLoading(false);
    }
  };

  // Categories list with backgrounds/icons
  const categoriesList = [
    { name: 'All', value: 'All', img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=300&auto=format&fit=crop&q=80' },
    { name: 'Lighting', value: 'Lighting', img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300&auto=format&fit=crop&q=80' },
    { name: 'Wall Art', value: 'Wall Art', img: 'https://images.unsplash.com/photo-1580136579312-94651dfd596d?w=300&auto=format&fit=crop&q=80' },
    { name: 'Furniture', value: 'Furniture', img: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=300&auto=format&fit=crop&q=80' },
    { name: 'Cushions', value: 'Cushions', img: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=300&auto=format&fit=crop&q=80' },
    { name: 'Vases', value: 'Vases', img: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=300&auto=format&fit=crop&q=80' },
    { name: 'Rugs', value: 'Rugs', img: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=300&auto=format&fit=crop&q=80' }
  ];

  return (
    <div className="pb-12 bg-luxury-cream">
      
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden bg-luxury-beige min-h-[500px] md:min-h-[650px] flex items-center border-b border-luxury-gold/15">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&auto=format&fit=crop&q=80"
            alt="Luxury Interior Banner"
            className="w-full h-full object-cover filter brightness-95 opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-luxury-cream via-luxury-cream/70 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-xl space-y-6">
            <span className="text-[10px] tracking-[0.4em] font-semibold text-luxury-brown uppercase block animate-fade-in">
              Crafting Timeless Living
            </span>
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-luxury-dark leading-tight animate-slide-up">
              LUXURY <br />
              <span className="font-playfair italic font-medium text-luxury-brown">Atelier Decor</span>
            </h1>
            <p className="text-xs sm:text-sm text-luxury-charcoal/85 leading-relaxed">
              Discover a handpicked collection of exquisite furnishings, handwoven rugs, and contemporary artistic lighting. Curated to reflect the sophistication of modern luxury living.
            </p>
            <div className="flex space-x-4 pt-2">
              <button
                onClick={() => onCategorySelect('Furniture')}
                className="luxury-btn-primary py-3 px-8 flex items-center space-x-2"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById('curated-atelier');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="luxury-btn-secondary py-3 px-8"
              >
                Explore More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Stat Bar */}
      <section className="bg-luxury-dark text-luxury-cream py-8 border-b border-luxury-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="font-playfair text-2xl md:text-3xl font-bold text-luxury-gold">24k+</p>
              <p className="text-[10px] tracking-wider uppercase font-semibold text-luxury-cream/60 mt-1">Premium Products</p>
            </div>
            <div>
              <p className="font-playfair text-2xl md:text-3xl font-bold text-luxury-gold">12+</p>
              <p className="text-[10px] tracking-wider uppercase font-semibold text-luxury-cream/60 mt-1">Years of Excellence</p>
            </div>
            <div>
              <p className="font-playfair text-2xl md:text-3xl font-bold text-luxury-gold">100%</p>
              <p className="text-[10px] tracking-wider uppercase font-semibold text-luxury-cream/60 mt-1">Artisanal Sourcing</p>
            </div>
            <div>
              <p className="font-playfair text-2xl md:text-3xl font-bold text-luxury-gold">4.9★</p>
              <p className="text-[10px] tracking-wider uppercase font-semibold text-luxury-cream/60 mt-1">Customer Reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Circle Navigation / Showcase */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-luxury-dark uppercase tracking-widest">
            Curated Collections
          </h2>
          <div className="w-12 h-0.5 bg-luxury-gold mx-auto mt-2.5"></div>
        </div>

        <div className="flex space-x-4 md:justify-center overflow-x-auto pb-4">
          {categoriesList.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => onCategorySelect(cat.value)}
              className="flex flex-col items-center flex-shrink-0 group"
            >
              <div
                className={`w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 mb-3 transition-all duration-300 transform group-hover:scale-105 ${
                  selectedCategory === cat.value ? 'border-luxury-gold scale-95 shadow-md' : 'border-luxury-gold/20'
                }`}
              >
                <img src={cat.img} alt={cat.name} className="w-full h-full object-cover" />
              </div>
              <span
                className={`text-[11px] font-semibold uppercase tracking-wider transition-colors duration-300 ${
                  selectedCategory === cat.value ? 'text-luxury-gold font-bold' : 'text-luxury-dark group-hover:text-luxury-brown'
                }`}
              >
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Main Listing Section */}
      <section id="curated-atelier" className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-4 border-b border-luxury-gold/10">
          <div>
            <h2 className="text-xl font-bold uppercase tracking-widest text-luxury-dark">
              {selectedCategory === 'All' ? 'All Atelier Pieces' : `${selectedCategory} Collection`}
            </h2>
            <p className="text-xs text-luxury-muted mt-1">
              Showing {products.length} elegant items
            </p>
          </div>

          {/* Filter Controls */}
          <div className="flex items-center space-x-4 mt-4 md:mt-0 font-inter">
            <button
              onClick={() => setShowFiltersPanel(!showFiltersPanel)}
              className={`flex items-center space-x-1.5 border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors duration-300 ${
                showFiltersPanel ? 'bg-luxury-dark text-luxury-cream border-luxury-dark' : 'bg-transparent text-luxury-dark border-luxury-gold/30 hover:border-luxury-dark'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border border-luxury-gold/30 hover:border-luxury-dark px-3 py-2 text-xs text-luxury-dark font-semibold focus:outline-none uppercase tracking-wider"
            >
              <option value="newest">New Arrivals</option>
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Collapsible Filters Panel */}
        {showFiltersPanel && (
          <div className="bg-luxury-beige/30 border border-luxury-gold/15 p-6 mb-8 grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in font-inter">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-luxury-muted mb-2">
                Min Price (₹)
              </label>
              <input
                type="number"
                placeholder="e.g. 1000"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full bg-luxury-cream border border-luxury-gold/20 text-xs px-3 py-2 text-luxury-dark focus:outline-none focus:border-luxury-gold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-luxury-muted mb-2">
                Max Price (₹)
              </label>
              <input
                type="number"
                placeholder="e.g. 15000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full bg-luxury-cream border border-luxury-gold/20 text-xs px-3 py-2 text-luxury-dark focus:outline-none focus:border-luxury-gold"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={() => {
                  setMinPrice('');
                  setMaxPrice('');
                  setSortBy('newest');
                }}
                className="w-full text-center bg-transparent border border-red-200 text-red-700 hover:bg-red-50 text-xs uppercase font-bold tracking-wider py-2 transition-colors duration-300"
              >
                Reset Filters
              </button>
            </div>
          </div>
        )}

        {/* Products Grid */}
        {loading ? (
          <div className="py-24 text-center">
            <div className="w-10 h-10 border-2 border-t-luxury-gold border-luxury-beige rounded-full animate-spin mx-auto"></div>
            <p className="text-xs text-luxury-brown font-semibold tracking-widest uppercase mt-4">Unveiling collection...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="py-20 text-center border border-dashed border-luxury-gold/20 bg-luxury-beige/10">
            <p className="font-playfair text-lg text-luxury-dark italic">No products found matching your selections.</p>
            <p className="text-xs text-luxury-muted mt-2">Try clearing your filters or search keywords.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onViewDetails={setSelectedProduct}
                onBuyNow={handleBuyNow}
              />
            ))}
          </div>
        )}
      </section>

      {/* Spring Showcase Section */}
      <section className="py-14 bg-luxury-beige/50 border-t border-b border-luxury-gold/10 my-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <span className="text-[10px] tracking-[0.4em] font-semibold text-luxury-brown uppercase block">
              Spring / Summer Exhibition
            </span>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-luxury-dark leading-tight">
              Get Ready For A Spring <br />
              <span className="font-playfair italic font-medium text-luxury-brown">Refresh Your Spaces</span>
            </h2>
            <p className="text-xs sm:text-sm text-luxury-charcoal/80 leading-relaxed">
              Bring light, warmth, and fresh organic textures back into your home. Experience our hand-woven linen cushion covers, terracotta sculptural vases, and minimal white oak wood coffee tables designed to rejuvenate your environment.
            </p>
            <div className="border-l-2 border-luxury-gold pl-4 italic text-xs text-luxury-muted">
              "Simple updates such as cushions or statement lighting can alter the atmosphere of a room entirely."
            </div>
            <button
              onClick={() => onCategorySelect('Lighting')}
              className="luxury-btn-primary py-3 px-8 flex items-center space-x-2"
            >
              <span>Explore Lighting</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&auto=format&fit=crop&q=80"
              alt="Luxury Living Room Design"
              className="w-full h-full object-cover border border-luxury-gold/15 aspect-square"
            />
            <img
              src="https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=400&auto=format&fit=crop&q=80"
              alt="Neutral Loop Area Rug"
              className="w-full h-full object-cover border border-luxury-gold/15 aspect-square translate-y-6"
            />
          </div>
        </div>
      </section>

      {/* Brand Value Statements */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="p-6 border border-luxury-gold/10 bg-luxury-beige/10 hover:border-luxury-gold/35 transition-colors duration-300">
          <Truck className="w-8 h-8 text-luxury-brown mx-auto mb-3" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-luxury-dark mb-2">Free Secure Logistics</h4>
          <p className="text-xs text-luxury-muted leading-relaxed">Complimentary insured packaging and transit across all cities in India.</p>
        </div>
        <div className="p-6 border border-luxury-gold/10 bg-luxury-beige/10 hover:border-luxury-gold/35 transition-colors duration-300">
          <ShieldCheck className="w-8 h-8 text-luxury-brown mx-auto mb-3" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-luxury-dark mb-2">Artisanal Authenticity</h4>
          <p className="text-xs text-luxury-muted leading-relaxed">100% verified authentic materials including marble, brass, linen, and solid wood.</p>
        </div>
        <div className="p-6 border border-luxury-gold/10 bg-luxury-beige/10 hover:border-luxury-gold/35 transition-colors duration-300">
          <RotateCcw className="w-8 h-8 text-luxury-brown mx-auto mb-3" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-luxury-dark mb-2">Bespoke Consultations</h4>
          <p className="text-xs text-luxury-muted leading-relaxed">Consult with our store design architects to map perfect sizes and customized shapes.</p>
        </div>
      </section>

      {/* Customer Contact Form */}
      <section className="py-14 bg-luxury-beige/20 border-t border-luxury-gold/10 max-w-3xl mx-auto px-6 mt-12">
        <div className="text-center mb-8">
          <span className="text-[10px] tracking-[0.3em] font-semibold text-luxury-brown uppercase">
            Atelier Enquiries
          </span>
          <h3 className="font-playfair text-2xl font-bold text-luxury-dark mt-1">
            Connect With The Atelier Owner
          </h3>
          <div className="w-8 h-0.5 bg-luxury-gold mx-auto mt-2"></div>
        </div>

        {contactSuccess ? (
          <div className="bg-green-50 border border-green-200 text-green-800 p-4 flex items-center space-x-2 text-xs font-semibold animate-fade-in">
            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
            <span>Thank you. Your message has been transmitted successfully to the Atelier. We will reply to your registered email shortly.</span>
          </div>
        ) : (
          <form onSubmit={handleContactSubmit} className="space-y-4 font-inter">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-luxury-muted mb-1.5">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Aditi Rao"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full bg-luxury-cream border border-luxury-gold/20 text-xs px-3 py-2.5 text-luxury-dark focus:outline-none focus:border-luxury-gold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-luxury-muted mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. aditi@gmail.com"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full bg-luxury-cream border border-luxury-gold/20 text-xs px-3 py-2.5 text-luxury-dark focus:outline-none focus:border-luxury-gold"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-luxury-muted mb-1.5">
                Detailed Message
              </label>
              <textarea
                required
                rows={4}
                placeholder="Inquire about custom sizing, materials, or order requirements..."
                value={contactMsg}
                onChange={(e) => setContactMsg(e.target.value)}
                className="w-full bg-luxury-cream border border-luxury-gold/20 text-xs p-3 text-luxury-dark focus:outline-none focus:border-luxury-gold"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={contactLoading}
              className="w-full luxury-btn-primary py-3 flex items-center justify-center space-x-2 disabled:bg-gray-400"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{contactLoading ? 'Transmitting...' : 'Submit Message'}</span>
            </button>
          </form>
        )}
      </section>

      {/* Details Popup Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onBuyNow={handleBuyNow}
        />
      )}

    </div>
  );
};

export default Home;
