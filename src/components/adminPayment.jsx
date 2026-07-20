import { useEffect, useState } from "react";
import axios from "axios";

function AdminPay() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const res = await axios.get("http://localhost:4000/payment/gatall");
        setPayments(res.data);
      } catch (err) {
        console.error(err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this payment?")) return;

    try {
      await axios.delete(`http://localhost:4000/payment/${id}/delete`);
      setPayments((prev) => prev.filter((p) => p._id !== id));
      alert("Payment deleted successfully");
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Failed to delete payment");
    }
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="max-w-7xl min-h-screen mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">All Payments</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4 text-left">Payment ID</th>
              <th className="py-2 px-4 text-left">Order ID</th>
              <th className="py-2 px-4 text-left">User</th>
              <th className="py-2 px-4 text-left">Amount</th>
              <th className="py-2 px-4 text-left">Method</th>
              <th className="py-2 px-4 text-left">Status</th>
              <th className="py-2 px-4 text-left">Created At</th>
              <th className="py-2 px-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((pay) => (
              <tr key={pay._id} className="border-b">
                <td className="py-2 px-4 text-sm">{pay._id}</td>
                <td className="py-2 px-4 text-sm">{pay.order}</td>
                <td className="py-2 px-4 text-sm">{pay.user}</td>
                <td className="py-2 px-4 text-sm">₹{pay.amount}</td>
                <td className="py-2 px-4 text-sm">{pay.paymentMethod}</td>
                <td className="py-2 px-4 text-sm">{pay.status}</td>
                <td className="py-2 px-4 text-sm">
                  {new Date(pay.createdAt).toLocaleString()}
                </td>
                <td className="py-2 px-4 text-sm">
                  <button
                    onClick={() => handleDelete(pay._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminPay;