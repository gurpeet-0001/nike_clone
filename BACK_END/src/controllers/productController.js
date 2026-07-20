import Product from "../models/productModel.js";

export const createProduct = async (req, res) => {
  try {
    const { name, category, price, description, weight, unit, images, isAvailable } = req.body;
// console.log(req.body);

    // Validate required fields
    if (!name || !category || price === undefined) {
      return res.status(400).json({
        success: false,
        message: "Name, category and price are required"
      });
    }

    const product = new Product({
      name,
      category,
      description,
      price,
      weight,
      unit,
      images: images,
      isAvailable
    });

    await product.save();

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product
    });

  } catch (error) {
    // console.log(error);
    
    res.status(500).json({
      success: false,
      message: "Error creating product",
      error: error.message
    });
  }
};


export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()

   
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Product not found" });

    const obj = product.toObject();
    if (!Array.isArray(obj.images)) {
      obj.images = obj.images ? [obj.images] : [];
    }

    res.status(200).json(obj);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getProductBycategoryId = async (req, res) => {
  try {
    const product = await Product.find({ category: req.params.catName });
    console.log(product);
    
    if (product.length === 0)
      return res.status(404).json({ message: "Product not found" });

  
    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateProduct = async (req, res) => {
  try {

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { returnDocument: "after" }
    );

    if (!product) {
      return res.status(404).json({
        success:false,
        message:"Product not found"
      });
    }

    res.status(200).json({
      success:true,
      message:"Product updated successfully",
      data:product
    });

  } catch (error) {

    res.status(500).json({
      success:false,
      message:"Error updating product",
      error:error.message
    });

  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};