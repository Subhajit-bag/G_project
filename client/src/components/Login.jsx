import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import userIcon from '../assets/userIcon.png';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const mobileMenuRef = useRef(null);
  const {
    user,
    setUser,
    setShowLoginModal,
    showLoginModal,
    logout,
    cartItems,
    setSearchQuery,
    searchQuery,
  } = useAppContext();
  const navigate = useNavigate();
  const cartCount = Object.values(cartItems || {}).reduce((a, b) => a + b, 0);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    navigate('/products');
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">
        {/* Logo */}
        <NavLink to='/' onClick={() => setOpen(false)}>
          <img className="h-9 w-auto max-w-[120px]" src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/dummyLogo/dummyLogoColored.svg" alt="Logo" />
        </NavLink>

        {/* Main Menu */}
        <div className="hidden sm:flex items-center gap-8">
          <NavLink to='/'>Home</NavLink>
          <NavLink to='/products'>All Product</NavLink>
          <NavLink to='/contact'>Contact</NavLink>

          {/* Search Bar */}
          <form onSubmit={e => e.preventDefault()} className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full bg-white">
            <input
              className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
              type="text"
              placeholder="Search products"
              value={searchQuery}
              onChange={handleSearchChange}
            />
            <button type="button" className="text-indigo-500 hover:text-indigo-700">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10.836 10.615 15 14.695" stroke="#7A7B7D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                <path clipRule="evenodd" d="M9.141 11.738c2.729-1.136 4.001-4.224 2.841-6.898S7.67.921 4.942 2.057C2.211 3.193.94 6.281 2.1 8.955s4.312 3.92 7.041 2.783" stroke="#7A7B7D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </form>

          {/* Cart */}
          <div onClick={() => navigate("/cart")} className="relative cursor-pointer">
            <svg width="18" height="18" viewBox="0 0 14 14" fill="none">
              <path d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0" stroke="#615fff" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {cartCount > 0 && (
              <button className="absolute -top-2 -right-3 text-xs text-white bg-primary w-[18px] h-[18px] rounded-full">
                {cartCount}
              </button>
            )}
          </div>

          {/* User / Login */}
          {!user ? (
            <button
              className="px-4 py-2 rounded text-white font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg hover:scale-105 transition"
              onClick={() => setShowLoginModal(true)}
            >
              Login
            </button>
          ) : (
            <div className="relative group">
              <img src={userIcon} className="w-10 h-10 object-contain cursor-pointer" alt="User" />
              <ul className="absolute top-12 right-0 hidden group-hover:flex flex-col bg-white shadow border border-gray-200 py-2.5 w-32 rounded-md text-sm z-40">
                <li onClick={() => navigate("/my-orders")} className="p-1.5 pl-3 hover:bg-primary/10 cursor-pointer">My Orders</li>
                <li onClick={logout} className="p-1.5 pl-3 hover:bg-primary/10 cursor-pointer">Logout</li>
              </ul>
            </div>
          )}
        </div>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} aria-label="Menu" className="sm:hidden">
          <svg width="21" height="15" viewBox="0 0 21 15" fill="none">
            <rect width="21" height="1.5" rx=".75" fill="#426287" />
            <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="#426287" />
            <rect x="6" y="13" width="15" height="1.5" rx=".75" fill="#426287" />
          </svg>
        </button>

        {/* Mobile Menu */}
        {open && (
          <div ref={mobileMenuRef} className="absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex flex-col items-start gap-2 px-5 text-sm md:hidden z-40">
            <NavLink to="/" className="block" onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink to="/products" className="block" onClick={() => setOpen(false)}>All Product</NavLink>
            {user && <NavLink to="/my-orders" className="block" onClick={() => setOpen(false)}>My Orders</NavLink>}
            <NavLink to="/contact" className="block" onClick={() => setOpen(false)}>Contact</NavLink>

            {!user ? (
              <button
                className="px-4 py-2 rounded text-white font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg hover:scale-105 transition"
                onClick={() => setShowLoginModal(true)}
              >
                Login
              </button>
            ) : (
              <button
                onClick={() => {
                  setOpen(false);
                  logout();
                }}
                className="cursor-pointer px-6 py-2 mt-2 bg-red-500 hover:bg-red-600 transition text-white rounded-full text-sm"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </nav>

      {showLoginModal && <Login />}
    </>
  );
};

const Login = () => {
  const { showLoginModal, setShowLoginModal, setUser, loginUser, registerUser } = useAppContext();
  const [isRegister, setIsRegister] = useState(false);
  const [fullname, setFullname] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!showLoginModal) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    if (isRegister) {
      if (!fullname || !email || !username || !password) {
        setError('Please fill in all required fields');
        setLoading(false);
        return;
      }
      const res = await registerUser(fullname, email, username, password);
      if (!res.success) setError(res.message);
      else setIsRegister(false); // Switch to login after successful registration
    } else {
      if (!email || !password) {
        setError('Please fill in all required fields');
        setLoading(false);
        return;
      }
      const res = await loginUser(email, password);
      if (!res.success) setError(res.message);
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md relative">
        <button
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-2xl"
          onClick={() => setShowLoginModal(false)}
        >
          &times;
        </button>
        <h2 className="text-2xl font-bold mb-4 text-center">
          {isRegister ? 'Register' : 'Login'}
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isRegister && (
            <>
              <input
                type="text"
                placeholder="Full Name"
                className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Username"
                className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </>
          )}
          <input
            type="email"
            placeholder="Email"
            className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <div className="text-red-500 text-sm">{error}</div>}
          <button
            type="submit"
            className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white py-2 rounded font-bold shadow-md hover:scale-105 transition"
            disabled={loading}
          >
            {loading ? (isRegister ? 'Registering...' : 'Logging in...') : (isRegister ? 'Register' : 'Login')}
          </button>
        </form>
        <p className="mt-4 text-sm text-center">
          {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            onClick={() => {
              setIsRegister(!isRegister);
              setError('');
            }}
            className="text-indigo-600 font-semibold hover:underline"
          >
            {isRegister ? 'Login' : 'Register'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Navbar;
