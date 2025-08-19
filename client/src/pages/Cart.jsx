import React from 'react';
import { useAppContext } from '../context/AppContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const markerIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: 'https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png',
  shadowSize: [41, 41],
});

function MapModal({ open, onClose, onSelect, initialPosition }) {
  const [position, setPosition] = React.useState(initialPosition || [40.7128, -74.006]);
  const [address, setAddress] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const mapRef = React.useRef();

  React.useEffect(() => {
    if (open && initialPosition) {
      setPosition(initialPosition);
      setAddress('');
    }
  }, [open, initialPosition]);

  function LocationMarker() {
    useMapEvents({
      click(e) {
        const { lat, lng } = e.latlng;
        setPosition([lat, lng]);
        fetchAddress(lat, lng);
      },
    });
    return position ? <Marker position={position} icon={markerIcon} /> : null;
  }

  const fetchAddress = (lat, lon) => {
    setAddress('');
    setLoading(true);
    fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`)
      .then(res => res.json())
      .then(data => {
        setAddress(data.display_name || 'Unknown location');
        setLoading(false);
      })
      .catch(err => {
        setAddress('Address fetch failed');
        setLoading(false);
      });
  };

  const handleUseMyLocation = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setPosition([latitude, longitude]);
          fetchAddress(latitude, longitude);
          if (mapRef.current) {
            mapRef.current.setView([latitude, longitude], 13);
          }
        },
        (err) => {
          setLoading(false);
          alert('Location access denied or unavailable.');
        }
      );
    } else {
      alert('Geolocation is not supported by your browser.');
    }
  };

  React.useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg p-4 w-full max-w-lg relative">
        <button className="absolute top-2 right-2 text-gray-500 hover:text-gray-700" onClick={onClose}>
          &times;
        </button>
        <h2 className="text-lg font-semibold mb-2">Pick Address on Map</h2>
        <div className="h-64 w-full rounded overflow-hidden mb-2">
          <MapContainer
            center={position}
            zoom={13}
            style={{ height: '100%', width: '100%' }}
            scrollWheelZoom={true}
            whenCreated={(mapInstance) => { mapRef.current = mapInstance; }}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <LocationMarker />
          </MapContainer>
        </div>
        <div className="flex justify-between items-center mb-2 text-sm">
          <span>
            {loading ? 'Fetching address...' :
              address ? <span className="text-green-700">{address}</span> :
              'Click on the map to pin your address.'}
          </span>
          <button
            className="bg-gray-200 text-sm text-gray-800 px-2 py-1 rounded hover:bg-gray-300"
            onClick={handleUseMyLocation}
          >
            Use My Location
          </button>
        </div>
        <button
          className="bg-indigo-500 text-white px-4 py-2 rounded w-full disabled:opacity-50"
          disabled={!address || loading}
          onClick={() => { onSelect(address, position); onClose(); }}
        >
          Save Address
        </button>
      </div>
    </div>
  );
}

const Cart = () => {
  const { cartItems, products, currency, addToCart, removeFromCart, setCartItems, user, axios } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();
  const [showMapModal, setShowMapModal] = React.useState(false);
  const [paymentMethod, setPaymentMethod] = React.useState('COD');
  const [orderStatus, setOrderStatus] = React.useState({ loading: false, success: false, error: '' });
  const [addresses, setAddresses] = React.useState([]);
  const [selectedAddressId, setSelectedAddressId] = React.useState(null);

  // Fetch addresses for the user
  const fetchAddresses = async () => {
    if (!user || !user._id) return;
    try {
      const res = await axios.post('/api/address/get', { userId: user._id });
      if (res.data.success && Array.isArray(res.data.address)) {
        setAddresses(res.data.address);
        if (res.data.address.length > 0) {
          setSelectedAddressId(res.data.address[0]._id);
        }
      }
    } catch (err) {
      // Optionally handle error
    }
  };

  React.useEffect(() => {
    if (user) {
      fetchAddresses();
    }
  }, [user]);

  React.useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('addressSaved')) {
      toast.success('Address saved successfully!');
      // Remove the param from the URL
      params.delete('addressSaved');
      window.history.replaceState({}, '', location.pathname + (params.toString() ? '?' + params.toString() : ''));
    }
    // Pre-select the address if selectedAddressId is present
    const selectedId = params.get('selectedAddressId');
    if (selectedId && addresses.some(a => a._id === selectedId)) {
      setSelectedAddressId(selectedId);
      params.delete('selectedAddressId');
      window.history.replaceState({}, '', location.pathname + (params.toString() ? '?' + params.toString() : ''));
    }
  }, [location, addresses]);

  const cartProductList = Object.keys(cartItems)
    .map(id => {
      const product = products.find(p => p._id === id);
      if (!product) return null;
      const quantity = cartItems[id];
      return {
        ...product,
        quantity,
        total: product.offerPrice * quantity,
      };
    })
    .filter(Boolean);

  const cartTotal = cartProductList.reduce((sum, item) => sum + item.total, 0);
  const shippingFee = 0;
  const tax = cartTotal * 0.02;
  const finalTotal = cartTotal + shippingFee + tax;

  const handlePlaceOrder = async () => {
    if (!user) {
      toast.error('Please login to continue');
      setOrderStatus({ loading: false, success: false, error: 'Please login to place an order.' });
      return;
    }
    if (!selectedAddressId) {
      setOrderStatus({ loading: false, success: false, error: 'Please select a delivery address.' });
      toast.error('Please select a delivery address.');
      return;
    }
    if (!paymentMethod) {
      setOrderStatus({ loading: false, success: false, error: 'Please select a payment method.' });
      return;
    }
    setOrderStatus({ loading: true, success: false, error: '' });
    try {
      // Prepare order items
      const items = cartProductList.map(item => ({
        product: item._id,
        quantity: item.quantity,
      }));
      // Send order to backend
      const res = await axios.post('/api/order/cod', {
        userId: user._id,
        items,
        address: selectedAddressId,
      });
      if (res.data.success) {
        setOrderStatus({ loading: false, success: true, error: '' });
        setCartItems && setCartItems({});
        toast.success('Order placed successfully!');
        setTimeout(() => {
          window.location.replace('/products');
        }, 1500); // 1.5 seconds delay for toast
      } else {
        setOrderStatus({ loading: false, success: false, error: res.data.message || 'Failed to place order.' });
        toast.error(res.data.message || 'Failed to place order.');
      }
    } catch (error) {
      setOrderStatus({ loading: false, success: false, error: error.message || 'Failed to place order.' });
      toast.error(error.message || 'Failed to place order.');
    }
  };

  const openGoogleMapsAtUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          const url = `https://www.google.com/maps?q=${latitude},${longitude}&z=15`;
          window.open(url, '_blank');
        },
        () => {
          alert('Location access denied.');
        }
      );
    } else {
      alert('Geolocation not supported.');
    }
  };

  // Geocode address to coordinates
  const geocodeAddress = async (address) => {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`;
    const res = await fetch(url);
    const data = await res.json();
    if (data && data.length > 0) {
      return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
    }
    return null;
  };

  if (cartProductList.length === 0) {
    return (
      <div className="max-w-2xl mx-auto py-12 px-4 text-center">
        <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
        <button
          onClick={() => navigate('/products')}
          className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold"
        >
          Shop Now
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <div className="flex gap-8">
        {/* Left Sidebar */}
        <div className="w-64 flex-shrink-0">
          <div className="bg-white rounded-lg shadow p-6 sticky top-4">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <button
              onClick={() => navigate('/products')}
              className="w-full bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-3 rounded-lg font-semibold"
            >
              Continue Shopping
            </button>
          </div>
        </div>
        {/* Cart Content */}
        <div className="flex-1">
          <h2 className="text-3xl font-bold mb-8">Your Cart</h2>
          <div className="space-y-6">
            {cartProductList.map(item => (
              <div key={item._id} className="flex items-center justify-between bg-white rounded-lg shadow p-4">
                <div className="flex items-center gap-4">
                  <img src={item.image[0]} alt={item.name} className="w-16 h-16 object-contain rounded" />
                  <div>
                    <div className="font-semibold">{item.name}</div>
                    <div className="text-gray-500 text-sm">{currency}{item.offerPrice} each</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                  >-</button>
                  <span className="font-semibold">{item.quantity}</span>
                  <button
                    onClick={() => addToCart(item._id)}
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
                  >+</button>
                </div>
                <div className="font-bold text-indigo-600 min-w-[80px] text-right">
                  {currency}{(item.total).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-right text-2xl font-bold">
            Total: <span className="text-indigo-600">{currency}{cartTotal.toFixed(2)}</span>
          </div>
        </div>
        {/* Order Summary */}
        <div className="w-80 flex-shrink-0">
          <div className="bg-gray-100/40 p-5 border border-gray-300/70 rounded-lg sticky top-4">
            <h2 className="text-xl font-medium mb-4">Order Summary</h2>
            <hr className="border-gray-300 mb-4" />
            <div className="mb-6">
              <p className="text-sm font-medium uppercase">Delivery Address</p>
              {addresses.length > 0 ? (
                <>
                  <div className="space-y-2 mt-2">
                    {addresses.map(addr => (
                      <label key={addr._id} className="flex items-start gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="deliveryAddress"
                          value={addr._id}
                          checked={selectedAddressId === addr._id}
                          onChange={() => setSelectedAddressId(addr._id)}
                          className="mt-1"
                        />
                        <span>
                          <b>{addr.firstName} {addr.lastName}</b><br/>
                          {addr.street}, {addr.city}, {addr.state}, {addr.zipcode}, {addr.contry}<br/>
                          Email: {addr.email} | Phone: {addr.phone}
                        </span>
                      </label>
                    ))}
                  </div>
                  {/* Selected Address Summary */}
                  {selectedAddressId && (
                    <div className="mt-4 p-4 bg-white rounded shadow border">
                      <h4 className="font-bold mb-2 text-indigo-700">Selected Delivery Address</h4>
                      {(() => {
                        const addr = addresses.find(a => a._id === selectedAddressId);
                        if (!addr) return null;
                        return (
                          <div>
                            <div><b>{addr.firstName} {addr.lastName}</b></div>
                            <div>{addr.street}, {addr.city}, {addr.state}, {addr.zipcode}, {addr.contry}</div>
                            <div>Email: {addr.email} | Phone: {addr.phone}</div>
                          </div>
                        );
                      })()}
                    </div>
                  )}
                  <button
                    className="mt-4 bg-indigo-500 hover:bg-indigo-600 text-white text-sm px-4 py-2 rounded"
                    onClick={() => {
                      if (!user) { toast.error('Please login to continue'); return; }
                      navigate('/add-address');
                    }}
                  >
                    Add New Address
                  </button>
                </>
              ) : (
                <button
                  className="bg-indigo-500 hover:bg-indigo-600 text-white text-sm px-4 py-2 rounded mt-2"
                  onClick={() => {
                    if (!user) { toast.error('Please login to continue'); return; }
                    navigate('/add-address');
                  }}
                >
                  Add Address
                </button>
              )}
            </div>
            <p className="text-sm font-medium uppercase mt-6">Payment Method</p>
            <select
              className="w-full border border-gray-300 bg-white px-3 py-2 mt-2 rounded"
              value={paymentMethod}
              onChange={e => setPaymentMethod(e.target.value)}
            >
              <option value="COD">Cash On Delivery</option>
              <option value="Online">Online Payment</option>
            </select>
            <hr className="border-gray-300 mt-6" />
            <div className="text-gray-500 mt-4 space-y-2">
              <p className="flex justify-between">
                <span>Price</span><span>{currency}{cartTotal.toFixed(2)}</span>
              </p>
              <p className="flex justify-between">
                <span>Shipping Fee</span><span className="text-green-600">Free</span>
              </p>
              <p className="flex justify-between">
                <span>Tax (2%)</span><span>{currency}{tax.toFixed(2)}</span>
              </p>
              <p className="flex justify-between text-lg font-medium mt-3">
                <span>Total Amount:</span><span>{currency}{finalTotal.toFixed(2)}</span>
              </p>
            </div>
            {orderStatus.error && (
              <div className="mt-4 text-red-500 text-sm text-center">{orderStatus.error}</div>
            )}
            <button
              className={`w-full py-3 mt-6 bg-indigo-500 text-white font-medium hover:bg-indigo-600 rounded ${orderStatus.loading ? 'opacity-60 cursor-not-allowed' : ''}`}
              onClick={handlePlaceOrder}
              disabled={orderStatus.loading}
            >
              {orderStatus.loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
