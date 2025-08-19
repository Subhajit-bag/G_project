import express from "express";
import { uplod } from "../conefigs/multer.js";
import authSeller from "../middlewares/authSeller.js";
import {
  addProduct,
  changeStock,
  productById,
  productList,
  productByCategory,
} from "../controllers/product.controller.js";

const productRouter = express.Router();

productRouter.post("/add", uplod.array(["images"]), authSeller, addProduct);
productRouter.get("/list", productList);
productRouter.get("/category", productByCategory);
productRouter.get("/id", productById);
productRouter.post("/stock", authSeller, changeStock);

export default productRouter;
