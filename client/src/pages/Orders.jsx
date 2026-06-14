import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import { Package, Calendar, MapPin, Truck, ShieldAlert, Ban, Eye } from 'lucide-react';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/orders/myorders');
      if (response.data.success) {
        setOrders(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
      setErrorMsg('Failed to fetch order history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this pending order? This will release the allocated product stock.')) {
      return;
    }

    try {
      const response = await axios.put(`/orders/${orderId}/cancel`);
      if (response.data.success) {
        alert('Order cancelled successfully.');
        fetchOrders();
      }
    } catch (error) {
      console.error('Cancel order error:', error);
      alert(error.response?.data?.message || 'Failed to cancel order.');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'Shipped': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Delivered': return 'bg-green-50 text-green-700 border-green-200';
      case 'Cancelled': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="min-h-[85vh] bg-luxury-cream py-16 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="border-b border-luxury-gold/15 pb-5 mb-10">
          <h1 className="font-playfair text-3xl font-bold text-luxury-dark uppercase tracking-widest">
            Order History
          </h1>
          <p className="text-xs text-luxury-muted mt-1">
            Review status and manage past purchases from the Atelier
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 p-4 text-xs font-semibold">
            {errorMsg}
          </div>
        )}

        {loading ? (
          <div className="py-24 text-center">
            <div className="w-10 h-10 border-2 border-t-luxury-gold border-luxury-beige rounded-full animate-spin mx-auto"></div>
            <p className="text-xs text-luxury-brown font-semibold tracking-widest uppercase mt-4">Retrieving order ledgers...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20 bg-luxury-beige/15 border border-dashed border-luxury-gold/20 p-8">
            <Package className="w-12 h-12 text-luxury-gold mx-auto mb-4" />
            <h2 className="font-playfair text-xl font-bold text-luxury-dark mb-2">No Orders Found</h2>
            <p className="text-xs text-luxury-muted max-w-sm mx-auto mb-6">
              You haven't placed any orders yet. Add items to your cart and complete checkout to begin.
            </p>
            <Link to="/" className="luxury-btn-primary py-3 px-8">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-luxury-cream border border-luxury-gold/15 shadow-sm p-6 space-y-4 hover:border-luxury-gold/30 transition-colors"
              >
                {/* Top: Header Info */}
                <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-luxury-gold/10 pb-4 gap-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                    <div>
                      <span className="text-[10px] text-luxury-muted uppercase font-bold block">Order Placed</span>
                      <span className="font-semibold text-luxury-dark flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5 text-luxury-brown" />
                        <span>{new Date(order.createdAt).toLocaleDateString('en-IN')}</span>
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-luxury-muted uppercase font-bold block">Total Paid</span>
                      <span className="font-bold text-luxury-brown">₹{order.totalAmount.toLocaleString('en-IN')}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-luxury-muted uppercase font-bold block">Reference ID</span>
                      <span className="font-mono text-luxury-dark select-all truncate max-w-[120px] block">{order._id}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-luxury-muted uppercase font-bold block">Shipping To</span>
                      <span className="font-semibold text-luxury-dark flex items-center space-x-1">
                        <MapPin className="w-3.5 h-3.5 text-luxury-brown" />
                        <span className="truncate max-w-[100px]">{order.shippingAddress.city}</span>
                      </span>
                    </div>
                  </div>

                  {/* Status and Action */}
                  <div className="flex items-center space-x-3 self-start md:self-auto">
                    <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider border rounded-full ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>

                    {order.status === 'Pending' && (
                      <button
                        onClick={() => handleCancelOrder(order._id)}
                        className="flex items-center space-x-1 border border-red-200 hover:border-red-700 text-red-700 hover:bg-red-50 text-[10px] font-bold uppercase tracking-wider px-3 py-1 transition-all duration-300 rounded"
                      >
                        <Ban className="w-3 h-3" />
                        <span>Cancel Order</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Body: Items Details */}
                <div className="space-y-4">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs border-b border-luxury-gold/5 pb-3 last:border-b-0 last:pb-0">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-12 bg-luxury-beige overflow-hidden border border-luxury-gold/5">
                          {item.product ? (
                            <img src={item.product.imageURL} alt={item.product.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full bg-luxury-charcoal/10 flex items-center justify-center text-[8px] text-center text-luxury-muted">Deleted Product</div>
                          )}
                        </div>
                        <div>
                          <span className="font-bold text-luxury-dark block">
                            {item.product ? item.product.name : 'Premium Archival Piece'}
                          </span>
                          <span className="text-luxury-muted text-[10px]">
                            Quantity: {item.quantity} × ₹{item.price.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                      <span className="font-bold text-luxury-dark">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Footer Address */}
                <div className="bg-luxury-beige/25 p-3.5 text-xs text-luxury-charcoal border border-luxury-gold/5 mt-4">
                  <span className="font-bold text-luxury-muted uppercase block text-[9px] tracking-wider mb-1">Logistics Destination</span>
                  <span>{order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.zipCode}</span>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Orders;
