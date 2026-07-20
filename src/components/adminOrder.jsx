import { useEffect, useState } from "react";
import axios from "axios";

function AdminOrder() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:4000/order/getall");
        setOrders(res.data);
      } catch (err) {
        console.error(err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await axios.put(`http://localhost:4000/order/${orderId}/update`, {
        status: newStatus,
      });
      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId ? { ...order, status: newStatus } : order
        )
      );
      alert("Order Status Update")
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  if (loading)
    return <div className="text-center mt-10">Loading orders...</div>;

  if (orders.length === 0)
    return <div className="text-center mt-10">No orders found.</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-6">
      <h2 className="text-3xl font-bold text-center mb-6">All Orders</h2>

      {orders.map((order) => (
        <div
          key={order._id}
          className="bg-white shadow rounded-lg p-6 space-y-4"
        >
          {/* Order Header */}
          <div className="flex justify-between items-center">
            <p className="font-semibold">Order ID: {order._id}</p>
            <select
              value={order.status}
              onChange={(e) => handleStatusChange(order._id, e.target.value)}
              className="border p-1 rounded"
            >
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
              <option value="shipped">Shipped</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          {/* User Info */}
          <div className="bg-gray-50 p-4 rounded space-y-1">
            <p className="font-medium">User Info:</p>
            <p>Name: {order.user.Username}</p>
            <p>Email: {order.user.Email}</p>
            <p>Phone: {order.user.PhoneNumber}</p>
          </div>

          {/* Products */}
          <div className="space-y-3">
            <p className="font-medium">Products:</p>
            {order.products.map((item) => (
              <div
                key={item._id}
                className="flex items-center gap-4 border-b pb-2"
              >
                <img
                  src={item.product.images}
                  alt={item.product.name}
                  className="w-20 h-20 object-cover rounded"
                />
                <div className="flex-1">
                  <p className="font-semibold">{item.product.name}</p>
                  <p className="text-gray-500">
                    {item.quantity} × ₹{item.price}
                  </p>
                </div>
                <div className="font-semibold">
                  ₹{item.price * item.quantity}
                </div>
              </div>
            ))}
          </div>

          {/* Shipping Info */}
          <div className="text-gray-600 text-sm">
            <p>
              📍 {order.address}, {order.city} - {order.pinCode}
            </p>
            <p>Created At: {new Date(order.createdAt).toLocaleString()}</p>
          </div>

          {/* Total Amount */}
          <div className="text-right font-bold text-lg">
            Total: ₹{order.totalAmount}
          </div>
        </div>
      ))}
    </div>
  );
}

export default AdminOrder;