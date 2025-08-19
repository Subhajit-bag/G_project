import React, { useEffect, useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import boxIcon from '../../assets/boxIcon.png';

function Orders() {
  const { axios } = useAppContext();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSellerOrders = async () => {
      try {
        const res = await axios.get('/api/order/seller');
        if (res.data.success) {
          setOrders(res.data.orders);
        } else {
          setError(res.data.message || 'Failed to load orders');
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Error fetching orders');
      } finally {
        setLoading(false);
      }
    };

    fetchSellerOrders();
  }, [axios]);

  const handleMarkAsDelivered = async (orderId) => {
    try {
      const res = await axios.put(`/api/order/${orderId}/status`, {
        status: 'Delivered',
      });

      if (res.data.success) {
        // Update status in local state
        setOrders((prevOrders) =>
          prevOrders.map((order) =>
            order._id === orderId ? { ...order, status: 'Delivered' } : order
          )
        );
      }
    } catch (error) {
      alert('Failed to update status');
    }
  };

  return (
    <div className="md:p-10 p-4 space-y-6">
      <h2 className="text-2xl font-bold text-indigo-700">Seller Order Dashboard</h2>

      {loading ? (
        <p className="text-gray-500">Loading orders...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : orders.length === 0 ? (
        <p className="text-gray-500">No orders found.</p>
      ) : (
        orders.map((order, index) => (
          <div
            key={order._id || index}
            className="flex flex-col gap-4 p-5 max-w-5xl rounded-md border border-gray-300 bg-white shadow-md"
          >
            {/* Order ID and Status */}
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-800">Order #{order._id}</h3>
              <span
                className={`text-sm px-3 py-1 rounded-full font-medium ${
                  order.status === 'Delivered'
                    ? 'bg-green-100 text-green-600'
                    : order.status === 'Shipped'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {order.status}
              </span>
            </div>

            {/* Items Ordered */}
            <div className="text-sm text-gray-800">
              <div className="font-semibold mb-1">Items Ordered:</div>
              <div className="grid gap-3">
                {order.items?.length > 0 ? (
                  order.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      {item.product?.image?.[0] ? (
                        <img
                          src={item.product.image[0]}
                          alt={item.product.name}
                          className="w-10 h-10 object-cover rounded border"
                        />
                      ) : (
                        <img
                          src={boxIcon}
                          alt="box icon"
                          className="w-10 h-10 opacity-60"
                        />
                      )}
                      <div>
                        <p className="font-medium">{item.product?.name || 'Product'}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500 italic">No items</p>
                )}
              </div>
            </div>

            {/* Address Info */}
            <div className="text-sm text-gray-700">
              <p className="font-semibold mb-1">Shipping Address:</p>
              <p>{order.address?.firstName} {order.address?.lastName}</p>
              <p>{order.address?.street}, {order.address?.city}, {order.address?.state}, {order.address?.zipcode}, {order.address?.country}</p>
              <p>Phone: {order.address?.phone}</p>
              <p>Email: {order.address?.email}</p>
            </div>

            {/* Payment Info */}
            <div className="flex flex-wrap justify-between items-center gap-4 text-sm font-medium text-gray-800">
              <p>Total Amount: ₹{order.amount}</p>
              <p>Payment Method: {order.paymentType}</p>
              <p>
                Payment:{' '}
                <span className={order.isPaid ? 'text-green-600' : 'text-red-500'}>
                  {order.isPaid ? 'Paid' : 'Pending'}
                </span>
              </p>
              <p>Order Date: {new Date(order.createdAt).toLocaleDateString()}</p>
            </div>

            {/* Mark as Delivered Button */}
            {order.status !== 'Delivered' && (
              <div className="text-right">
                <button
                  onClick={() => handleMarkAsDelivered(order._id)}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm rounded-md"
                >
                  Mark as Delivered
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;
