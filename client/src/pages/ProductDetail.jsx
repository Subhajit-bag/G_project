import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, currency, addToCart, removeFromCart, cartItems } = useAppContext();
  const product = products.find(p => p._id === id);

  if (!product) {
    return <div className="p-10 text-center text-gray-500">Product not found.</div>;
  }

  const cartCount = cartItems[product._id] || 0;
  const basePrice = product.price - 1;
  const nextPrice = basePrice + cartCount;
  const getIncrementalPrice = (base, qty) => {
    let total = 0;
    for (let i = 0; i < qty; i++) {
      total += base + i;
    }
    return total;
  };

  const handleBuyNow = () => {
    if (!cartCount) {
      addToCart(product._id);
    }
    navigate('/cart');
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <div className="flex flex-col md:flex-row gap-8 bg-white/80 rounded-2xl shadow-lg p-8">
        <img src={product.image[0]} alt={product.name} className="w-64 h-64 object-contain rounded-xl mx-auto" />
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <p className="text-gray-600 mb-4">{product.description}</p>
            <div className="flex items-center gap-4 mt-4">
              <span className="text-2xl font-bold text-indigo-600">{currency}{nextPrice}</span>
              <span className="text-gray-500 line-through">{currency}{product.price}</span>
            </div>
            <div className="mt-2 text-gray-700">
              In Cart: {cartCount} | Total: {currency}{getIncrementalPrice(basePrice, cartCount)}
            </div>
          </div>
          <div className="flex gap-4 items-center">
            {cartCount === 0 ? (
              <>
                <button
                  onClick={() => addToCart(product._id)}
                  className="bg-gradient-to-r from-green-400 via-blue-500 to-indigo-500 hover:from-green-500 hover:to-indigo-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition"
                >
                  Add to Cart
                </button>
                <button
                  onClick={handleBuyNow}
                  className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 hover:from-pink-600 hover:to-yellow-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition"
                >
                  Buy Now
                </button>
              </>
            ) : (
              <>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => removeFromCart(product._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-bold text-xl"
                  >-</button>
                  <span className="text-lg font-semibold">{cartCount}</span>
                  <button
                    onClick={() => addToCart(product._id)}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-bold text-xl"
                  >+</button>
                </div>
                <button
                  onClick={handleBuyNow}
                  className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 hover:from-pink-600 hover:to-yellow-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition"
                >
                  Buy Now
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail; 