import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import axios from '../api/axios';
import { ArrowLeft, CheckCircle2, ShoppingBag, Truck, AlertCircle } from 'lucide-react';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  // Address fields
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  
  // App States
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [createdOrderDetails, setCreatedOrderDetails] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!address || !city || !state || !zipCode) {
      setErrorMsg('All shipping address fields are required');
      return;
    }

    if (cartItems.length === 0) {
      setErrorMsg('No items in your cart to checkout');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const orderData = {
        items: cartItems.map((item) => ({
          product: item.product._id,
          quantity: item.quantity
        })),
        shippingAddress: {
          address,
          city,
          state,
          zipCode,
          country: 'India'
        },
        totalAmount: cartTotal
      };

      const response = await axios.post('/orders', orderData);
      
      if (response.data.success) {
        setCreatedOrderDetails(response.data.data);
        setOrderSuccess(true);
        clearCart();
      }
    } catch (error) {
      console.error('Error submitting order:', error);
      setErrorMsg(error.response?.data?.message || 'Failed to submit order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // If order placed successfully, show luxury order confirmation receipt
  if (orderSuccess) {
    return (
      <div className="min-h-[85vh] bg-luxury-cream flex items-center justify-center py-20 px-4 font-inter">
        <div className="max-w-xl w-full bg-luxury-cream border border-luxury-gold/15 p-8 shadow-2xl text-center space-y-6 animate-slide-up">
          <CheckCircle2 className="w-14 h-14 text-luxury-gold mx-auto animate-bounce" />
          
          <h2 className="font-playfair text-3xl font-bold text-luxury-dark uppercase tracking-widest">
            Order Placed Successfully
          </h2>
          <p className="text-xs text-luxury-muted max-w-md mx-auto">
            Your transaction has been securely processed. Our store design team will begin preparing your premium home decor items for transit.
          </p>

          <div className="bg-luxury-beige/40 p-5 text-xs text-luxury-dark space-y-2 border border-luxury-gold/5 text-left font-mono">
            <div><span className="font-bold text-luxury-muted uppercase font-sans">Order Ref ID:</span> {createdOrderDetails?._id}</div>
            <div><span className="font-bold text-luxury-muted uppercase font-sans">Total Amount paid:</span> ₹{createdOrderDetails?.totalAmount.toLocaleString('en-IN')}</div>
            <div><span className="font-bold text-luxury-muted uppercase font-sans">Shipping Address:</span> {createdOrderDetails?.shippingAddress.address}, {createdOrderDetails?.shippingAddress.city}, {createdOrderDetails?.shippingAddress.state} - {createdOrderDetails?.shippingAddress.zipCode}</div>
          </div>

          <div className="flex justify-center space-x-4 pt-4">
            <Link to="/my-orders" className="luxury-btn-secondary py-3 px-6">
              View Order History
            </Link>
            <Link to="/" className="luxury-btn-primary py-3 px-6">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[85vh] bg-luxury-cream py-16 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link to="/cart" className="flex items-center space-x-1 text-xs text-luxury-brown hover:text-luxury-gold transition-colors duration-300 mb-8 font-semibold uppercase tracking-wider">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back To Cart</span>
        </Link>

        <h1 className="font-playfair text-3xl font-bold text-luxury-dark uppercase tracking-widest mb-10 pb-4 border-b border-luxury-gold/15">
          Checkout Atelier
        </h1>

        {errorMsg && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 p-4 flex items-center space-x-2 text-xs font-semibold">
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-500" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Shipping Form */}
          <div className="lg:col-span-2">
            <div className="bg-luxury-cream border border-luxury-gold/15 p-8 shadow-sm">
              <h2 className="text-xs font-bold uppercase tracking-widest text-luxury-brown mb-6 pb-2 border-b border-luxury-gold/5 flex items-center space-x-2">
                <Truck className="w-4.5 h-4.5" />
                <span>Shipping Destination</span>
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-luxury-muted mb-1.5">
                    Street Address / House Suite
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Flat 405, Gold Crest Apartments"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-luxury-cream border border-luxury-gold/20 text-xs px-3 py-2.5 text-luxury-dark focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-luxury-muted mb-1.5">
                      City
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Bangalore"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-luxury-cream border border-luxury-gold/20 text-xs px-3 py-2.5 text-luxury-dark focus:outline-none focus:border-luxury-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-luxury-muted mb-1.5">
                      State / Region
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Karnataka"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full bg-luxury-cream border border-luxury-gold/20 text-xs px-3 py-2.5 text-luxury-dark focus:outline-none focus:border-luxury-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-luxury-muted mb-1.5">
                      ZIP / Postal Code
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 560001"
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      className="w-full bg-luxury-cream border border-luxury-gold/20 text-xs px-3 py-2.5 text-luxury-dark focus:outline-none focus:border-luxury-gold"
                    />
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    type="submit"
                    disabled={loading || cartItems.length === 0}
                    className="w-full luxury-btn-primary py-3 flex items-center justify-center space-x-2 disabled:bg-gray-400"
                  >
                    <span>{loading ? 'Processing Order...' : 'Confirm Order & Pay'}</span>
                  </button>
                </div>
              </form>

            </div>
          </div>

          {/* Cart items list / side summary */}
          <div className="bg-luxury-beige/35 border border-luxury-gold/15 p-6 h-fit space-y-6">
            <h3 className="font-playfair text-lg font-bold text-luxury-dark uppercase tracking-wider flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-luxury-gold" />
              <span>Bag Items</span>
            </h3>
            <div className="w-8 h-0.5 bg-luxury-gold"></div>

            <div className="space-y-4 max-h-[250px] overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div key={item.product._id} className="flex justify-between items-center text-xs">
                  <div className="flex items-center space-x-2">
                    <img src={item.product.imageURL} alt={item.product.name} className="w-8 h-10 object-cover border border-luxury-gold/10" />
                    <div>
                      <span className="font-semibold text-luxury-dark block line-clamp-1">{item.product.name}</span>
                      <span className="text-luxury-muted text-[10px]">Qty: {item.quantity}</span>
                    </div>
                  </div>
                  <span className="font-bold text-luxury-dark">₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-luxury-gold/10 pt-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <span>Shipping cost</span>
                <span className="text-green-700 font-bold uppercase tracking-wider">FREE</span>
              </div>
              <div className="flex justify-between items-baseline font-semibold pt-2">
                <span className="text-sm uppercase text-luxury-dark font-bold">Total payable</span>
                <span className="text-lg font-bold text-luxury-brown">₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Checkout;
