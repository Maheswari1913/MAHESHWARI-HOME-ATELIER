import React, { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { Search, ShoppingBag, Heart, User, Menu, X, LogOut, Settings } from 'lucide-react';

const Navbar = ({ onSearchChange, searchVal, selectedCategory, onCategorySelect }) => {
  const { user, logout, isAdmin } = useContext(AuthContext);
  const { cartCount, wishlistItems } = useContext(CartContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchChange = (e) => {
    if (onSearchChange) {
      onSearchChange(e.target.value);
    }
  };

  const handleNavClick = (category) => {
    if (onCategorySelect) {
      onCategorySelect(category);
    }
    // If not on Home page, navigate to Home
    if (location.pathname !== '/') {
      navigate('/', { state: { category } });
    }
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/');
  };

  const navCategories = [
    { name: 'Home', value: 'All' },
    { name: 'Shop', value: 'All' },
    { name: 'Living', value: 'Furniture' },
    { name: 'Dining', value: 'Furniture' },
    { name: 'Lighting', value: 'Lighting' },
    { name: 'Textiles', value: 'Cushions' } // map to Cushions/Rugs
  ];

  return (
    <nav className="sticky top-0 z-50 glassmorphism shadow-sm border-b border-luxury-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" onClick={() => handleNavClick('All')} className="flex flex-col items-center">
              <span className="font-playfair text-2xl font-bold tracking-widest text-luxury-dark uppercase">
                Maheswari
              </span>
              <span className="text-[9px] tracking-[0.3em] font-medium text-luxury-brown uppercase -mt-1">
                Home Atelier
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Category Links */}
          <div className="hidden lg:flex space-x-6">
            {navCategories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => handleNavClick(cat.value)}
                className={`font-inter text-xs font-semibold uppercase tracking-wider transition-all duration-300 py-2 border-b-2 ${
                  (selectedCategory === cat.value && cat.name !== 'Home') || 
                  (location.pathname === '/' && cat.name === 'Home' && selectedCategory === 'All')
                    ? 'border-luxury-gold text-luxury-gold' 
                    : 'border-transparent text-luxury-dark hover:text-luxury-brown'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search bar inside navbar */}
          <div className="hidden md:flex items-center flex-1 max-w-xs mx-4 relative">
            <input
              type="text"
              placeholder="Search elegance..."
              value={searchVal || ''}
              onChange={handleSearchChange}
              className="w-full bg-luxury-cream/80 border border-luxury-gold/20 rounded-full py-1.5 pl-4 pr-10 text-xs text-luxury-dark focus:outline-none focus:border-luxury-gold transition-colors duration-300 placeholder-luxury-muted"
            />
            <Search className="absolute right-3 top-2 w-4 h-4 text-luxury-brown/70" />
          </div>

          {/* User & Cart Utilities */}
          <div className="flex items-center space-x-4">
            
            {/* Wishlist Link */}
            <Link to="/wishlist" className="relative p-2 text-luxury-dark hover:text-luxury-gold transition-colors duration-300">
              <Heart className="w-5 h-5" />
              {wishlistItems.length > 0 && (
                <span className="absolute top-1 right-1 bg-luxury-gold text-luxury-dark text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center border border-luxury-cream">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Cart Link */}
            <Link to="/cart" className="relative p-2 text-luxury-dark hover:text-luxury-gold transition-colors duration-300">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-luxury-dark text-luxury-cream text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Auth Menus */}
            <div className="relative">
              {user ? (
                <>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center space-x-1 p-2 text-luxury-dark hover:text-luxury-gold transition-colors duration-300 focus:outline-none"
                  >
                    <User className="w-5 h-5" />
                    <span className="hidden md:inline text-xs font-semibold tracking-wider uppercase max-w-[80px] truncate">
                      {user.fullName.split(' ')[0]}
                    </span>
                  </button>

                  {/* Dropdown Menu */}
                  {dropdownOpen && (
                    <div className="absolute right-0 mt-3 w-52 bg-luxury-cream border border-luxury-gold/15 rounded shadow-lg py-2 z-50 animate-fade-in font-inter">
                      <div className="px-4 py-2 border-b border-luxury-gold/10">
                        <p className="text-[10px] uppercase font-bold text-luxury-muted">Role: {user.role}</p>
                        <p className="text-xs font-semibold text-luxury-dark truncate">{user.fullName}</p>
                      </div>

                      <Link
                        to="/profile"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2.5 text-xs text-luxury-dark hover:bg-luxury-beige hover:text-luxury-gold transition-colors"
                      >
                        Profile Details
                      </Link>

                      <Link
                        to="/my-orders"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2.5 text-xs text-luxury-dark hover:bg-luxury-beige hover:text-luxury-gold transition-colors"
                      >
                        Order History
                      </Link>

                      <Link
                        to="/tickets"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2.5 text-xs text-luxury-dark hover:bg-luxury-beige hover:text-luxury-gold transition-colors"
                      >
                        Support Tickets
                      </Link>

                      {isAdmin && (
                        <Link
                          to="/admin"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center space-x-1.5 px-4 py-2.5 text-xs text-luxury-gold font-bold hover:bg-luxury-beige transition-colors border-t border-luxury-gold/10"
                        >
                          <Settings className="w-3.5 h-3.5" />
                          <span>ADMIN PANEL</span>
                        </Link>
                      )}

                      <button
                        onClick={handleLogout}
                        className="w-full text-left flex items-center space-x-1.5 px-4 py-2.5 text-xs text-red-700 hover:bg-red-50 transition-colors border-t border-luxury-gold/10"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>LOG OUT</span>
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="hidden sm:flex items-center space-x-2">
                  <Link to="/login" className="luxury-btn-secondary py-1.5 px-4 text-[10px]">
                    Login
                  </Link>
                  <Link to="/register" className="luxury-btn-primary py-1.5 px-4 text-[10px]">
                    Register
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-luxury-dark hover:text-luxury-gold focus:outline-none"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden glassmorphism border-t border-luxury-gold/10 px-4 pt-2 pb-6 space-y-3 shadow-inner">
          <div className="relative mb-4">
            <input
              type="text"
              placeholder="Search..."
              value={searchVal || ''}
              onChange={handleSearchChange}
              className="w-full bg-luxury-cream/90 border border-luxury-gold/20 rounded-full py-1.5 pl-4 pr-10 text-xs text-luxury-dark focus:outline-none"
            />
            <Search className="absolute right-3 top-2 w-4 h-4 text-luxury-brown/70" />
          </div>

          <div className="flex flex-col space-y-2.5">
            {navCategories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => handleNavClick(cat.value)}
                className={`text-left font-inter text-xs font-semibold uppercase tracking-wider py-1.5 border-l-2 pl-3 ${
                  selectedCategory === cat.value
                    ? 'border-luxury-gold text-luxury-gold' 
                    : 'border-transparent text-luxury-dark hover:text-luxury-brown'
                }`}
              >
                {cat.name}
              </button>
            ))}

            {!user && (
              <div className="flex flex-col space-y-2 pt-4 border-t border-luxury-gold/10">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center luxury-btn-secondary py-2"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center luxury-btn-primary py-2"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
