import React, { useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

function ProductsList() {
  const { products, setproducts, axios } = useAppContext();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('/api/product/list');
        if (res.data.success) {
          setproducts(prev => {
            const backendData = res.data.products;
            const onlyNew = backendData.filter(
              np => !prev.some(pp => (pp._id || pp._tempId) === np._id)
            );

            if (onlyNew.length > 0) {
              toast.success(`${onlyNew.length} new product${onlyNew.length > 1 ? 's' : ''} loaded`);
            }

            return [...onlyNew, ...prev];
          });
        }
      } catch (error) {
        console.error('Failed to fetch products:', error.message);
        toast.error('Failed to fetch products');
      }
    };

    fetchProducts();
  }, [axios, setproducts]);

  const handleStockChange = async (id, newStatus) => {
    try {
      const res = await axios.post('/api/product/stock', { id, inStock: newStatus });

      if (res.data.success) {
        setproducts(prev =>
          prev.map(p => (p._id === id ? { ...p, inStock: newStatus } : p))
        );
        toast.success(newStatus ? 'Product is now in stock' : 'Product is now out of stock');
      } else {
        toast.error(res.data.message || 'Failed to update stock');
      }
    } catch (err) {
      toast.error('Error updating stock');
      console.log(err.message);
    }
  };

  return (
    <div className="flex-1 py-10 px-4 md:px-10 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">All Products</h2>

      <div className="overflow-x-auto rounded-xl shadow border border-gray-200 bg-white">
        <table className="w-full min-w-[640px]">
          <thead className="bg-gray-100 text-gray-700 text-sm uppercase tracking-wider">
            <tr>
              <th className="text-left px-6 py-4">Product</th>
              <th className="text-left px-6 py-4">Category</th>
              <th className="text-left px-6 py-4 hidden md:table-cell">Selling Price</th>
              <th className="text-left px-6 py-4">In Stock</th>
            </tr>
          </thead>
          <tbody className="text-sm text-gray-600">
            {products && products.length > 0 ? (
              products.map((product, index) => (
                <tr
                  key={product._id || product._tempId || index}
                  className={`border-t border-gray-100 hover:bg-gray-50 transition duration-150 ${
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                  }`}
                >
                  <td className="px-6 py-4 flex items-center gap-4">
                    <img
                      src={product.image && product.image[0] ? product.image[0] : 'https://via.placeholder.com/64'}
                      alt={product.productName}
                      className="w-16 h-16 object-cover rounded-lg shadow-sm border"
                    />
                    <span className="font-medium text-gray-800 truncate">{product.productName}</span>
                  </td>
                  <td className="px-6 py-4">{product.category}</td>
                  <td className="px-6 py-4 hidden md:table-cell">${product.offerPrice}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <label className="inline-flex relative items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={product.inStock}
                          onChange={() => handleStockChange(product._id, !product.inStock)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 rounded-full peer peer-checked:bg-blue-600 transition-all duration-300"></div>
                        <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full shadow-md transform peer-checked:translate-x-5 transition-transform duration-300 ease-in-out"></div>
                      </label>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center px-6 py-8 text-gray-500">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProductsList;
