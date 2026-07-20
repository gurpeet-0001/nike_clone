import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useCart } from "react-use-cart";
import { authContext } from "../context/authContext";
import { useParams } from "react-router-dom";

const Product = () => {
  const { addItem, inCart } = useCart();
  const { auth } = useContext(authContext);
  const { categoryId } = useParams();

  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [loading, setLoading] = useState(true);

  // ✅ SAFE ARRAY HELPER
  const safeArray = (data) => (Array.isArray(data) ? data : []);

  // 🔹 Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:4000/product/getall");

        const allProducts = Array.isArray(res.data?.data)
          ? res.data.data
          : Array.isArray(res.data)
          ? res.data
          : [];

        if (categoryId) {
          const filtered = allProducts.filter(
            (p) =>
              p.category?.toLowerCase() === categoryId?.toLowerCase()
          );
          setProducts(filtered);
        } else {
          setProducts(allProducts);
        }
      } catch (error) {
        console.log(error);
        toast.error("Failed to load products");
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryId]);

  // 🔹 Sorting
  const sortProducts = (products) => {
    const safeProducts = safeArray(products);

    if (sortBy === "priceHighToLow") {
      return [...safeProducts].sort((a, b) => b.price - a.price);
    }

    if (sortBy === "priceLowToHigh") {
      return [...safeProducts].sort((a, b) => a.price - b.price);
    }

    return safeProducts;
  };

  // 🔹 Filter + Sort
  let filteredProducts = safeArray(sortProducts(products));

  if (selectedCategory !== "") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === selectedCategory
    );
  }

  // 🔹 Add to Cart
  const handleClick = async (product) => {
    if (!auth) {
      toast.error("Please login to add to cart");
      return;
    }

    try {
      
      // ✅ FIXED STRUCTURE
      addItem({
        id: product._id,
        name: product.name,
        price: product.price,
        image: product.images,
      });

      alert("Product added to cart 👟");
    } catch (error) {
      console.log(error);
      toast.error("Error adding to cart");
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-20">

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 py-6 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <h1 className="text-[40px] font-extrabold text-center">
            All Products
          </h1>
        </div>
      </div>

      {/* Products */}
      {loading ? (
        <div className="text-center py-10 text-lg">
          ⏳ Loading products...
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-10 text-gray-500 text-lg">
          🚫 No products found
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 p-6">

          {filteredProducts.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition overflow-hidden border"
            >
              {/* Image */}
              <div className="bg-gray-50 flex justify-center items-center h-48">
                <img
                  src={product.images || "https://via.placeholder.com/150"}
                  alt={product.name}
                  className="h-32 object-contain"
                />
              </div>

              {/* Details */}
              <div className="p-4">
                <h3 className="font-semibold text-gray-800">
                  {product.name}
                </h3>

                <p className="text-gray-500 text-sm line-clamp-2">
                  {product.description}
                </p>

                <div className="mt-3 font-bold text-blue-600">
                  ₹{product.price}
                </div>

                {/* Button */}
                {inCart(product._id) ? (
                  <button
                    disabled
                    className="w-full mt-4 bg-gray-400 text-white py-2 rounded-lg"
                  >
                    In Cart
                  </button>
                ) : (
                  <button
                    onClick={() => handleClick(product)}
                    className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                  >
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default Product;