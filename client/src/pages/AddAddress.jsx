import React, { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import deliveryIllustration from '../assets/delivery_illustration.png';
import { toast } from 'react-toastify';

const AddAddress = () => {
  const navigate = useNavigate();
  const { user, axios } = useAppContext();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    email: '',
    phone: '',
    street: '',
    landmark: '',
    city: '',
    state: '',
    pincode: '',
    country: '',
    addressType: '',
    isDefault: false,
  });
  const [addresses, setAddresses] = useState([]);

  // Fetch addresses for the user
  const fetchAddresses = async () => {
    if (!user || !user._id) return;
    try {
      const res = await axios.post('/api/address/get', { userId: user._id });
      if (res.data.success && Array.isArray(res.data.address)) {
        setAddresses(res.data.address);
      }
    } catch (err) {
      // Optionally handle error
    }
  };

  useEffect(() => {
    if (!user) {
      toast.error('Please login to continue');
    } else {
      fetchAddresses();
    }
  }, [user]);

  const handleChange = useCallback((e) => {
    const { name, type, value, checked } = e.target;
    setForm((prevForm) => ({
      ...prevForm,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (!user || !user._id) {
        throw new Error('You must be logged in to add an address.');
      }
      // Map form fields to backend schema
      const addressPayload = {
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        street: form.street,
        city: form.city,
        state: form.state,
        zipcode: form.pincode, // pincode from form, backend expects zipcode
        country: form.country,  // country from form, backend expects contry (typo in backend)
        phone: form.phone,
        userId: user._id,
      };
      const res = await axios.post('/api/address/add', {
        address: addressPayload,
        userId: user._id,
      });
      if (res.data.success) {
        setForm({
          firstName: '',
          middleName: '',
          lastName: '',
          email: '',
          phone: '',
          street: '',
          landmark: '',
          city: '',
          state: '',
          pincode: '',
          country: '',
          addressType: '',
          isDefault: false,
        });
        await fetchAddresses();
        navigate(`/cart?addressSaved=1&selectedAddressId=${res.data.addressId}`);
      } else {
        toast.error(res.data.message || 'Failed to add address');
      }
    } catch (error) {
      toast.error(error.message || 'Error saving address');
    } finally {
      setSaving(false);
    }
  };

  if (!user) {
    return null; // Don't render form if not logged in
  }

  const {
    firstName,
    middleName,
    lastName,
    email,
    phone,
    street,
    landmark,
    city,
    state,
    pincode,
    country,
    addressType,
    isDefault,
  } = form;

  return (
    <div className="w-full flex flex-row min-h-screen">
      <div className="w-1/2 flex items-center justify-center min-h-screen bg-gray-50">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-lg">
          <h2 className="text-3xl font-extrabold mb-6 text-indigo-700 tracking-tight">Add Address</h2>
          <form className="space-y-5" onSubmit={handleSave}>
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-semibold mb-1 text-gray-700">First Name</label>
                <input name="firstName" value={firstName} onChange={handleChange} required placeholder="First Name" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition" />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-semibold mb-1 text-gray-700">Middle Name</label>
                <input name="middleName" value={middleName} onChange={handleChange} placeholder="Middle Name" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition" />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-semibold mb-1 text-gray-700">Last Name</label>
                <input name="lastName" value={lastName} onChange={handleChange} required placeholder="Last Name" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition" />
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-semibold mb-1 text-gray-700">Email</label>
                <input name="email" value={email} onChange={handleChange} required type="email" placeholder="Email" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition" />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-semibold mb-1 text-gray-700">Phone Number</label>
                <input name="phone" value={phone} onChange={handleChange} required type="tel" placeholder="Phone Number" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1 text-gray-700">Street Address / House No.</label>
              <input name="street" value={street} onChange={handleChange} required placeholder="Street Address / House No." className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1 text-gray-700">Landmark</label>
              <input name="landmark" value={landmark} onChange={handleChange} placeholder="Landmark" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition" />
            </div>
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-semibold mb-1 text-gray-700">City</label>
                <input name="city" value={city} onChange={handleChange} required placeholder="City" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition" />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-semibold mb-1 text-gray-700">State</label>
                <input name="state" value={state} onChange={handleChange} required placeholder="State" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition" />
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-semibold mb-1 text-gray-700">Pincode / ZIP</label>
                <input name="pincode" value={pincode} onChange={handleChange} required placeholder="Pincode / ZIP" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition" />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-semibold mb-1 text-gray-700">Country</label>
                <input name="country" value={country} onChange={handleChange} required placeholder="Country" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition" />
              </div>
            </div>
            <div className="flex gap-4 items-center">
              <div className="flex-1">
                <label className="block text-sm font-semibold mb-1 text-gray-700">Address Type</label>
                <select name="addressType" value={addressType} onChange={handleChange} required className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition">
                  <option value="">Address Type</option>
                  <option value="Home">Home</option>
                  <option value="Work">Work</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <label className="flex items-center gap-2 mt-6">
                <input type="checkbox" name="isDefault" checked={isDefault} onChange={handleChange} />
                <span className="text-gray-700">Default Address?</span>
              </label>
            </div>
            <button className="bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white px-8 py-3 rounded-xl font-bold w-full text-lg shadow-lg transition-all duration-200" type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save Address'}</button>
          </form>
        </div>
      </div>
      <div className="w-1/2 h-screen">
        <img src={deliveryIllustration} alt="Delivery Illustration" className="w-full h-full object-cover" />
      </div>
      {/* After the form, show the list of addresses */}
      {addresses.length > 0 && (
        <div className="mt-10">
          <h3 className="text-xl font-bold mb-4 text-indigo-700">Your Saved Addresses</h3>
          <ul className="space-y-4">
            {addresses.map(addr => (
              <li key={addr._id} className="border rounded-lg p-4 bg-gray-50">
                <div><b>{addr.firstName} {addr.lastName}</b></div>
                <div>{addr.street}, {addr.city}, {addr.state}, {addr.zipcode}, {addr.contry}</div>
                <div>Email: {addr.email} | Phone: {addr.phone}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default AddAddress;
