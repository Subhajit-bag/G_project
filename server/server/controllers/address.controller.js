import Address from "../models/Address.js";

// Add Address: /api/address/add
export const addAddress = async (req, res) => {
  console.log('addAddress called. req.user:', req.user, 'req.body:', req.body);
  try {
    if (!req.user || !req.user._id) {
      console.log('Unauthorized: User not authenticated');
      return res.status(401).json({ success: false, message: "Unauthorized: User not authenticated" });
    }
    const { address } = req.body;
    console.log('Received address:', address);
    if (!address) {
      console.log('Bad Request: Address data is required');
      return res.status(400).json({ success: false, message: "Bad Request: Address data is required" });
    }
    const requiredFields = ['firstName', 'lastName', 'email', 'street', 'city', 'state', 'zipcode', 'country', 'phone'];
    for (const field of requiredFields) {
      if (!address[field]) {
        console.log(`Bad Request: ${field} is required`);
        return res.status(400).json({ success: false, message: `Bad Request: ${field} is required` });
      }
    }
    const userId = req.user._id; // ✅ User ID obtained from auth middleware
    console.log('User ID:', userId);
    const newAddress = await Address.create({ ...address, userId });
    console.log('New address created:', newAddress);
    res.json({
      success: true,
      message: "Address added successfully",
      addressId: newAddress._id
    });
  } catch (error) {
    console.log('Error creating address:', error.message);
    res.json({ success: false, message: error.message });
  }
};

// Get Address: /api/address/get
export const getAddress = async (req, res) => {
  try {
    const userId = req.user._id; // ✅ User ID obtained from auth middleware
    const address = await Address.find({ userId });
    res.json({ success: true, address });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};
