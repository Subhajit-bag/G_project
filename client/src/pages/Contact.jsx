import React, { useState } from 'react';
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import { useAppContext } from '../context/AppContext';
import { toast } from 'react-toastify';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const { axios } = useAppContext();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/user/contact', form);
      if (res.data.success) {
        setSubmitted(true);
        setForm({ name: '', email: '', message: '' });
        toast.success('Thank you! Your message has been sent.');
        setTimeout(() => setSubmitted(false), 3000);
      } else {
        toast.error(res.data.message || 'Failed to send message.');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send message.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-pink-100 flex items-center justify-center py-12 px-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl w-full flex flex-col md:flex-row gap-10">
        {/* Contact Info */}
        <div className="flex-1 flex flex-col gap-6 justify-center">
          <h2 className="text-3xl font-extrabold text-indigo-600 mb-2">Contact Us</h2>
          <p className="text-gray-600 mb-4">We'd love to hear from you! Fill out the form or reach us directly:</p>
          <div className="flex flex-col gap-2 text-gray-700">
            <span><strong>Email:</strong> support@groceryapp.com</span>
            <span><strong>Phone:</strong> +1 234 567 8901</span>
            <span><strong>Address:</strong> 123 Grocery Lane, Food City, 12345</span>
          </div>
          <div className="flex gap-4 mt-4">
  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-indigo-500 hover:text-indigo-700 text-2xl">
    <FaFacebookF />
  </a>
  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-pink-500 hover:text-pink-700 text-2xl">
    <FaInstagram />
  </a>
  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-600 text-2xl">
    <FaTwitter />
  </a>
</div>
        </div>
        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-4 bg-indigo-50 rounded-2xl p-6 shadow-md">
          <label className="font-semibold text-gray-700">Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="p-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <label className="font-semibold text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            className="p-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <label className="font-semibold text-gray-700">Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            required
            rows={4}
            className="p-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            type="submit"
            className="mt-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white py-2 rounded font-bold shadow-md hover:scale-105 transition"
          >
            Send Message
          </button>
          {submitted && <div className="text-green-600 font-semibold mt-2">Thank you! Your message has been sent.</div>}
        </form>
      </div>
    </div>
  );
};

export default Contact; 