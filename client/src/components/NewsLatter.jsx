import React, { useState } from 'react';
import toast from 'react-hot-toast';
import axios from 'axios';

function NewsLatter() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter a valid email address.');
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post('/api/user/newsletter/subscribe', { email });
      toast.success(res.data.message || 'Thank you for subscribing!');
      setEmail('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Subscription failed.');
    }
    setLoading(false);
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="bg-white max-w-96 mx-4 md:p-6 p-4 text-center text-sm rounded-xl shadow-[0px_0px_10px_0px] shadow-black/10">
        <h2 className="text-2xl font-semibold mb-2">Subscribe to Newsletter</h2>
        <p className="text-gray-500 mb-6">Get fresh grocery deals and updates delivered straight to your inbox every week.</p>
        <form onSubmit={handleSubmit}>
          <input 
            className="w-full border border-gray-500/30 outline-none rounded-full py-2.5 px-4 mb-3" 
            type="email" 
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button 
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 transition-all active:scale-95 py-2.5 rounded-full text-white font-medium"
            disabled={loading}
          >
            {loading ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default NewsLatter;