import mongoose from "mongoose";
const { Schema } = mongoose;

const productSchema = new Schema(
  {
    name: {
      type: String,
      required: true
    },

    category: String,

    description: {
      type: String
    },

    price: {
      type: Number,
      required: true
    },

    weight: {
      type: Number   // example: 1
    },

    unit: {
      type: String,
      enum: ["kg", "g", "litre", "ml", "piece", "dozen"]
    },

    images: {
      type: String,
    
    },

    isAvailable: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

export default Product;