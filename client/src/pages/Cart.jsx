import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useContext(CartContext);
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate('/checkout');
  };

  return (
    <div className="min-h-[85vh] bg-luxury-cream py-16 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="border-b border-luxury-gold/15 pb-5 mb-10 flex items-baseline justify-between">
          <h1 className="font-playfair text-3xl font-bold text-luxury-dark uppercase tracking-widest">
            Shopping Cart
          </h1>
          <span className="text-xs text-luxury-muted">
            ({cartItems.length} unique items in bag)
          </span>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-20 bg-luxury-beige/15 border border-dashed border-luxury-gold/20 p-8">
            <ShoppingBag className="w-12 h-12 text-luxury-gold mx-auto mb-4" />
            <h2 className="font-playfair text-xl font-bold text-luxury-dark mb-2">Your Cart is Empty</h2>
            <p className="text-xs text-luxury-muted max-w-sm mx-auto mb-6">
              You haven't added any luxury home decor pieces to your shopping bag yet. Discover our collections to decorate your home.
            </p>
            <Link to="/" className="luxury-btn-primary py-3 px-8">
              Continue Browsing
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.product._id}
                  className="flex flex-col sm:flex-row items-center justify-between p-4 bg-luxury-cream border border-luxury-gold/10 hover:border-luxury-gold/25 transition-colors duration-300 gap-4"
                >
                  {/* Left: Product Image & Info */}
                  <div className="flex items-center space-x-4 w-full sm:w-auto">
                    <div className="w-20 h-24 bg-luxury-beige flex-shrink-0 overflow-hidden border border-luxury-gold/5">
                      <img src={item.product.imageURL} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-[10px] tracking-widest text-luxury-brown uppercase font-semibold">
                        {item.product.category}
                      </p>
                      <h4 className="font-playfair text-sm font-bold text-luxury-dark leading-snug line-clamp-1">
                        {item.product.name}
                      </h4>
                      <p className="text-xs text-luxury-muted mt-1">
                        Material: {item.product.material.split(',')[0]}
                      </p>
                      <p className="text-xs font-bold text-luxury-dark mt-2">
                        ₹{item.product.price.toLocaleString('en-IN')} each
                      </p>
                    </div>
                  </div>

                  {/* Middle: Quantity Selectors */}
                  <div className="flex items-center space-x-4 justify-between w-full sm:w-auto sm:justify-start">
                    <div className="flex items-center border border-luxury-gold/20 bg-luxury-cream">
                      <button
                        onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                        className="px-2.5 py-1 text-luxury-dark hover:bg-luxury-beige transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 py-1 text-xs font-bold text-luxury-dark select-none">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                        className="px-2.5 py-1 text-luxury-dark hover:bg-luxury-beige transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={() => removeFromCart(item.product._id)}
                      className="p-2 text-red-500 hover:text-red-700 transition-colors"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Right: Subtotal */}
                  <div className="text-right w-full sm:w-auto">
                    <p className="text-[10px] uppercase font-bold text-luxury-muted tracking-wider">Subtotal</p>
                    <p className="text-sm font-bold text-luxury-dark">
                      ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                    </p>
                  </div>

                </div>
              ))}
            </div>

            {/* Billing Summary Column */}
            <div className="bg-luxury-beige/35 border border-luxury-gold/15 p-6 h-fit space-y-6">
              <h3 className="font-playfair text-lg font-bold text-luxury-dark uppercase tracking-wider">
                Order Summary
              </h3>
              <div className="w-8 h-0.5 bg-luxury-gold"></div>

              <div className="space-y-3 text-xs text-luxury-charcoal">
                <div className="flex justify-between">
                  <span>Cart Subtotal</span>
                  <span className="font-bold">₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between pb-3 border-b border-luxury-gold/10">
                  <span>Estimated Shipping</span>
                  <span className="text-green-700 font-bold uppercase tracking-wider">FREE</span>
                </div>
                <div className="flex justify-between items-baseline pt-3">
                  <span className="text-sm font-bold uppercase tracking-wider text-luxury-dark">Order Total</span>
                  <span className="text-lg font-bold text-luxury-brown">₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full luxury-btn-primary py-3 flex items-center justify-center space-x-2"
              >
                <span>Proceed To Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[10px] text-luxury-muted leading-relaxed text-center">
                Secure checkout. GST and all handling packaging charges included. Custom designs require up to 14 days shipping time.
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default Cart;
