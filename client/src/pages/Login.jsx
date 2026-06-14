import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Mail, Lock, LogIn, AlertCircle } from 'lucide-react';

const Login = () => {
  const { login, user } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      if (user.role === 'ADMIN') {
        navigate('/admin');
      } else {
        const from = location.state?.from?.pathname || '/';
        navigate(from, { replace: true });
      }
    }
  }, [user, navigate, location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    setErrorMsg('');
    
    const res = await login(email, password);
    setLoading(false);
    
    if (!res.success) {
      setErrorMsg(res.message);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16 bg-luxury-cream">
      <div className="w-full max-w-md bg-luxury-cream border border-luxury-gold/15 p-8 shadow-xl relative">
        <div className="text-center mb-8">
          <span className="text-[10px] tracking-[0.4em] font-semibold text-luxury-brown uppercase block mb-1">
            Private Access
          </span>
          <h2 className="font-playfair text-2xl font-bold text-luxury-dark uppercase tracking-widest">
            Atelier Sign In
          </h2>
          <div className="w-10 h-0.5 bg-luxury-gold mx-auto mt-2.5"></div>
        </div>

        {errorMsg && (
          <div className="mb-5 bg-red-50 border border-red-200 text-red-700 p-3.5 flex items-center space-x-2 text-xs font-semibold">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-500" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 font-inter">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-luxury-muted mb-1.5">
              Registered Email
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
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-[10px] font-bold uppercase tracking-widest text-luxury-muted">
                Password
              </label>
              <a href="#" className="text-[10px] text-luxury-brown hover:text-luxury-gold transition-colors font-medium">
                Forgot password?
              </a>
            </div>
            <div className="relative">
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
            <LogIn className="w-4 h-4" />
            <span>{loading ? 'Signing In...' : 'Sign In'}</span>
          </button>
        </form>

        <div className="text-center mt-6 pt-6 border-t border-luxury-gold/10 text-xs text-luxury-muted">
          <span>New to Maheswari? </span>
          <Link to="/register" className="text-luxury-brown hover:text-luxury-gold font-bold transition-colors">
            Register an Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
