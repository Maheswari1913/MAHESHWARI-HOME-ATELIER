import React, { useState, useContext, useEffect } from 'react';
import { CartContext } from '../context/CartContext';
import { X, Star, Heart, ShoppingBag, CreditCard, ChevronRight } from 'lucide-react';

const ProductModal = ({ product, onClose, onBuyNow }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useContext(CartContext);
  const [activeImage, setActiveImage] = useState(product.imageURL);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    setActiveImage(product.imageURL);
    setQuantity(1);
  }, [product]);

  const handleIncrement = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    alert(`Added ${quantity} × "${product.name}" to shopping cart!`);
    onClose();
  };

  const handleBuyNow = () => {
    onBuyNow(product, quantity);
    onClose();
  };

  const isWish = isInWishlist(product._id);

  // Gallery images support (use main image as fallback)
  const gallery = product.images && product.images.length > 0 ? product.images : [product.imageURL];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-luxury-dark/65 backdrop-blur-sm animate-fade-in">
      <div 
        className="relative w-full max-w-4xl bg-luxury-cream border border-luxury-gold/20 shadow-2xl rounded-sm flex flex-col md:flex-row overflow-hidden max-h-[90vh] md:max-h-none animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 p-2 text-luxury-dark hover:text-luxury-gold transition-colors focus:outline-none"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Image Gallery */}
        <div className="w-full md:w-1/2 p-6 flex flex-col justify-between bg-luxury-beige/40">
          <div className="aspect-[4/5] w-full relative bg-luxury-beige overflow-hidden border border-luxury-gold/5 flex items-center justify-center">
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-500"
            />
          </div>

          {/* Thumbnail list */}
          {gallery.length > 1 && (
            <div className="flex space-x-2 mt-4 overflow-x-auto pb-1">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-16 h-16 border flex-shrink-0 bg-luxury-cream overflow-hidden ${
                    activeImage === img ? 'border-luxury-gold scale-95' : 'border-luxury-gold/15 hover:border-luxury-gold/50'
                  } transition-all duration-300`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Details & Actions */}
        <div className="w-full md:w-1/2 p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-[600px] border-t md:border-t-0 md:border-l border-luxury-gold/10">
          <div>
            
            {/* Category */}
            <p className="text-[10px] tracking-widest text-luxury-brown uppercase font-semibold mb-1">
              {product.category}
            </p>

            {/* Title */}
            <h2 className="font-playfair text-2xl font-bold text-luxury-dark mb-2">
              {product.name}
            </h2>

            {/* Rating & Wishlist */}
            <div className="flex items-center justify-between mb-4 border-b border-luxury-gold/10 pb-4">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating || 4)
                        ? 'text-luxury-gold fill-luxury-gold'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
                <span className="text-xs font-semibold text-luxury-muted pl-1">
                  ({product.reviewCount || 0} customer reviews)
                </span>
              </div>

              <button
                onClick={() => toggleWishlist(product)}
                className="flex items-center space-x-1 text-xs text-luxury-dark hover:text-red-500 transition-colors"
              >
                <Heart className={`w-4.5 h-4.5 ${isWish ? 'fill-red-500 text-red-500' : ''}`} />
                <span>{isWish ? 'Wishlisted' : 'Add to Wishlist'}</span>
              </button>
            </div>

            {/* Price section */}
            <div className="flex items-baseline space-x-3 mb-6">
              <span className="text-xl font-bold text-luxury-dark">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-sm text-luxury-muted line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
              {product.discount > 0 && (
                <span className="text-xs text-luxury-brown font-semibold uppercase tracking-wider">
                  ({product.discount}% Off)
                </span>
              )}
            </div>

            {/* Tabbed Specifications */}
            <div className="border-b border-luxury-gold/10 flex space-x-6 mb-4">
              {['description', 'specifications'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-xs font-bold uppercase tracking-widest pb-2 border-b-2 transition-all duration-300 ${
                    activeTab === tab ? 'border-luxury-gold text-luxury-gold' : 'border-transparent text-luxury-muted hover:text-luxury-dark'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Contents */}
            <div className="mb-6 min-h-[100px]">
              {activeTab === 'description' ? (
                <p className="text-xs text-luxury-charcoal leading-relaxed">
                  {product.description}
                </p>
              ) : (
                <div className="space-y-2 text-xs text-luxury-charcoal">
                  <div className="flex justify-between py-1 border-b border-luxury-gold/5">
                    <span className="font-semibold text-luxury-muted">Material</span>
                    <span>{product.material}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-luxury-gold/5">
                    <span className="font-semibold text-luxury-muted">Dimensions</span>
                    <span>{product.dimensions}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-luxury-gold/5">
                    <span className="font-semibold text-luxury-muted">Availability</span>
                    <span className={product.stock > 0 ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>
                      {product.stock > 5
                        ? `In Stock (${product.stock} units)`
                        : product.stock > 0
                        ? `Only ${product.stock} units left!`
                        : 'Out of Stock'}
                    </span>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Action widgets */}
          {product.stock > 0 ? (
            <div className="space-y-4 pt-4 border-t border-luxury-gold/10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-luxury-muted">
                  Quantity
                </span>
                
                {/* Quantity Incrementor */}
                <div className="flex items-center border border-luxury-gold/20 bg-luxury-cream">
                  <button
                    onClick={handleDecrement}
                    className="px-3 py-1.5 text-luxury-dark hover:bg-luxury-beige transition-colors"
                  >
                    -
                  </button>
                  <span className="px-4 py-1.5 text-xs font-bold text-luxury-dark">
                    {quantity}
                  </span>
                  <button
                    onClick={handleIncrement}
                    className="px-3 py-1.5 text-luxury-dark hover:bg-luxury-beige transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleAddToCart}
                  className="luxury-btn-secondary w-full py-3 flex items-center justify-center space-x-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
                <button
                  onClick={handleBuyNow}
                  className="luxury-btn-primary w-full py-3 flex items-center justify-center space-x-2"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Buy Now</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-red-50 text-red-700 text-center py-3 text-xs font-bold uppercase tracking-widest border border-red-200">
              Out of Stock
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

export default ProductModal;
