import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { User, Phone, Lock, Save, CheckCircle2, AlertCircle } from 'lucide-react';

const Profile = () => {
  const { user, updateProfile } = useContext(AuthContext);
  
  // Fields
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // App States
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (user) {
      setFullName(user.fullName || '');
      setMobileNumber(user.mobileNumber || '');
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!fullName || !mobileNumber) {
      setErrorMsg('Full Name and Mobile Number are required');
      return;
    }

    if (password && password !== confirmPassword) {
      setErrorMsg('Passwords do not match');
      return;
    }

    setLoading(true);
    
    const profileData = { fullName, mobileNumber };
    if (password) {
      profileData.password = password;
    }

    const res = await updateProfile(profileData);
    setLoading(false);

    if (res.success) {
      setSuccessMsg('Profile updated successfully.');
      setPassword('');
      setConfirmPassword('');
      setTimeout(() => setSuccessMsg(''), 5000);
    } else {
      setErrorMsg(res.message);
    }
  };

  return (
    <div className="min-h-[80vh] bg-luxury-cream py-16 font-inter">
      <div className="max-w-2xl mx-auto px-4">
        
        {/* Header */}
        <div className="border-b border-luxury-gold/15 pb-5 mb-10">
          <h1 className="font-playfair text-3xl font-bold text-luxury-dark uppercase tracking-widest">
            My Profile
          </h1>
          <p className="text-xs text-luxury-muted mt-1">
            Update your registered account credentials and contact files
          </p>
        </div>

        {successMsg && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-800 p-4 flex items-center space-x-2 text-xs font-semibold animate-fade-in">
            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 p-4 flex items-center space-x-2 text-xs font-semibold">
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-500" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="bg-luxury-cream border border-luxury-gold/15 p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-luxury-muted mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-luxury-cream border border-luxury-gold/20 text-xs pl-10 pr-4 py-2.5 text-luxury-dark focus:outline-none focus:border-luxury-gold"
                  />
                  <User className="w-4 h-4 text-luxury-brown/60 absolute left-3 top-3" />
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
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="w-full bg-luxury-cream border border-luxury-gold/20 text-xs pl-10 pr-4 py-2.5 text-luxury-dark focus:outline-none focus:border-luxury-gold"
                  />
                  <Phone className="w-4 h-4 text-luxury-brown/60 absolute left-3 top-3" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-luxury-muted mb-1.5">
                Registered Email (Cannot be changed)
              </label>
              <input
                type="email"
                disabled
                value={user?.email || ''}
                className="w-full bg-luxury-beige/50 border border-luxury-gold/10 text-xs px-3 py-2.5 text-luxury-muted cursor-not-allowed font-medium"
              />
            </div>

            <div className="border-t border-luxury-gold/10 pt-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-luxury-brown mb-4">
                Update Password (Optional)
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-luxury-muted mb-1.5">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      placeholder="Leave blank to keep current"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-luxury-cream border border-luxury-gold/20 text-xs pl-10 pr-4 py-2.5 text-luxury-dark focus:outline-none focus:border-luxury-gold"
                    />
                    <Lock className="w-4 h-4 text-luxury-brown/60 absolute left-3 top-3" />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-luxury-muted mb-1.5">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      placeholder="Repeat new password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-luxury-cream border border-luxury-gold/20 text-xs pl-10 pr-4 py-2.5 text-luxury-dark focus:outline-none focus:border-luxury-gold"
                    />
                    <Lock className="w-4 h-4 text-luxury-brown/60 absolute left-3 top-3" />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="luxury-btn-primary py-3 px-8 flex items-center space-x-2 disabled:bg-gray-400"
              >
                <Save className="w-4 h-4" />
                <span>{loading ? 'Saving Changes...' : 'Save Profile'}</span>
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
};

export default Profile;
