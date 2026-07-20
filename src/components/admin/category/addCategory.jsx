import { useState } from "react";
import axios from "axios";

export default function AddCategory() {

  const categories = [
    { name: "Sneakers", image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg" },
    { name: "Running Shoes", image: "https://images.pexels.com/photos/19090/pexels-photo.jpg" },
    { name: "Casual Shoes", image: "https://images.pexels.com/photos/267320/pexels-photo-267320.jpeg" },
    { name: "Formal Shoes", image: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg" },
    { name: "Sandals", image: "https://images.pexels.com/photos/267301/pexels-photo-267301.jpeg" },
    { name: "Slippers", image: "https://images.pexels.com/photos/19090/pexels-photo.jpg" },
    { name: "Boots", image: "https://images.pexels.com/photos/19090/pexels-photo.jpg" },
    { name: "Sports Shoes", image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg" },
  ];

  const [selectedCategory, setSelectedCategory] = useState("");
  const [message, setMessage] = useState("");

  const selectedCategoryData = categories.find(
    (cat) => cat.name === selectedCategory
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedCategory) {
      setMessage("Please select a category");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:4000/category/create",
        {
          name: selectedCategoryData.name,
          image: selectedCategoryData.image,
        }
      );

      setMessage(res.data.message);
      setSelectedCategory("");

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white shadow-xl rounded-xl p-8 w-[400px]">

        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Add Footwear Category 👟
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Footwear</option>
            {categories.map((cat, index) => (
              <option key={index} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>

          {selectedCategoryData && (
            <div className="flex justify-center">
              <img
                src={selectedCategoryData.image}
                alt="preview"
                className="w-24 h-24 object-cover rounded-lg"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Add Category
          </button>

        </form>

        {message && (
          <p className="text-center mt-4 text-gray-700">
            {message}
          </p>
        )}

      </div>

    </div>
  );
}