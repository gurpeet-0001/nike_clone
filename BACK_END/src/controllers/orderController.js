import Order from "../models/orderModel.js";


export const createOrder = async (req, res) => {
  try {
    const { user, address, city, pinCode, products, totalAmount } = req.body;
console.log(req.body);

    // ✅ Validation
    if (products.length === 0) {
      return res.status(400).json({ message: "Invalid order data" });
    }

    if (!address || !city || !pinCode) {
      return res.status(400).json({ message: "Address is required" });
    }

    if (!totalAmount) {
      return res.status(400).json({ message: "Total amount missing" });
    }

    // ✅ Create order directly
    const order = await Order.create({
      user,
      products,
      totalAmount,
      address,
      city,
      pinCode,
      status: "pending",
    });

    res.status(201).json(order);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user")
      .populate("products.product");

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order)
      return res.status(404).json({ message: "Order not found" });

    res.status(200).json(order);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const updateOrderStatus = async (req, res) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
       req.body ,
      { new: true }
    );

    if (!updatedOrder)
      return res.status(404).json({ message: "Order not found" });

    res.status(200).json(updatedOrder);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


export const deleteOrder = async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);

    if (!deletedOrder)
      return res.status(404).json({ message: "Order not found" });

    res.status(200).json({ message: "Order deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserOrders = async (req, res) => {
  try {

    const orders = await Order.find({ user: req.params.id })
      .populate("products.product")
      .sort({ createdAt: -1 });
console.log(orders);

    res.status(200).json(orders);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};