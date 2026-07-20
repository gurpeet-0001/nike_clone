import { useState, useContext } from "react";
import axios from "axios";
import { useCart } from "react-use-cart";
import { authContext } from "../context/authContext";

function Checkout() {
    const { items, cartTotal, emptyCart } = useCart();
    const { auth } = useContext(authContext);
    const [form, setForm] = useState({
        address: "",
        city: "",
        pinCode: "",
        paymentMethod: "cod",
        cardName: "",
        cardNumber: "",
        expiry: "",
        cvv: "",
        bank: "",
        upiId: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // ✅ PLACE ORDER + PAYMENT
    const handlePlaceOrder = async () => {
        try {
            // 1️⃣ Create Order
            const orderRes = await axios.post(
                "http://localhost:4000/order/create",
                {
                    user: auth,
                    products: items.map((item) => ({
                        product: item.id,
                        quantity: item.quantity,
                        price: item.price,
                    })),
                    totalAmount: cartTotal,
                    address: form.address,
                    city: form.city,
                    pinCode: form.pinCode,
                }
            );

            const orderId = orderRes.data._id;

            // 2️⃣ Create Payment
            await axios.post("http://localhost:4000/payment/create", {
                order: orderId,
                user: auth,
                amount: cartTotal,
                paymentMethod: form.paymentMethod,
                status:
                    form.paymentMethod === "cod"
                        ? "pending"
                        : "paid",
            });

            alert("Order placed successfully 🎉");
            emptyCart();
            window.location.href = "/profile";

        } catch (err) {
            console.error(err.response?.data || err.message);
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6">

            <h2 className="text-3xl font-bold mb-6">Checkout</h2>

            {/* Address */}
            <div className="bg-white p-6 rounded-lg shadow mb-6">
                <h3 className="text-xl mb-4 font-semibold">Shipping Address</h3>

                <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    onChange={handleChange}
                    className="w-full p-2 border mb-3 rounded"
                />
                <input
                    type="text"
                    name="city"
                    placeholder="City"
                    onChange={handleChange}
                    className="w-full p-2 border mb-3 rounded"
                />
                <input
                    type="text"
                    name="pinCode"
                    placeholder="Pin Code"
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                />
            </div>

            {/* Payment */}
            <div className="bg-white p-6 rounded-lg shadow mb-6">
                <h3 className="text-xl mb-4 font-semibold">Payment Method</h3>

                <select
                    name="paymentMethod"
                    onChange={handleChange}
                    className="w-full p-2 border rounded mb-4"
                >
                    <option value="cod">Cash on Delivery</option>
                    <option value="credit_card">Credit Card</option>
                    <option value="upi">UPI</option>
                </select>

                {/* COD */}
                {form.paymentMethod === "cod" && (
                    <p className="text-green-600">
                        Pay when product is delivered 🚚
                    </p>
                )}

                {/* Card */}
                {form.paymentMethod === "credit_card" && (
                    <div className="space-y-3">

                        <input
                            type="text"
                            name="cardName"
                            placeholder="Card Holder Name"
                            onChange={handleChange}
                            className="w-full p-2 border rounded"
                        />

                        <input
                            type="text"
                            name="cardNumber"
                            placeholder="Card Number (1234 5678 9012 3456)"
                            maxLength={16}
                            onChange={handleChange}
                            className="w-full p-2 border rounded"
                        />

                        <div className="flex gap-3">
                            <input
                                type="text"
                                name="expiry"
                                placeholder="MM/YY"
                                onChange={handleChange}
                                className="w-1/2 p-2 border rounded"
                            />

                            <input
                                type="password"
                                name="cvv"
                                placeholder="CVV"
                                maxLength={3}
                                onChange={handleChange}
                                className="w-1/2 p-2 border rounded"
                            />
                        </div>

                        <input
                            type="text"
                            name="bank"
                            placeholder="Bank Name"
                            onChange={handleChange}
                            className="w-full p-2 border rounded"
                        />

                    </div>
                )}

                {/* UPI */}
                {form.paymentMethod === "upi" && (
                    <input
                        type="text"
                        name="upiId"
                        placeholder="Enter UPI ID (example@upi)"
                        onChange={handleChange}
                        className="w-full p-2 border rounded"
                    />
                )}
            </div>

            {/* Summary */}
            <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-xl mb-4 font-semibold">Order Summary</h3>

                <p className="mb-2">Items: {items.length}</p>
                <p className="mb-4 font-bold">Total: ₹{cartTotal}</p>

                <button
                    onClick={handlePlaceOrder}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg"
                >
                    Place Order
                </button>
            </div>
        </div>
    );
}

export default Checkout;