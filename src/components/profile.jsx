import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { authContext } from "../context/authContext";
import { Link } from "react-router-dom";

function Profile() {
  const { auth } = useContext(authContext);

  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    Username: "",
    Email: "",

    Password: ""
  });

  // ✅ Fetch user
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          `http://localhost:4000/user/${auth}/getone`
        );
        console.log(res);

        setUser(res.data);
        setFormData({
          Username: res.data.Username,
          Email: res.data.Email,

          Password: res.data.Password

        });
      } catch (err) {
        console.error(err.response?.data || err.message);
      }
    };

    if (auth) fetchUser();
  }, [auth]);

  // ✅ Handle input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Update user
  const handleUpdate = async () => {
    try {
      const res = await axios.put(
        `http://localhost:4000/user/${auth}/update`,
        formData
      );

      setUser(res.data);
      setIsEditing(false);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  if (!user) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100 dark:bg-black">
      <div className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow-lg w-[90%] max-w-md">

        <h2 className="text-2xl font-bold mb-6 text-center dark:text-white">
          Profile
        </h2>

        {/* Name */}
        <div className="mb-4 flex gap-10">
          <label className="block mb-1 dark:text-gray-300">Name</label>
          {isEditing ? (
            <input
              type="text"
              name="Username"
              value={formData.Username}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          ) : (
            <p className="dark:text-white">{user.Username}</p>
          )}
        </div>

        {/* Email */}
        <div className="mb-4  flex gap-10">
          <label className="block mb-1 dark:text-gray-300">Email</label>
          {isEditing ? (
            <input
              type="email"
              name="Email"
              value={formData.Email}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          ) : (
            <p className="dark:text-white">{user.Email}</p>
          )}
        </div>
        <div className="mb-4  flex gap-10">
          <label className="block mb-1 dark:text-gray-300">Password</label>
          {isEditing ? (
            <input
              type="password"
              name="Password"
              value={formData.Password}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          ) : (
            <p className="dark:text-white">**********</p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex justify-between mt-6">
          {isEditing ? (
            <>
              <button
                onClick={handleUpdate}
                className="bg-green-500 text-white px-4 py-2 rounded"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-500 text-white px-4 py-2 rounded w-full"
            >
              Edit Profile
            </button>
          )}
        </div>
        <Link to={'/MyOrders'}> <button className="bg-blue-500 text-white my-10 px-4 py-2 rounded w-full">My Orders</button>
     </Link>  </div>
    </div>
  );
}

export default Profile;