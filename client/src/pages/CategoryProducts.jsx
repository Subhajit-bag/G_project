import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import ProductCard from "../components/ProductCard";

function normalizeCategory(str) {
  return str
    .replace(/[-_&/()]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

const gradients = [
  "from-pink-100 via-blue-50 to-purple-100",
  "from-yellow-100 via-white to-orange-100",
  "from-green-100 via-teal-50 to-blue-100",
  "from-indigo-100 via-purple-50 to-pink-100",
  "from-red-100 via-yellow-50 to-pink-100",
  "from-cyan-100 via-blue-50 to-indigo-100",
];

const CategoryProducts = () => {
  const { category } = useParams();
  const { products } = useAppContext();
  const [bgGradient, setBgGradient] = useState(gradients[0]);

  const normalizedParam = normalizeCategory(category);
  
  const filteredProducts = products.filter((product) => {
    return normalizeCategory(product.category[0]).includes(normalizedParam);
  });

  useEffect(() => {
    const random = gradients[Math.floor(Math.random() * gradients.length)];
    setBgGradient(random);
  }, [category]);

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${bgGradient} px-4 py-12 transition-all duration-500`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent tracking-wide">
            {category.replace(/-/g, " ")}
          </h1>
          <p className="mt-3 text-gray-600 text-lg italic">
            Hand-picked selections just for you.
          </p>
          <div className="w-20 h-1 bg-indigo-500 mt-4 mx-auto rounded-full"></div>
        </div>

        {/* Product Grid Panel */}
        <div className="bg-white/60 backdrop-blur-lg p-6 rounded-3xl shadow-lg">
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts && filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500 text-lg">
                No products available in this category.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryProducts;
