import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./conefigs/db.js";
import "dotenv/config";

import userRoutes from "./routes/user.routes.js";
import sellerRouter from "./routes/seller.routes.js";
import connectCloudinary from "./conefigs/cloudinary.js";
import productRouter from "./routes/product.routes.js";
import cartRouter from "./routes/cart.routes.js";
import addressRouter from "./routes/address.routes.js";
import orderRouter from "./routes/order.routes.js";

const app = express();
const port = process.env.PORT || 5000;

const allowedOrigins = ["http://localhost:5173"];

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

// Routes
app.use("/api/user", userRoutes);
app.use("/api/seller", sellerRouter);
app.use("/api/product", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/address", addressRouter);
app.use("/api/order", orderRouter);

app.get("/", (req, res) => {
  res.send("✅ Server is running!");
});

const startServer = async () => {
  try {
    await connectDB();
    await connectCloudinary();
    app.listen(port, () => {
      console.log(`🚀 Server running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error("❌ Server startup failed:", error);
    process.exit(1);
  }
};

startServer();
