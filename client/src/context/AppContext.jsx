import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import bs1 from '../assets/bs1.jpg';
import bs2 from '../assets/bs2 (2).jpg';
import bs3 from '../assets/bs3.jpg';
import bs4 from '../assets/bs4.jpg';
import bs5 from '../assets/bs5.jfif';
import { default as bakery } from '../assets/Bakery & Bread/images.js';
import { default as beverages } from '../assets/Beverages/images.js';
import { default as canned } from '../assets/Canned & Packaged Goods (Center Store)/images.js';
import { default as dairy } from '../assets/Dairy & Eggs/images.js';
import { default as produce } from '../assets/Fresh Produce (Fruits & Vegetables)/images.js';
import { default as frozen } from '../assets/Frozen Foods/images.js';
import { default as health } from '../assets/Health_Organic_Natural Foods/images.js';
import { default as meat } from '../assets/Meat, Poultry & Seafood/images.js';
import { default as personal } from '../assets/Personal Care & Household Essentials/images.js';
import { default as pet } from '../assets/Pet Supplies (in many supermarkets)/images.js';
import { default as snacks } from '../assets/Snacks & Confectionery/images.js';
import { default as spices } from '../assets/Spices, Condiments & Oils/images.js';
import axios from "axios";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

// ✅ Create App Context
const AppContext = createContext();

// 🧠 Map helper
const mapItems = (items, prefix, category, descPrefix) =>
  items.map((item, idx) => ({
    _id: `${prefix}_${idx + 1}`,
    name: item.name,
    category,
    image: [item.image],
    offerPrice: item.price,
    price: item.price + 10,
    description: `${descPrefix} ${item.name}`,
  }));

// ✅ All Products (Best sellers + mapped)
const allProducts = [
  { _id: '1', name: 'Beetroot', category: 'Fresh Produce (Fruits & Vegetables)', image: [bs1], offerPrice: 50, price: 60, description: 'Best seller product 1.' },
  { _id: '2', name: 'Broccoli', category: 'Fresh Produce (Fruits & Vegetables)', image: [bs2], offerPrice: 70, price: 80, description: 'Best seller product 2.' },
  { _id: '3', name: 'Avocado', category: 'Fresh Produce (Fruits & Vegetables)', image: [bs3], offerPrice: 90, price: 100, description: 'Best seller product 3.' },
  { _id: '4', name: 'Carrot', category: 'Fresh Produce (Fruits & Vegetables)', image: [bs4], offerPrice: 30, price: 40, description: 'Best seller product 4.' },
  { _id: '5', name: 'Red Bell Pepper (Capsicum)', category: 'Fresh Produce (Fruits & Vegetables)', image: [bs5], offerPrice: 40, price: 50, description: 'Best seller product 5.' },
  ...mapItems(bakery, "bakery", "Bakery & Bread", "Delicious"),
  ...mapItems(beverages, "beverages", "Beverages", "Refreshing"),
  ...mapItems(canned, "canned", "Canned & Packaged Goods (Center Store)", "Convenient"),
  ...mapItems(dairy, "dairy", "Dairy & Eggs", "Fresh"),
  ...mapItems(produce, "produce", "Fresh Produce (Fruits & Vegetables)", "Fresh"),
  ...mapItems(frozen, "frozen", "Frozen Foods", "Frozen"),
  ...mapItems(health, "health", "Health/Organic/Natural Foods", "Healthy"),
  ...mapItems(meat, "meat", "Meat, Poultry & Seafood", "Premium"),
  ...mapItems(personal, "personal", "Personal Care & Household Essentials", "Essential"),
  ...mapItems(pet, "pet", "Pet Supplies (in many supermarkets)", "Pet product:"),
  ...mapItems(snacks, "snacks", "Snacks & Confectionery", "Tasty"),
  ...mapItems(spices, "spices", "Spices, Condiments & Oils", "Flavorful"),
];

export const AppContextProvider = ({ children }) => {
  const currency = import.meta.env.VITE_CURRENCY;
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [isSeller, setIsSeller] = useState(false);
  const [ShowUserLogin, setShowUserLogin] = useState(false);
  const [products, setproducts] = useState(allProducts);
  const [cartItems, setcartItems] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const addToCart = (itemId) => {
    const cart = { ...cartItems };
    cart[itemId] = (cart[itemId] || 0) + 1;
    setcartItems(cart);
  };

  const updateCartItem = (itemId, quantity) => {
    const cart = { ...cartItems };
    if (quantity <= 0) delete cart[itemId];
    else cart[itemId] = quantity;
    setcartItems(cart);
    toast.success("Cart updated");
  };

  const removeFromCart = (itemId) => {
    const cart = { ...cartItems };
    if (cart[itemId]) {
      cart[itemId] -= 1;
      if (cart[itemId] <= 0) delete cart[itemId];
      setcartItems(cart);
    }
  };

  const logout = async () => {
    try {
      await axios.post('/api/user/logout');
    } catch (err) {
      // Optionally handle error
    }
    setUser(null);
    setIsSeller(false);
    localStorage.removeItem('sellerEmail');
    toast.success("Logged out successfully");
  };

  // Login user with backend
  const loginUser = async (email, password) => {
    try {
      const { data } = await axios.post('/api/user/login', { email, password });
      setUser(data.user);
      setShowLoginModal(false);
      toast.success("Login successful");
      return { success: true };
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
      return { success: false, message: err.response?.data?.message || 'Login failed' };
    }
  };

  // Register user with backend
  const registerUser = async (fullname, email, username, password) => {
    try {
      await axios.post('/api/user/register', { fullname, email, username, password });
      toast.success("Registration successful. Please login.");
      return { success: true };
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
      return { success: false, message: err.response?.data?.message || 'Registration failed' };
    }
  };

  // Fetch seller status from backend
  const fetchSeller = async () => {
    try {
      const { data } = await axios.get('/api/seller/is-auth');
      if (data.success) {
        setIsSeller(true);
      } else {
        setIsSeller(false);
      }
    } catch (error) {
      setIsSeller(false);
    }
  };

  // On initial load
  useEffect(() => {
    const sellerEmail = localStorage.getItem('sellerEmail');
    if (sellerEmail) {
      setIsSeller(true);
      fetchSeller(); // 🔁 Validate with backend
    }
    // Check if user is logged in (persist session)
    const fetchCurrentUser = async () => {
      try {
        const { data } = await axios.get('/api/user/me');
        if (data.user) {
          setUser(data.user);
        }
      } catch (err) {
        setUser(null);
      }
    };
    fetchCurrentUser();
    // Fetch all products from backend
    const fetchAllProducts = async () => {
      try {
        const res = await axios.get('/api/product/list');
        if (res.data.success && Array.isArray(res.data.products)) {
          setproducts(res.data.products);
        }
      } catch (err) {
        // Optionally handle error
      }
    };
    fetchAllProducts();
  }, []);

  // Filtered products by search and category
  const filteredProducts = products.filter((p) => {
    const matchesCategory = !selectedCategory || p.category === selectedCategory;
    const matchesSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addProduct = (product) => {
    setproducts((prev) => [
      { ...product, _id: Date.now().toString() },
      ...prev,
    ]);
  };

  const value = {
    navigate,
    user,
    setUser,
    isSeller,
    setIsSeller,
    ShowUserLogin,
    setShowUserLogin,
    products,
    setproducts,
    currency,
    cartItems,
    addToCart,
    updateCartItem,
    removeFromCart,
    logout,
    loginUser, // <-- add to context
    registerUser, // <-- add to context
    searchQuery,
    setSearchQuery,
    showLoginModal,
    setShowLoginModal,
    selectedCategory,
    setSelectedCategory,
    filteredProducts,
    allProducts,
    addProduct,
    axios
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
