import React from "react";
import Navbar from "./components/Navbar";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import AllProducts from "./pages/AllProducts";
import CategoryProducts from "./pages/CategoryProducts";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";
import Login from "./components/Login";
import { useAppContext } from "./context/AppContext";
import Contact from "./pages/Contact";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import MyOrders from "./pages/MyOrders";
import SellerLogin from "./components/seller/SellerLogin";
import AddAddress from "./pages/AddAddress";
import SellerLayout from "./pages/seller/SellerLayout";
import AddProducts from "./pages/seller/AddProducts";
import ProductsList from "./pages/seller/ProductsList";
import Orders from "./pages/seller/Orders";
import ErrorPage from './components/ErrorPage';

function App() {
  const isSellerPath = useLocation().pathname.includes("seller");
  const { ShowUserLogin, isSeller, setShowUserLogin } = useAppContext();

  return (
    <div className="text-default min-h-screen text-gray-700 bg-white">
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <div className="min-h-screen flex flex-col">
        {!isSellerPath && <Navbar />}
        {ShowUserLogin && <Login onClose={() => setShowUserLogin(false)} />}

        <Toaster />

        <main className="flex-1">
          <div
            className={`${
              isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"
            }`}
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<AllProducts />} />
              <Route path="/products/:category" element={<CategoryProducts />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/add-address" element={<AddAddress />} />
              <Route path="/my-orders" element={<MyOrders />} />
              <Route path="/seller/*" element={isSeller ? <SellerLayout /> : <SellerLogin />}>
              <Route index path="add-products" element={isSeller ? <AddProducts/> : null}/>
              <Route path="products-list" element={<ProductsList/>}/>
              <Route path="orders" element={<Orders/>}/>
              </Route>
              <Route path="*" element={<ErrorPage />} />
            </Routes>
          </div>
        </main>

        {!isSellerPath && <Footer />}
      </div>
    </div>
  );
}

export default App;
