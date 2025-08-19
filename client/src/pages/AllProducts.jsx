import React, { useEffect, useState } from 'react';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

// Define a set of background gradients
const gradients = [
  'from-pink-100 via-blue-50 to-purple-100',
  'from-yellow-100 via-white to-orange-100',
  'from-green-100 via-teal-50 to-blue-100',
  'from-indigo-100 via-purple-50 to-pink-100',
  'from-red-100 via-yellow-50 to-pink-100',
  'from-cyan-100 via-blue-50 to-indigo-100',
];

const AllProducts = () => {
  const { filteredProducts } = useAppContext();
  const [bgGradient, setBgGradient] = useState(gradients[0]);

  // Group products by category
  const productsByCategory = filteredProducts.reduce((acc, product) => {
    const cat = Array.isArray(product.category) ? product.category[0] : product.category;
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(product);
    return acc;
  }, {});

  // Pick a random background on component mount
  useEffect(() => {
    const random = gradients[Math.floor(Math.random() * gradients.length)];
    setBgGradient(random);
  }, []);

  return (
    <div className={`min-h-screen bg-gradient-to-br ${bgGradient} px-4 py-12 transition-all duration-500`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent tracking-wide">
            ✨ Explore All Products by Category ✨
          </h1>
          <p className="mt-3 text-gray-600 text-lg italic">
            Hand-picked selections just for you.
          </p>
          <div className="w-20 h-1 bg-indigo-500 mt-4 mx-auto rounded-full"></div>
        </div>

        {/* Products by Category */}
        {Object.keys(productsByCategory).length === 0 ? (
          <div className="text-center text-gray-500 text-lg">No products found.</div>
        ) : (
          Object.entries(productsByCategory).map(([category, products]) => (
            <div key={category} className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-indigo-700">{category}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                  <div key={product._id} className={product.inStock ? '' : 'opacity-50 grayscale relative'}>
                    <ProductCard product={product} />
                    {!product.inStock && (
                      <div className="absolute inset-0 flex items-center justify-center bg-white/70 text-red-600 font-bold text-lg rounded-xl">
                        Out of Stock
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AllProducts;
