import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name:{type: String,require: true},
    description:{type: Array,require: true},
    price:{type: Number,require: true},
    offerPrice:{type: Number,require: true},
    image:{type: Array,require: true},
    category:{type: Array,require: true},
    inStock:{type: Boolean,require: true},
},{timestamps: true})

const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

export default Product;