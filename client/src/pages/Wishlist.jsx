import React, { useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { Heart, Trash2, ShoppingBag } from 'lucide-react';

const Wishlist = () => {
  const { wishlistItems, toggleWishlist, addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    addToCart(product, 1);
  };

  const handleBuyNow = (product) => {
    addToCart(product, 1);
    navigate('/checkout');
  };

  return (
    <div className="min-h-[85vh] bg-luxury-cream py-16 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="border-b border-luxury-gold/15 pb-5 mb-10">
          <h1 className="font-playfair text-3xl font-bold text-luxury-dark uppercase tracking-widest">
            My Wishlist
          </h1>
          <p className="text-xs text-luxury-muted mt-1">
            Browse and manage your favored luxury decorative products
          </p>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="text-center py-20 bg-luxury-beige/15 border border-dashed border-luxury-gold/20 p-8">
            <Heart className="w-12 h-12 text-luxury-gold mx-auto mb-4" />
            <h2 className="font-playfair text-xl font-bold text-luxury-dark mb-2">Wishlist is Empty</h2>
            <p className="text-xs text-luxury-muted max-w-sm mx-auto mb-6">
              You haven't marked any decor pieces as favorites. Explore our items to populate your wishlist.
            </p>
            <Link to="/" className="luxury-btn-primary py-3 px-8">
              Explore Collections
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlistItems.map((product) => (
              <div
                key={product._id}
                className="group bg-luxury-cream border border-luxury-gold/10 hover:border-luxury-gold/30 hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Image */}
                <div className="relative aspect-[4/5] bg-luxury-beige overflow-hidden">
                  <img
                    src={product.imageURL}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-luxury-cream/80 hover:bg-luxury-cream text-red-500 shadow-sm transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Details */}
                <div className="p-4 flex flex-col flex-grow justify-between">
                  <div>
                    <p className="text-[9px] tracking-widest text-luxury-brown uppercase font-semibold mb-1">
                      {product.category}
                    </p>
                    <h4 className="font-playfair text-sm font-bold text-luxury-dark line-clamp-1">
                      {product.name}
                    </h4>
                    <p className="text-xs text-luxury-muted leading-relaxed line-clamp-1 mt-1">
                      {product.description}
                    </p>
                    <p className="text-xs font-bold text-luxury-dark mt-2.5 mb-4">
                      ₹{product.price.toLocaleString('en-IN')}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-auto">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="text-center bg-transparent border border-luxury-gold/30 hover:border-luxury-dark text-[9px] uppercase font-bold tracking-wider py-2 transition-colors duration-300 text-luxury-dark flex items-center justify-center space-x-1"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Bag</span>
                    </button>
                    <button
                      onClick={() => handleBuyNow(product)}
                      className="text-center bg-luxury-dark hover:bg-luxury-brown text-luxury-cream text-[9px] uppercase font-bold tracking-wider py-2 transition-colors duration-300 border border-luxury-dark hover:border-luxury-brown"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Wishlist;
