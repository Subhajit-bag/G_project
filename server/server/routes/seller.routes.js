import express from 'express';
import {
  loginSeller,
  logoutSeller,
  getSellerProfile,
} from '../controllers/seller.controller.js';
import authSeller from '../middlewares/authSeller.js';

const sellerRouter = express.Router();

// Seller Routes
sellerRouter.post('/login', loginSeller);
sellerRouter.post('/logout', logoutSeller);
sellerRouter.get('/profile', authSeller, getSellerProfile);

// ✅ Add this route to fix 404 error
sellerRouter.get('/is-auth', authSeller, (req, res) => {
  res.json({ success: true, message: "Seller is authenticated" });
});

export default sellerRouter;
