import Payment from "../models/paymentModel.js";

export const createPayment = async (req, res) => {
  try {
    const { order, user, amount, paymentMethod } = req.body;

    if (!order || !user || amount == null || !paymentMethod) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    if (amount < 0) {
      return res.status(400).json({
        message: "Amount must be a non-negative number",
      });
    }

    const payment = await Payment.create({
      order,
      user,
      amount,
      paymentMethod,
      status:"success"
    });

    res.status(201).json({
      message: "Payment created successfully",
      payment,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating payment",
      error: error.message,
    });
  }
};


export const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find();

    res.status(200).json(payments);

  } catch (error) {
    res.status(500).json({
      message: 'Error fetching payments',
      error: error.message
    });
  }
};


export const getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);

    if (!payment) {
      return res.status(404).json({
        message: 'Payment not found'
      });
    }

    res.status(200).json(payment);

  } catch (error) {
    res.status(500).json({
      message: 'Error fetching payment',
      error: error.message
    });
  }
};


export const updatePaymentStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        message: 'Status is required'
      });
    }

    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!payment) {
      return res.status(404).json({
        message: 'Payment not found'
      });
    }

    res.status(200).json({
      message: 'Payment status updated',
      payment
    });

  } catch (error) {
    res.status(500).json({
      message: 'Error updating payment',
      error: error.message
    });
  }
};


export const deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndDelete(req.params.id);

    if (!payment) {
      return res.status(404).json({
        message: 'Payment not found'
      });
    }

    res.status(200).json({
      message: 'Payment deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      message: 'Error deleting payment',
      error: error.message
    });
  }
};