import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import { 
  Settings, ShoppingBag, Users, FolderHeart, MessageSquare, Plus, Edit3, Trash2, CheckCircle, Ban, 
  HelpCircle, ShieldCheck, Mail, ClipboardList
} from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('products');
  
  // Data lists
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [messages, setMessages] = useState([]);
  
  // Loading states
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Product CRUD states
  const [productFormOpen, setProductFormOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingProductId, setEditingProductId] = useState('');
  
  // Product Form Fields
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [category, setCategory] = useState('Furniture');
  const [imageURL, setImageURL] = useState('');
  const [material, setMaterial] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [stock, setStock] = useState('10');

  // Fetch functions
  const fetchProducts = async () => {
    try {
      const response = await axios.get('/products');
      if (response.data.success) setProducts(response.data.data);
    } catch (err) { console.error(err); }
  };

  const fetchUsers = async () => {
    try {
      const response = await axios.get('/auth/users');
      if (response.data.success) setUsers(response.data.data);
    } catch (err) { console.error(err); }
  };

  const fetchOrders = async () => {
    try {
      const response = await axios.get('/orders');
      if (response.data.success) setOrders(response.data.data);
    } catch (err) { console.error(err); }
  };

  const fetchTickets = async () => {
    try {
      const response = await axios.get('/tickets');
      if (response.data.success) setTickets(response.data.data);
    } catch (err) { console.error(err); }
  };

  const fetchMessages = async () => {
    try {
      const response = await axios.get('/messages');
      if (response.data.success) setMessages(response.data.data);
    } catch (err) { console.error(err); }
  };

  // Switch Tab Actions
  useEffect(() => {
    setLoading(true);
    setErrorMsg('');
    const loadData = async () => {
      try {
        if (activeTab === 'products') await fetchProducts();
        else if (activeTab === 'users') await fetchUsers();
        else if (activeTab === 'orders') await fetchOrders();
        else if (activeTab === 'tickets') await fetchTickets();
        else if (activeTab === 'messages') await fetchMessages();
      } catch (err) {
        setErrorMsg('Failed to sync database logs');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [activeTab]);

  // Product Form Handlers
  const handleProductSubmit = async (e) => {
    e.preventDefault();
    if (!name || !description || !price || !imageURL) {
      alert('Name, description, price and Image URL are required');
      return;
    }

    const payload = {
      name, description, price, originalPrice: originalPrice || price,
      category, imageURL, material, dimensions, stock: Number(stock)
    };

    try {
      if (isEditing) {
        const response = await axios.put(`/products/${editingProductId}`, payload);
        if (response.data.success) {
          alert('Product updated successfully');
          fetchProducts();
        }
      } else {
        const response = await axios.post('/products', payload);
        if (response.data.success) {
          alert('Product added successfully');
          fetchProducts();
        }
      }
      resetProductForm();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error occurred submitting product');
    }
  };

  const resetProductForm = () => {
    setProductFormOpen(false);
    setIsEditing(false);
    setEditingProductId('');
    setName('');
    setDescription('');
    setPrice('');
    setOriginalPrice('');
    setCategory('Furniture');
    setImageURL('');
    setMaterial('');
    setDimensions('');
    setStock('10');
  };

  const handleEditProductClick = (product) => {
    setIsEditing(true);
    setEditingProductId(product._id);
    setName(product.name);
    setDescription(product.description);
    setPrice(product.price);
    setOriginalPrice(product.originalPrice || product.price);
    setCategory(product.category);
    setImageURL(product.imageURL);
    setMaterial(product.material || '');
    setDimensions(product.dimensions || '');
    setStock(product.stock);
    setProductFormOpen(true);
  };

  const handleDeleteProductClick = async (productId) => {
    if (!window.confirm('Are you sure you want to soft delete this product? It will no longer show in public catalog listings.')) {
      return;
    }

    try {
      const response = await axios.delete(`/products/${productId}`);
      if (response.data.success) {
        alert('Product soft deleted successfully');
        fetchProducts();
      }
    } catch (err) {
      console.error(err);
      alert('Failed to delete product');
    }
  };

  // User Administration Handlers
  const handleToggleUserStatus = async (userId, currentStatus) => {
    const nextStatus = currentStatus === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    if (!window.confirm(`Are you sure you want to change user status to ${nextStatus}?`)) return;

    try {
      const response = await axios.put(`/auth/users/${userId}/status`, { status: nextStatus });
      if (response.data.success) {
        alert(`User is now ${nextStatus}`);
        fetchUsers();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update user status');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    try {
      const response = await axios.delete(`/auth/users/${userId}`);
      if (response.data.success) {
        alert('User account deleted');
        fetchUsers();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete user');
    }
  };

  // Order Administration Handlers
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const response = await axios.put(`/orders/${orderId}/status`, { status: newStatus });
      if (response.data.success) {
        alert(`Order status updated to ${newStatus}`);
        fetchOrders();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update order status');
    }
  };

  // Ticket Resolver Handler
  const handleResolveTicket = async (ticketId) => {
    try {
      const response = await axios.put(`/tickets/${ticketId}/resolve`);
      if (response.data.success) {
        alert('Ticket resolved');
        fetchTickets();
      }
    } catch (err) {
      alert('Failed to resolve support ticket');
    }
  };

  return (
    <div className="min-h-[90vh] bg-luxury-cream py-16 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="border-b border-luxury-gold/15 pb-5 mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-playfair text-3xl font-bold text-luxury-dark uppercase tracking-widest flex items-center space-x-2">
              <Settings className="w-8 h-8 text-luxury-gold animate-spin" style={{ animationDuration: '6s' }} />
              <span>Atelier Dashboard</span>
            </h1>
            <p className="text-xs text-luxury-muted mt-1">
              Store configuration, user privileges, ticket resolutions, and inventory ledgers
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 p-4 text-xs font-semibold">
            {errorMsg}
          </div>
        )}

        {/* Dashboard Tabs & Body Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Nav */}
          <div className="lg:col-span-1 space-y-2.5">
            {[
              { id: 'products', name: 'Products Catalog', icon: ShoppingBag },
              { id: 'users', name: 'User Management', icon: Users },
              { id: 'orders', name: 'Order Logs', icon: ClipboardList },
              { id: 'tickets', name: 'Support Tickets', icon: HelpCircle },
              { id: 'messages', name: 'Client Messages', icon: Mail }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-xs font-bold uppercase tracking-widest border transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-luxury-dark text-luxury-cream border-luxury-dark shadow'
                      : 'bg-transparent text-luxury-dark border-luxury-gold/15 hover:border-luxury-dark hover:bg-luxury-beige/25'
                  }`}
                >
                  <Icon className="w-4 h-4 text-luxury-gold" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>

          {/* Main Panel Content */}
          <div className="lg:col-span-3 bg-luxury-cream border border-luxury-gold/15 p-6 shadow-sm min-h-[500px]">
            
            {loading ? (
              <div className="py-24 text-center">
                <div className="w-10 h-10 border-2 border-t-luxury-gold border-luxury-beige rounded-full animate-spin mx-auto"></div>
                <p className="text-xs text-luxury-brown font-semibold tracking-widest uppercase mt-4">Retrieving Ledger Logs...</p>
              </div>
            ) : (
              <>
                
                {/* 1. PRODUCT MANAGEMENT */}
                {activeTab === 'products' && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center pb-3 border-b border-luxury-gold/10">
                      <h3 className="font-playfair text-lg font-bold text-luxury-dark uppercase">Products List</h3>
                      <button
                        onClick={() => { resetProductForm(); setProductFormOpen(true); }}
                        className="luxury-btn-primary py-2 px-4 flex items-center space-x-1.5"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Product</span>
                      </button>
                    </div>

                    {/* Product Form Modal (Add / Edit) */}
                    {productFormOpen && (
                      <div className="bg-luxury-beige/35 border border-luxury-gold/15 p-6 space-y-4 animate-fade-in">
                        <h4 className="font-playfair text-sm font-bold uppercase text-luxury-brown border-b border-luxury-gold/5 pb-2">
                          {isEditing ? 'Modify Product Specifications' : 'Add New Atelier Piece'}
                        </h4>
                        
                        <form onSubmit={handleProductSubmit} className="space-y-4 text-xs">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[10px] uppercase font-bold text-luxury-muted mb-1.5">Product Name</label>
                              <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-luxury-cream border border-luxury-gold/20 p-2.5" />
                            </div>
                            <div>
                              <label className="block text-[10px] uppercase font-bold text-luxury-muted mb-1.5">Category</label>
                              <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-luxury-cream border border-luxury-gold/20 p-2.5">
                                <option>Lighting</option>
                                <option>Wall Art</option>
                                <option>Furniture</option>
                                <option>Cushions</option>
                                <option>Vases</option>
                                <option>Rugs</option>
                              </select>
                            </div>
                          </div>

                          <div>
                            <label className="block text-[10px] uppercase font-bold text-luxury-muted mb-1.5">Description</label>
                            <textarea rows={3} required value={description} onChange={(e) => setDescription(e.target.value)} className="w-full bg-luxury-cream border border-luxury-gold/20 p-2.5" />
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div>
                              <label className="block text-[10px] uppercase font-bold text-luxury-muted mb-1.5">Selling Price (₹)</label>
                              <input type="number" required value={price} onChange={(e) => setPrice(e.target.value)} className="w-full bg-luxury-cream border border-luxury-gold/20 p-2.5" />
                            </div>
                            <div>
                              <label className="block text-[10px] uppercase font-bold text-luxury-muted mb-1.5">M.R.P. / Original Price (₹)</label>
                              <input type="number" value={originalPrice} onChange={(e) => setOriginalPrice(e.target.value)} className="w-full bg-luxury-cream border border-luxury-gold/20 p-2.5" />
                            </div>
                            <div>
                              <label className="block text-[10px] uppercase font-bold text-luxury-muted mb-1.5">Stock Level</label>
                              <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} className="w-full bg-luxury-cream border border-luxury-gold/20 p-2.5" />
                            </div>
                            <div>
                              <label className="block text-[10px] uppercase font-bold text-luxury-muted mb-1.5">Dimensions</label>
                              <input type="text" value={dimensions} onChange={(e) => setDimensions(e.target.value)} placeholder="e.g. 12 x 12 inches" className="w-full bg-luxury-cream border border-luxury-gold/20 p-2.5" />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[10px] uppercase font-bold text-luxury-muted mb-1.5">Main Image URL</label>
                              <input type="text" required value={imageURL} onChange={(e) => setImageURL(e.target.value)} className="w-full bg-luxury-cream border border-luxury-gold/20 p-2.5" />
                            </div>
                            <div>
                              <label className="block text-[10px] uppercase font-bold text-luxury-muted mb-1.5">Material Specifications</label>
                              <input type="text" value={material} onChange={(e) => setMaterial(e.target.value)} placeholder="e.g. Italian Carrara Marble" className="w-full bg-luxury-cream border border-luxury-gold/20 p-2.5" />
                            </div>
                          </div>

                          <div className="flex space-x-2 pt-4 justify-end">
                            <button type="button" onClick={resetProductForm} className="luxury-btn-secondary py-2.5 px-6">Cancel</button>
                            <button type="submit" className="luxury-btn-primary py-2.5 px-6">{isEditing ? 'Save Changes' : 'Create Piece'}</button>
                          </div>
                        </form>
                      </div>
                    )}

                    {/* Products Table */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left border-collapse">
                        <thead>
                          <tr className="border-b border-luxury-gold/25 text-luxury-muted uppercase tracking-wider">
                            <th className="py-3 px-2">Image</th>
                            <th className="py-3 px-2">Product Name</th>
                            <th className="py-3 px-2">Category</th>
                            <th className="py-3 px-2">Price</th>
                            <th className="py-3 px-2">Stock</th>
                            <th className="py-3 px-2 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-luxury-gold/10">
                          {products.map((p) => (
                            <tr key={p._id} className="hover:bg-luxury-beige/10">
                              <td className="py-2.5 px-2">
                                <img src={p.imageURL} alt={p.name} className="w-8 h-10 object-cover border" />
                              </td>
                              <td className="py-2.5 px-2 font-bold text-luxury-dark">{p.name}</td>
                              <td className="py-2.5 px-2">{p.category}</td>
                              <td className="py-2.5 px-2 font-semibold text-luxury-brown">₹{p.price.toLocaleString('en-IN')}</td>
                              <td className={`py-2.5 px-2 font-bold ${p.stock === 0 ? 'text-red-600' : 'text-luxury-dark'}`}>{p.stock}</td>
                              <td className="py-2.5 px-2 text-right space-x-2">
                                <button
                                  onClick={() => handleEditProductClick(p)}
                                  className="p-1 text-luxury-brown hover:text-luxury-dark inline-block"
                                  title="Edit Product"
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleDeleteProductClick(p._id)}
                                  className="p-1 text-red-600 hover:text-red-800 inline-block"
                                  title="Soft Delete"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                  </div>
                )}

                {/* 2. USER ADMINISTRATION */}
                {activeTab === 'users' && (
                  <div className="space-y-6">
                    <h3 className="font-playfair text-lg font-bold text-luxury-dark uppercase pb-3 border-b border-luxury-gold/10">User Directory</h3>
                    
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left border-collapse">
                        <thead>
                          <tr className="border-b border-luxury-gold/25 text-luxury-muted uppercase tracking-wider font-bold">
                            <th className="py-3 px-2">Full Name</th>
                            <th className="py-3 px-2">Email</th>
                            <th className="py-3 px-2">Mobile</th>
                            <th className="py-3 px-2">Role</th>
                            <th className="py-3 px-2">Status</th>
                            <th className="py-3 px-2 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-luxury-gold/10">
                          {users.map((u) => (
                            <tr key={u._id} className="hover:bg-luxury-beige/10">
                              <td className="py-3 px-2 font-bold text-luxury-dark">{u.fullName}</td>
                              <td className="py-3 px-2 font-mono">{u.email}</td>
                              <td className="py-3 px-2">{u.mobileNumber}</td>
                              <td className="py-3 px-2">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${u.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'}`}>
                                  {u.role}
                                </span>
                              </td>
                              <td className="py-3 px-2">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${u.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                  {u.status}
                                </span>
                              </td>
                              <td className="py-3 px-2 text-right space-x-2">
                                {u.role !== 'ADMIN' && (
                                  <>
                                    <button
                                      onClick={() => handleToggleUserStatus(u._id, u.status)}
                                      className={`p-1 inline-block ${u.status === 'ACTIVE' ? 'text-red-600 hover:text-red-800' : 'text-green-600 hover:text-green-800'}`}
                                      title={u.status === 'ACTIVE' ? 'Deactivate User' : 'Activate User'}
                                    >
                                      {u.status === 'ACTIVE' ? <Ban className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                                    </button>
                                    <button
                                      onClick={() => handleDeleteUser(u._id)}
                                      className="p-1 text-red-600 hover:text-red-800 inline-block"
                                      title="Delete Account"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 3. ORDER LOGS */}
                {activeTab === 'orders' && (
                  <div className="space-y-6">
                    <h3 className="font-playfair text-lg font-bold text-luxury-dark uppercase pb-3 border-b border-luxury-gold/10">Sales & Orders Ledger</h3>
                    
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left border-collapse">
                        <thead>
                          <tr className="border-b border-luxury-gold/25 text-luxury-muted uppercase tracking-wider font-bold">
                            <th className="py-3 px-2">Order ID</th>
                            <th className="py-3 px-2">Customer Details</th>
                            <th className="py-3 px-2">Placed Date</th>
                            <th className="py-3 px-2">Purchased Items</th>
                            <th className="py-3 px-2">Grand Total</th>
                            <th className="py-3 px-2">Order Status</th>
                            <th className="py-3 px-2 text-right">Update Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-luxury-gold/10">
                          {orders.map((o) => (
                            <tr key={o._id} className="hover:bg-luxury-beige/10">
                              <td className="py-3.5 px-2 font-mono text-[11px] max-w-[90px] truncate" title={o._id}>{o._id}</td>
                              <td className="py-3.5 px-2">
                                <span className="font-bold text-luxury-dark block">{o.user?.fullName || 'Guest Customer'}</span>
                                <span className="text-[10px] text-luxury-muted block">{o.user?.email || 'N/A'}</span>
                              </td>
                              <td className="py-3.5 px-2">{new Date(o.createdAt).toLocaleDateString('en-IN')}</td>
                              <td className="py-3.5 px-2">
                                <ul className="space-y-0.5">
                                  {o.items.map((item, idx) => (
                                    <li key={idx} className="text-[10px]">
                                      • {item.product?.name || 'Deleted Product'} ({item.quantity}×)
                                    </li>
                                  ))}
                                </ul>
                              </td>
                              <td className="py-3.5 px-2 font-bold text-luxury-brown">₹{o.totalAmount.toLocaleString('en-IN')}</td>
                              <td className="py-3.5 px-2">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                                  o.status === 'Delivered' ? 'bg-green-50 text-green-700 border-green-200' :
                                  o.status === 'Cancelled' ? 'bg-red-50 text-red-700 border-red-200' :
                                  o.status === 'Shipped' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                  'bg-yellow-50 text-yellow-700 border-yellow-200'
                                }`}>
                                  {o.status}
                                </span>
                              </td>
                              <td className="py-3.5 px-2 text-right">
                                <select
                                  value={o.status}
                                  onChange={(e) => handleUpdateOrderStatus(o._id, e.target.value)}
                                  className="bg-transparent border border-luxury-gold/20 p-1 text-[10px] font-bold focus:outline-none"
                                >
                                  <option value="Pending">Pending</option>
                                  <option value="Shipped">Shipped</option>
                                  <option value="Delivered">Delivered</option>
                                  <option value="Cancelled">Cancelled</option>
                                </select>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 4. SUPPORT TICKETS RESOLUTION */}
                {activeTab === 'tickets' && (
                  <div className="space-y-6">
                    <h3 className="font-playfair text-lg font-bold text-luxury-dark uppercase pb-3 border-b border-luxury-gold/10">Customer Support Inquiries</h3>
                    
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left border-collapse">
                        <thead>
                          <tr className="border-b border-luxury-gold/25 text-luxury-muted uppercase tracking-wider font-bold">
                            <th className="py-3 px-2">User Details</th>
                            <th className="py-3 px-2">Subject</th>
                            <th className="py-3 px-2">Message</th>
                            <th className="py-3 px-2">Filed Date</th>
                            <th className="py-3 px-2">Status</th>
                            <th className="py-3 px-2 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-luxury-gold/10 font-inter">
                          {tickets.map((t) => (
                            <tr key={t._id} className="hover:bg-luxury-beige/10">
                              <td className="py-3.5 px-2">
                                <span className="font-bold text-luxury-dark block">{t.user?.fullName}</span>
                                <span className="text-[10px] text-luxury-muted block">{t.user?.email}</span>
                              </td>
                              <td className="py-3.5 px-2 font-bold">{t.subject}</td>
                              <td className="py-3.5 px-2 italic max-w-xs truncate" title={t.message}>"{t.message}"</td>
                              <td className="py-3.5 px-2">{new Date(t.createdAt).toLocaleDateString('en-IN')}</td>
                              <td className="py-3.5 px-2">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${t.status === 'Resolved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                  {t.status}
                                </span>
                              </td>
                              <td className="py-3.5 px-2 text-right">
                                {t.status !== 'Resolved' && (
                                  <button
                                    onClick={() => handleResolveTicket(t._id)}
                                    className="luxury-btn-primary py-1 px-3 text-[10px]"
                                    title="Resolve Inquiry"
                                  >
                                    Resolve
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 5. CONTACT FORM MESSAGES */}
                {activeTab === 'messages' && (
                  <div className="space-y-6">
                    <h3 className="font-playfair text-lg font-bold text-luxury-dark uppercase pb-3 border-b border-luxury-gold/10">Website Contact Messages</h3>
                    
                    <div className="space-y-4">
                      {messages.map((m) => (
                        <div
                          key={m._id}
                          className="bg-luxury-beige/15 border border-luxury-gold/10 p-5 rounded-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-luxury-dark">{m.name}</span>
                              <span className="text-[10px] text-luxury-muted font-mono">({m.email})</span>
                            </div>
                            <p className="text-luxury-charcoal italic bg-luxury-cream/80 p-2.5 border-l-2 border-luxury-gold/25">
                              "{m.message}"
                            </p>
                          </div>
                          <span className="text-[10px] text-luxury-muted flex-shrink-0 font-medium font-sans">
                            {new Date(m.createdAt).toLocaleString('en-IN')}
                          </span>
                        </div>
                      ))}

                      {messages.length === 0 && (
                        <div className="text-center py-16 text-luxury-muted">
                          No messages received in the mailbox.
                        </div>
                      )}
                    </div>
                  </div>
                )}

              </>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
