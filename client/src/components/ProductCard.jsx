import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { useAppContext } from "../context/AppContext";
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const { currency, addToCart, removeFromCart, cartItems } = useAppContext();
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);

  if (!product) return <div>Loading...</div>;

  const cartCount = cartItems[product._id] || 1; // default 1 if not in cart
  const totalOfferPrice = product.offerPrice * cartCount;
  const totalOriginalPrice = product.price * cartCount;

  return (
    <div
      className="relative border border-gray-500/20 rounded-md md:px-4 px-3 py-2 bg-white min-w-56 max-w-56 w-full cursor-pointer hover:shadow-lg transition"
      onClick={() => navigate(`/product/${product._id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Hover image preview */}
      {hovered && (
        <div className="absolute left-1/2 -top-60 z-50 transform -translate-x-1/2">
          <img
            src={product.image?.[0] ?? "fallback.png"}
            alt={product.name ?? "product"}
            className="w-96 h-52 object-contain rounded-xl shadow-2xl border-4 border-white bg-white"
            style={{ pointerEvents: 'none' }}
          />
        </div>
      )}

      <div className="flex items-center justify-center px-2">
        <img
          className="transition-transform duration-300 ease-in-out hover:scale-110 max-w-26 md:max-w-36"
          src={product.image?.[0] ?? "fallback.png"}
          alt={product.name ?? "product"}
        />
      </div>

      <div className="text-gray-500/60 text-sm">
        <p>{product.category}</p>
        <p className="text-gray-700 font-medium text-lg truncate w-full">{product.name}</p>

        <div className="flex items-end justify-between mt-3">
          <p className="md:text-xl text-base font-medium text-indigo-500">
            {currency}{totalOfferPrice}
            <span className="text-gray-500/60 md:text-sm text-xs line-through ml-2">
              {currency}{totalOriginalPrice}
            </span>
          </p>

          <div className="text-indigo-500" onClick={e => e.stopPropagation()}>
            {cartItems[product._id] ? (
              <div className="flex items-center justify-center gap-4 md:w-20 w-16 h-[34px] bg-indigo-500/25 rounded select-none">
                <button
                  onClick={() => {
                    removeFromCart(product._id);
                    toast.success('Removed from cart!');
                  }}
                  className="cursor-pointer text-md px-2 h-full text-red-500"
                >
                  -
                </button>
                <span className="w-5 text-center">{cartCount}</span>
                <button
                  onClick={() => {
                    addToCart(product._id);
                    toast.success('Added to cart!');
                  }}
                  className="cursor-pointer text-md px-2 h-full"
                >
                  +
                </button>
              </div>
            ) : (
              <button
                className="flex items-center justify-center gap-1 bg-indigo-100 border border-indigo-300 md:w-[80px] w-[64px] h-[34px] rounded text-indigo-600 font-medium"
                onClick={() => {
                  addToCart(product._id);
                  toast.success('Added to cart!');
                }}
              >
                <svg width="14" height="14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0" stroke="#615fff" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Add
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
