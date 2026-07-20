import { GiHamburgerMenu } from "react-icons/gi";
import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { authContext } from "../context/authContext";

const AdminNavbar = () => {

  const [sidebar, setSidebar] = useState(false);
  const { setAuth, settype } = useContext(authContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    setAuth(null);
    settype(null);
    localStorage.removeItem("token");
    localStorage.removeItem("type");
    navigate("/");
  };

  // ✅ Common menu (DRY)
  const menuItems = [
    { name: "Add Category", path: "/AddCategory" },
    { name: "View Category", path: "/EditCategory" },
    { name: "Add Product", path: "/AddProduct" },
    { name: "View Products", path: "/EditProducts" },
    { name: "Payments", path: "/AdminPay" },
    { name: "Orders", path: "/AdminOrder" },
    { name: "Users", path: "/Users" }
  ];

  return (

    <div className="fixed top-0 left-0 w-full py-3 bg-gray-700 text-white font-semibold shadow-lg z-50">

      <div className="container mx-auto px-4">

        <div className="flex justify-between items-center">

          {/* Logo */}
          <h1 className="text-2xl md:text-3xl font-bold">
            Admin <span className="font-normal text-lg">Dashboard</span>
          </h1>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex space-x-6 text-sm md:text-base items-center">

            {menuItems.map((item, index) => (
              <li key={index}>
                <Link
                  to={item.path}
                  className="hover:text-yellow-300 transition"
                >
                  {item.name}
                </Link>
              </li>
            ))}

            <li>
              <button
                onClick={handleLogout}
                className="px-4 py-1 bg-red-500 rounded hover:bg-red-600 transition"
              >
                Logout
              </button>
            </li>

          </ul>

          {/* Hamburger */}
          <div
            onClick={() => setSidebar(!sidebar)}
            className="lg:hidden cursor-pointer"
          >
            <GiHamburgerMenu className="text-3xl" />
          </div>

        </div>

      </div>

      {/* Mobile Sidebar */}
      {sidebar && (
        <div className="lg:hidden fixed top-0 left-0 w-full h-screen bg-green-900/95 flex flex-col items-center justify-center gap-8 text-2xl z-40">

          {menuItems.map((item, index) => (
            <Link
              key={index}
              onClick={() => setSidebar(false)}
              to={item.path}
              className="hover:text-yellow-300"
            >
              {item.name}
            </Link>
          ))}

          <button
            onClick={handleLogout}
            className="px-6 py-2 bg-red-500 rounded hover:bg-red-600 transition"
          >
            Logout
          </button>

        </div>
      )}

    </div>
  );
};

export default AdminNavbar;