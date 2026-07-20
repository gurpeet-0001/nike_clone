import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { authContext } from "../context/authContext";

function MyOrders() {
  const { auth } = useContext(authContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch Orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(
          `http://localhost:4000/order/user/${auth}`
        );
        setOrders(res.data);
      } catch (err) {
        console.error(err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    if (auth) fetchOrders();
  }, [auth]);

  // ❌ Not logged in
  if (!auth) {
    return (
      <div className="text-center mt-10 text-lg">
        Please login first
      </div>
    );
  }

  // ⏳ Loading
  if (loading) {
    return (
      <div className="text-center mt-10 text-lg">
        Loading orders...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">

      <h2 className="text-3xl font-bold mb-8 text-center">
        My Orders
      </h2>

      {/* No Orders */}
      {orders.length === 0 ? (
        <p className="text-center text-gray-500">
          No orders found
        </p>
      ) : (
        <div className="space-y-6">

          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white p-6 rounded-xl shadow"
            >

              {/* 🔝 Top Section */}
              <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
                <div>
                  <p className="font-semibold text-sm">
                    Order ID: {order._id}
                  </p>
                  <p className="text-gray-500 text-xs">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>

                {/* Status */}
                <span
                  className={`px-3 py-1 rounded-full text-sm capitalize ${
                    order.status === "pending"
                      ? "bg-yellow-100 text-yellow-600"
                      : order.status === "completed"
                      ? "bg-green-100 text-green-600"
                      : order.status === "cancelled"
                      ? "bg-red-100 text-red-600"
                      : "bg-blue-100 text-blue-600"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              {/* 🛍️ Products */}
              <div className="space-y-4">
                {order.products.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center border-b pb-3"
                  >

                    {/* Left: Image + Info */}
                    <div className="flex items-center gap-4">

                      <img
                        src={
                          item.product?.images ||
                          "https://via.placeholder.com/100"
                        }
                        alt={item.product?.name}
                        className="w-16 h-16 object-cover rounded"
                      />

                      <div>
                        <p className="font-medium">
                          {item.product?.name || "Product"}
                        </p>

                        <p className="text-sm text-gray-500">
                          Qty: {item.quantity}
                        </p>
                      </div>
                    </div>

                    {/* Right: Price */}
                    <span className="font-semibold">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              {/* 📍 Address */}
              <div className="mt-4 text-sm text-gray-600">
                <p>
                  📍 {order.address}, {order.city} - {order.pinCode}
                </p>
              </div>

              {/* 💰 Total */}
              <div className="mt-4 font-semibold text-right text-lg">
                Total: ₹{order.totalAmount}
              </div>

            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default MyOrders;