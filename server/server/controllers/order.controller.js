import Product from "../models/Product.js";
import Order from "../models/Order.js";


// paid Order COD : /api/order/cod
import mongoose from 'mongoose';

export const placeOrderCOD = async (req, res) => {
  try {
    const { items, address } = req.body;
    const userId = req.userId;

    if (!address || !items || items.length === 0) {
      return res.json({ success: false, message: "Invalid data" });
    }

    // Calculate total amount
    let amount = await items.reduce(async (acc, item) => {
      const product = await Product.findById(item.product);
      return (await acc) + product.offerPrice * item.quantity;
    }, 0);

    amount += Math.floor(amount * 0.02);

    // Convert string IDs to ObjectIds
    const formattedItems = items.map((item) => ({
      product: new mongoose.Types.ObjectId(item.product),
      quantity: item.quantity,
    }));

    const order = await Order.create({
      userId: new mongoose.Types.ObjectId(userId),
      items: formattedItems,
      amount,
      address: new mongoose.Types.ObjectId(address),
      paymentType: "COD",
    });

    res.json({ success: true, message: "Order placed successfully", order });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Get Orders by User Id : /api/order/user
export const getUserOrders = async (req, res) => {
  try {
    const userId = req.userId;
    console.log("Fetching orders for userId:", userId);

    const orders = await Order.find({
      userId,
      $or: [{ paymentType: "COD" }, { isPaid: true }],
    })
      .populate("items.product address")
      .sort({ createdAt: -1 });

    console.log("Found orders:", orders.length);

    res.json({ success: true, orders });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


//  Get All Orders (for seller/ admin) : /api/order/seller
export const getAllOrders = async (req, res)=>{
    try {
        const orders = await Order.find({
            $or: [{paymentType: "COD"}, {isPaid: true}]
        }).populate("items.product address").sort({createdAt: -1});
        res.json({success: true, orders});
    } catch (error) {
        res.json({success: false, message: error.message});
    }
}

// Update Order Status (Seller only)
export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findById(id);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    order.status = status || "Delivered";
    await order.save();

    res.json({ success: true, message: "Order status updated", order });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
