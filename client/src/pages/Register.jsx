import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, Phone, Lock, UserPlus, AlertCircle } from 'lucide-react';

const Register = () => {
  const { register, user } = useContext(AuthContext);
  
  // Fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // States
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    // Validations
    if (!fullName || !email || !mobileNumber || !password || !confirmPassword) {
      setErrorMsg('All fields are required');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Password should be at least 6 characters long');
      return;
    }

    setLoading(true);
    const res = await register(fullName, email, mobileNumber, password, confirmPassword);
    setLoading(false);

    if (!res.success) {
      setErrorMsg(res.message);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-16 bg-luxury-cream">
      <div className="w-full max-w-md bg-luxury-cream border border-luxury-gold/15 p-8 shadow-xl relative">
        <div className="text-center mb-8">
          <span className="text-[10px] tracking-[0.4em] font-semibold text-luxury-brown uppercase block mb-1">
            Join the Atelier
          </span>
          <h2 className="font-playfair text-2xl font-bold text-luxury-dark uppercase tracking-widest">
            Create Account
          </h2>
          <div className="w-10 h-0.5 bg-luxury-gold mx-auto mt-2.5"></div>
        </div>

        {errorMsg && (
          <div className="mb-5 bg-red-50 border border-red-200 text-red-700 p-3.5 flex items-center space-x-2 text-xs font-semibold animate-fade-in">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-500" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 font-inter">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-luxury-muted mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <input
                type="text"
                required
                placeholder="e.g. Aditi Rao"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-luxury-cream border border-luxury-gold/20 text-xs pl-10 pr-4 py-2.5 text-luxury-dark focus:outline-none focus:border-luxury-gold"
              />
              <User className="w-4 h-4 text-luxury-brown/60 absolute left-3 top-3" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-luxury-muted mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-luxury-cream border border-luxury-gold/20 text-xs pl-10 pr-4 py-2.5 text-luxury-dark focus:outline-none focus:border-luxury-gold"
              />
              <Mail className="w-4 h-4 text-luxury-brown/60 absolute left-3 top-3" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-luxury-muted mb-1.5">
              Mobile Number
            </label>
            <div className="relative">
              <input
                type="tel"
                required
                placeholder="e.g. 9876543210"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                className="w-full bg-luxury-cream border border-luxury-gold/20 text-xs pl-10 pr-4 py-2.5 text-luxury-dark focus:outline-none focus:border-luxury-gold"
              />
              <Phone className="w-4 h-4 text-luxury-brown/60 absolute left-3 top-3" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-luxury-muted mb-1.5">
              Create Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                placeholder="Min. 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-luxury-cream border border-luxury-gold/20 text-xs pl-10 pr-4 py-2.5 text-luxury-dark focus:outline-none focus:border-luxury-gold"
              />
              <Lock className="w-4 h-4 text-luxury-brown/60 absolute left-3 top-3" />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-luxury-muted mb-1.5">
              Confirm Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                placeholder="Repeat password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-luxury-cream border border-luxury-gold/20 text-xs pl-10 pr-4 py-2.5 text-luxury-dark focus:outline-none focus:border-luxury-gold"
              />
              <Lock className="w-4 h-4 text-luxury-brown/60 absolute left-3 top-3" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full luxury-btn-primary py-3 flex items-center justify-center space-x-2 mt-6 disabled:bg-gray-400"
          >
            <UserPlus className="w-4 h-4" />
            <span>{loading ? 'Creating Account...' : 'Register'}</span>
          </button>
        </form>

        <div className="text-center mt-6 pt-6 border-t border-luxury-gold/10 text-xs text-luxury-muted">
          <span>Already registered? </span>
          <Link to="/login" className="text-luxury-brown hover:text-luxury-gold font-bold transition-colors">
            Sign In Instead
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
