import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';
import categories from '../../assets/categories';

function AddProducts() {
  const { axios, products, setproducts } = useAppContext();
  const [formData, setFormData] = useState({
    productName: '',
    productDescription: '',
    category: '',
    price: '',
    offerPrice: '',
    image: null,
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const dataToSend = {
        productName: formData.productName,
        productDescription: formData.productDescription,
        category: formData.category,
        price: Number(formData.price),
        offerPrice: Number(formData.offerPrice),
      };
      const form = new FormData();
      form.append('productData', JSON.stringify(dataToSend));
      if (formData.image) {
        form.append('images', formData.image);
      }
      const res = await axios.post('/api/product/add', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      if (res.data.success) {
        toast.success('Product added successfully!');
        setproducts([
          ...products,
          {
            ...dataToSend,
            image: imagePreview ? [imagePreview] : [],
          },
        ]);
        setFormData({
          productName: '',
          productDescription: '',
          category: '',
          price: '',
          offerPrice: '',
          image: null,
        });
        setImagePreview(null);
      } else {
        toast.error(res.data.message || 'Failed to add product');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Failed to add product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-10 px-6 bg-white flex justify-start">
      <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-lg">
        {/* Product Image Upload */}
        <div>
          <p className="text-base font-medium">Product Image</p>
          <label htmlFor="image" className="cursor-pointer inline-block mt-2">
            <input
              accept="image/*"
              type="file"
              id="image"
              hidden
              onChange={handleFileChange}
            />
            <img
              className="w-24 h-24 object-cover rounded border border-gray-300"
              src={
                imagePreview ||
                'https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/e-commerce/uploadArea.png'
              }
              alt="Upload"
            />
          </label>
        </div>
        {/* Product Name */}
        <div className="flex flex-col gap-1">
          <label className="text-base font-medium" htmlFor="productName">
            Product Name
          </label>
          <input
            id="productName"
            type="text"
            value={formData.productName}
            onChange={handleInputChange}
            placeholder="Type here"
            className="outline-none py-2 px-3 rounded border border-gray-500/40 focus:ring-2 focus:ring-indigo-400 transition"
            required
          />
        </div>
        {/* Description */}
        <div className="flex flex-col gap-1">
          <label className="text-base font-medium" htmlFor="productDescription">
            Product Description
          </label>
          <textarea
            id="productDescription"
            rows={4}
            value={formData.productDescription}
            onChange={handleInputChange}
            className="outline-none py-2 px-3 rounded border border-gray-500/40 resize-none focus:ring-2 focus:ring-indigo-400 transition"
            placeholder="Type here"
          />
        </div>
        {/* Category */}
        <div className="flex flex-col gap-1">
          <label className="text-base font-medium" htmlFor="category">
            Category
          </label>
          <select
            id="category"
            value={formData.category}
            onChange={handleInputChange}
            className="outline-none py-2 px-3 rounded border border-gray-500/40 focus:ring-2 focus:ring-indigo-400 transition"
            required
          >
            <option value="">Select Category</option>
            {categories.map((cat, index) => (
              <option key={index} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
        {/* Price and Offer Price */}
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex flex-col gap-1 w-32">
            <label className="text-base font-medium" htmlFor="price">
              Price
            </label>
            <input
              id="price"
              type="number"
              value={formData.price}
              onChange={handleInputChange}
              placeholder="0"
              className="outline-none py-2 px-3 rounded border border-gray-500/40 focus:ring-2 focus:ring-indigo-400 transition"
              required
            />
          </div>
          <div className="flex flex-col gap-1 w-32">
            <label className="text-base font-medium" htmlFor="offerPrice">
              Offer Price
            </label>
            <input
              id="offerPrice"
              type="number"
              value={formData.offerPrice}
              onChange={handleInputChange}
              placeholder="0"
              className="outline-none py-2 px-3 rounded border border-gray-500/40 focus:ring-2 focus:ring-indigo-400 transition"
              required
            />
          </div>
        </div>
        {/* Submit Button */}
        <button
          type="submit"
          className="px-8 py-2.5 bg-indigo-500 text-white font-medium rounded hover:bg-indigo-600 transition"
          disabled={loading}
        >
          {loading ? 'Adding...' : 'ADD'}
        </button>
      </form>
    </div>
  );
}

export default AddProducts;
