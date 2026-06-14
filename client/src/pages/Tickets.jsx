import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import { Mail, HelpCircle, CheckCircle, Clock, Send, AlertCircle } from 'lucide-react';

const Tickets = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Create ticket fields
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [ticketSuccess, setTicketSuccess] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/tickets/mytickets');
      if (response.data.success) {
        setTickets(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching tickets:', error);
      setErrorMsg('Failed to load tickets history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleSubmitTicket = async (e) => {
    e.preventDefault();
    if (!subject || !message) return;

    setSubmitLoading(true);
    setErrorMsg('');
    try {
      const response = await axios.post('/tickets', { subject, message });
      if (response.data.success) {
        setTicketSuccess(true);
        setSubject('');
        setMessage('');
        fetchTickets();
        setTimeout(() => setTicketSuccess(false), 5000);
      }
    } catch (error) {
      console.error('Submit ticket error:', error);
      setErrorMsg(error.response?.data?.message || 'Failed to submit support ticket.');
    } finally {
      setSubmitLoading(false);
    }
  };

  const getStatusColor = (status) => {
    if (status === 'Resolved') return 'bg-green-50 text-green-700 border-green-200';
    return 'bg-yellow-50 text-yellow-700 border-yellow-200';
  };

  return (
    <div className="min-h-[85vh] bg-luxury-cream py-16 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Column: Create Ticket Form */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-luxury-cream border border-luxury-gold/15 p-6 shadow-sm">
            <h2 className="font-playfair text-xl font-bold text-luxury-dark uppercase tracking-wider mb-2 flex items-center space-x-2">
              <HelpCircle className="w-5 h-5 text-luxury-gold" />
              <span>Raise Query</span>
            </h2>
            <p className="text-xs text-luxury-muted mb-6">
              Need assistance with custom furnishings, shipments, or refund logs? Message the Atelier.
            </p>

            {ticketSuccess && (
              <div className="mb-5 bg-green-50 border border-green-200 text-green-800 p-3.5 text-xs font-semibold">
                Ticket submitted successfully. Our curator team will respond shortly.
              </div>
            )}

            {errorMsg && (
              <div className="mb-5 bg-red-50 border border-red-200 text-red-700 p-3.5 text-xs font-semibold">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmitTicket} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-luxury-muted mb-1.5">
                  Subject / Topic
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Inquiry regarding Fluted Coffee Table"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-luxury-cream border border-luxury-gold/20 text-xs px-3 py-2.5 text-luxury-dark focus:outline-none focus:border-luxury-gold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-luxury-muted mb-1.5">
                  Detailed Inquiry
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Describe your queries regarding orders, materials, specifications, etc."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-luxury-cream border border-luxury-gold/20 text-xs p-3 text-luxury-dark focus:outline-none focus:border-luxury-gold"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={submitLoading}
                className="w-full luxury-btn-primary py-3 flex items-center justify-center space-x-2 disabled:bg-gray-400"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submitLoading ? 'Transmitting...' : 'Submit Inquiry'}</span>
              </button>
            </form>

          </div>
        </div>

        {/* Right Column: Tickets History List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="border-b border-luxury-gold/15 pb-4 mb-6">
            <h2 className="font-playfair text-2xl font-bold text-luxury-dark uppercase tracking-widest">
              My Support Logs
            </h2>
            <p className="text-xs text-luxury-muted mt-1">
              Check response logs and status updates
            </p>
          </div>

          {loading ? (
            <div className="py-20 text-center">
              <div className="w-8 h-8 border-2 border-t-luxury-gold border-luxury-beige rounded-full animate-spin mx-auto"></div>
              <p className="text-xs text-luxury-brown uppercase font-semibold mt-4 tracking-widest">Reading logs...</p>
            </div>
          ) : tickets.length === 0 ? (
            <div className="text-center py-16 bg-luxury-beige/10 border border-dashed border-luxury-gold/20 p-6 text-xs text-luxury-muted">
              You have no active support ticket logs. Fill the form on the left to request concierge support.
            </div>
          ) : (
            <div className="space-y-6">
              {tickets.map((ticket) => (
                <div
                  key={ticket._id}
                  className="bg-luxury-cream border border-luxury-gold/10 hover:border-luxury-gold/25 p-5 shadow-sm space-y-3 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-luxury-gold/5 pb-2 gap-2 text-xs">
                    <div>
                      <span className="text-[10px] text-luxury-muted uppercase font-bold block">Ref ID</span>
                      <span className="font-mono text-luxury-dark select-all">{ticket._id}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-luxury-muted uppercase font-bold block">Filed Date</span>
                      <span className="font-semibold text-luxury-dark">{new Date(ticket.createdAt).toLocaleDateString('en-IN')}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-luxury-muted uppercase font-bold block">Status</span>
                      <span className={`px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider border rounded-full inline-flex items-center space-x-1 mt-0.5 ${getStatusColor(ticket.status)}`}>
                        {ticket.status === 'Resolved' ? <CheckCircle className="w-2.5 h-2.5 mr-0.5" /> : <Clock className="w-2.5 h-2.5 mr-0.5 animate-pulse" />}
                        <span>{ticket.status}</span>
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-luxury-dark mb-1">
                      Subject: {ticket.subject}
                    </h4>
                    <p className="text-xs text-luxury-charcoal bg-luxury-beige/25 p-3 italic border-l-2 border-luxury-gold/20 mt-2">
                      "{ticket.message}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Tickets;
