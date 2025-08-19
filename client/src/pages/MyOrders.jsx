import React, { useEffect, useState } from 'react';
import { useAppContext } from '../context/AppContext';

const MyOrders = () => {
  const { user, axios } = useAppContext();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user || !user._id) {
        setLoading(false);
        setError('Please login to view your orders.');
        return;
      }
      try {
        setLoading(true);
        setError('');
        const res = await axios.get('/api/order/user');
        if (res.data.success && Array.isArray(res.data.orders)) {
          setOrders(res.data.orders);
        } else {
          setError(res.data.message || 'Failed to fetch orders.');
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch orders.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user, axios]);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <h1 className="text-4xl font-bold text-indigo-700 text-center mb-10">My Orders</h1>
      {loading ? (
        <div className="text-center text-gray-500">Loading your orders...</div>
      ) : error ? (
        <div className="bg-white rounded-xl shadow p-6 text-center text-red-500 text-lg max-w-md mx-auto">{error}</div>
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-6 text-center text-gray-600 text-lg max-w-md mx-auto">
          You have no orders yet.
        </div>
      ) : (
        <div className="max-w-4xl mx-auto grid gap-6">
          {orders.map((order) => (
            <div key={order._id} className="bg-white shadow-md rounded-xl p-6">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-xl font-semibold text-gray-800">Order #{order._id}</h2>
                <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                  order.status === 'Delivered' ? 'bg-green-100 text-green-600' :
                  order.status === 'Shipped' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-gray-200 text-gray-600'
                }`}>
                  {order.status}
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-2">Placed on {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : ''}</p>
              {/* Delivery Address */}
              {order.address && typeof order.address === 'object' ? (
                <div className="mb-4 text-gray-600 text-sm bg-gray-50 rounded p-3">
                  <div className="font-semibold text-indigo-700 mb-1">Delivery Address:</div>
                  <div>{order.address.firstName} {order.address.lastName}</div>
                  <div>{order.address.street}, {order.address.city}, {order.address.state}, {order.address.zipcode}, {order.address.country}</div>
                  <div>Email: {order.address.email} | Phone: {order.address.phone}</div>
                </div>
              ) : null}
              <ul className="mb-4 text-gray-700 divide-y">
                {order.items && order.items.length > 0 ? order.items.map((item, index) => (
                  <li key={index} className="flex items-center gap-4 py-2">
                    {/* Product Image */}
                    {item.product?.image && item.product.image[0] && (
                      <img src={item.product.image[0]} alt={item.product?.name || 'Product'} className="w-12 h-12 object-cover rounded border" />
                    )}
                    <div className="flex-1">
                      <div className="font-medium">{item.product?.name || item.name || 'Product'}</div>
                      <div className="text-xs text-gray-500">Qty: {item.quantity || item.qty}</div>
                    </div>
                  </li>
                )) : (
                  <li className="text-gray-400">No items</li>
                )}
              </ul>
              <div className="text-right font-semibold text-indigo-700">Total: ₹{order.amount || order.total || 'N/A'}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
