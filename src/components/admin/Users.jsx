import React, { useEffect, useState } from "react";
import axios from "axios";

function UsersTable() {
  const [users, setUsers] = useState([]);

  // Fetch Users
  const getUsers = async () => {
    try {
      const res = await axios.get("http://localhost:4000/user/getall");
      setUsers(res.data); // adjust based on your API response
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="p-6 min-h-screen  flex-col items-center">
      <h2 className="text-2xl font-bold mb-4">Users List</h2>

      <div className="overflow-x-auto shadow-md rounded-xl">
        <table className="min-w-full bg-white">
          
          {/* Table Head */}
          <thead className="bg-gray-100 text-gray-700 text-sm uppercase">
            <tr>
              <th className="px-6 py-3 text-left">Username</th>
              <th className="px-6 py-3 text-left">Email</th>
              <th className="px-6 py-3 text-left">Phone</th>
              <th className="px-6 py-3 text-left">Role</th>
              <th className="px-6 py-3 text-left">Created</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="text-gray-600 text-sm">
            {users.map((user) => (
              <tr
                key={user._id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="px-6 py-3">{user.Username}</td>
                <td className="px-6 py-3">{user.Email}</td>
                <td className="px-6 py-3">{user.PhoneNumber}</td>

                {/* Role Badge */}
                <td className="px-6 py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      user.userType === "admin"
                        ? "bg-red-100 text-red-600"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {user.userType}
                  </span>
                </td>

                {/* Date */}
                <td className="px-6 py-3">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default UsersTable;