import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Star, Heart, ShoppingBag, Eye, CreditCard } from 'lucide-react';

const ProductCard = ({ product, onViewDetails, onBuyNow }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useContext(CartContext);
  
  const inWishlist = isInWishlist(product._id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, 1);
    alert(`Added "${product.name}" to shopping cart!`);
  };

  const handleToggleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div className="group bg-luxury-cream border border-luxury-gold/10 hover:border-luxury-gold/30 hover:shadow-lg transition-all duration-500 flex flex-col justify-between overflow-hidden">
      
      {/* Product Image and Overlay */}
      <div className="relative img-hover-zoom aspect-[4/5] bg-luxury-beige flex items-center justify-center">
        <img
          src={product.imageURL}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />

        {/* Discount Badge */}
        {product.discount > 0 && (
          <span className="absolute top-3 left-3 bg-luxury-brown text-luxury-cream text-[10px] font-bold px-2 py-0.5 tracking-wider uppercase">
            {product.discount}% OFF
          </span>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          className="absolute top-3 right-3 p-2 rounded-full bg-luxury-cream/80 hover:bg-luxury-cream text-luxury-dark hover:text-red-500 shadow-sm transition-all duration-300 active:scale-90"
        >
          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-red-500 text-red-500' : 'text-luxury-dark'}`} />
        </button>

        {/* Overlay hover buttons */}
        <div className="absolute inset-0 bg-luxury-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
          <button
            onClick={() => onViewDetails(product)}
            className="p-3 bg-luxury-cream text-luxury-dark hover:bg-luxury-gold hover:text-luxury-dark shadow rounded-full transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 active:scale-95"
            title="View Details"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={handleAddToCart}
            className="p-3 bg-luxury-cream text-luxury-dark hover:bg-luxury-gold hover:text-luxury-dark shadow rounded-full transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 delay-[50ms] active:scale-95"
            title="Add to Cart"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Info details */}
      <div className="p-4 flex flex-col flex-grow justify-between">
        <div>
          {/* Category */}
          <p className="text-[10px] tracking-widest text-luxury-brown uppercase font-semibold mb-1">
            {product.category}
          </p>
          
          {/* Product Name */}
          <h4 className="font-playfair text-sm font-semibold text-luxury-dark group-hover:text-luxury-brown transition-colors duration-300 line-clamp-1">
            {product.name}
          </h4>

          {/* Star Rating */}
          <div className="flex items-center space-x-1 mt-1.5 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(product.rating || 4)
                    ? 'text-luxury-gold fill-luxury-gold'
                    : 'text-gray-300'
                }`}
              />
            ))}
            <span className="text-[10px] font-medium text-luxury-muted pl-1">
              ({product.reviewCount || 0})
            </span>
          </div>

          {/* Description */}
          <p className="text-xs text-luxury-muted leading-relaxed line-clamp-2 mb-3">
            {product.description}
          </p>
        </div>

        <div>
          {/* Price Tag */}
          <div className="flex items-baseline space-x-2 mb-4">
            <span className="text-sm font-bold text-luxury-dark">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-luxury-muted line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {/* CTA Buttons */}
          <div className="space-y-2 mt-auto">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onViewDetails(product)}
                className="text-center bg-transparent border border-luxury-gold/30 hover:border-luxury-dark text-[9px] uppercase font-bold tracking-wider py-2 transition-colors duration-300 text-luxury-dark"
              >
                Details
              </button>
              <button
                onClick={handleAddToCart}
                className="text-center bg-transparent border border-luxury-gold/30 hover:border-luxury-dark text-[9px] uppercase font-bold tracking-wider py-2 transition-colors duration-300 text-luxury-dark flex items-center justify-center space-x-1"
              >
                <ShoppingBag className="w-3 h-3 text-luxury-brown" />
                <span>Add to Cart</span>
              </button>
            </div>
            <button
              onClick={() => onBuyNow(product)}
              className="w-full text-center bg-luxury-dark hover:bg-luxury-brown text-luxury-cream text-[9px] uppercase font-bold tracking-wider py-2.5 transition-colors duration-300 border border-luxury-dark hover:border-luxury-brown"
            >
              Order Now
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};

export default ProductCard;
