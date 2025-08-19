import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import userIcon from '../assets/userIcon.png';
import Login from './Login';

const Navbar = () => {
  const [open, setOpen] = React.useState(false);
  const {
    user,
    setShowUserLogin,
    navigate,
    logout,
    ShowUserLogin,
    cartItems,
    setSearchQuery,
    setShowLoginModal,
    showLoginModal,
    allProducts,
  } = useAppContext();

  const dropdownRef = React.useRef(null);
  const mobileMenuRef = React.useRef(null);
  const [userDropdownOpen, setUserDropdownOpen] = React.useState(false);
  const userDropdownRef = React.useRef(null);

  const cartCount = Object.values(cartItems || {}).reduce((a, b) => a + b, 0);

  const cartTotal = Object.entries(cartItems || {}).reduce((total, [id, quantity]) => {
    const product = allProducts.find(p => p._id === id);
    return total + (product ? product.offerPrice * quantity : 0);
  }, 0);

  React.useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        const dropdown = document.querySelector('.group-hover\\:block');
        if (dropdown) dropdown.style.display = 'none';
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setOpen(false);
      }
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <nav className="flex items-center justify-between px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white sticky top-0 z-50 transition-all shadow-sm min-w-0">

        <NavLink to='/' onClick={() => setOpen(false)}>
          <img className="h-9 w-auto max-w-[120px]" src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/dummyLogo/dummyLogoColored.svg" alt="Logo" />
        </NavLink>

        <div className="hidden sm:flex items-center gap-4 lg:gap-8">
          <NavLink to='/'>Home</NavLink>
          <NavLink to='/products'>All Product</NavLink>
          <NavLink to='/contact'>Contact</NavLink>

          <div onClick={() => navigate("/cart")} className="relative cursor-pointer hover:scale-110 transition-transform duration-200 flex-shrink-0">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-indigo-600 hover:text-indigo-800 transition-colors">
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m0 0h9m-9 0a2 2 0 100 4 2 2 0 000-4zm9 0a2 2 0 100 4 2 2 0 000-4z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {cartCount > 0 && (
              <div className="absolute -top-3 -right-3 text-xs font-bold text-white bg-red-500 px-2 py-1 rounded-full min-w-[20px] text-center shadow-lg">
                {cartCount}
              </div>
            )}
          </div>

          {!user ? (
            <button
              className="px-4 py-2 rounded text-white font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg hover:scale-105 transition"
              onClick={() => setShowLoginModal(true)}
            >
              Login
            </button>
          ) : (
            <div className='relative' ref={userDropdownRef}>
              <img
                src={userIcon}
                className='w-10 h-10 object-contain cursor-pointer'
                alt='User'
                onClick={() => setUserDropdownOpen((open) => !open)}
              />
              {userDropdownOpen && (
                <ul className="absolute top-12 right-0 flex flex-col bg-white shadow border border-gray-200 py-2.5 w-32 rounded-md text-sm z-40">
                  <li onClick={() => { setUserDropdownOpen(false); navigate("/my-orders"); }} className="p-1.5 pl-3 hover:bg-primary/10 cursor-pointer">My Orders</li>
                  <li onClick={() => { setUserDropdownOpen(false); logout(); }} className="p-1.5 pl-3 hover:bg-primary/10 cursor-pointer">Logout</li>
                </ul>
              )}
            </div>
          )}
        </div>

        <button onClick={() => setOpen(!open)} aria-label="Menu" className="sm:hidden">
          ☰
        </button>

        {open && (
          <div ref={mobileMenuRef} className="absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex flex-col items-start gap-2 px-5 text-sm md:hidden z-40">
            <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink to="/products" onClick={() => setOpen(false)}>All Product</NavLink>
            <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>

            <div onClick={() => { navigate("/cart"); setOpen(false); }} className="flex items-center gap-2 cursor-pointer text-indigo-600 hover:text-indigo-800 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-indigo-600">
                <path d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m0 0h9m-9 0a2 2 0 100 4 2 2 0 000-4zm9 0a2 2 0 100 4 2 2 0 000-4z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="text-xs font-bold text-white bg-red-500 px-2 py-1 rounded-full min-w-[20px] text-center">
                  {cartCount}
                </span>
              )}
            </div>

            {user && <NavLink to="/my-orders" onClick={() => setOpen(false)}>My Orders</NavLink>}
            {!user ? (
              <button onClick={() => setShowLoginModal(true)} className="text-sm text-indigo-600">Login</button>
            ) : (
              <button onClick={() => { logout(); setOpen(false); }} className="text-sm text-red-500">Logout</button>
            )}
          </div>
        )}
      </nav>

      {showLoginModal && <Login onClose={() => setShowLoginModal(false)} />}
    </>
  );
};

export default Navbar;
