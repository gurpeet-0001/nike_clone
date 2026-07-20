import React from "react";
import { useNavigate } from "react-router-dom";

const Categories = () => {

  const navigate = useNavigate();

  const categories = [
    { name: "Wheat", image: "https://images.pexels.com/photos/326082/pexels-photo-326082.jpeg", slug: "wheat" },
    { name: "Rice", image: "https://images.pexels.com/photos/4110255/pexels-photo-4110255.jpeg", slug: "rice" },
    { name: "Corn (Maize)", image: "https://images.pexels.com/photos/547263/pexels-photo-547263.jpeg", slug: "corn" },
    { name: "Potato", image: "https://images.pexels.com/photos/2286776/pexels-photo-2286776.jpeg", slug: "potato" },
    { name: "Tomato", image: "https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg", slug: "tomato" },
    { name: "Onion", image: "https://images.pexels.com/photos/4197442/pexels-photo-4197442.jpeg", slug: "onion" },
    { name: "Sugarcane", image: "https://images.pexels.com/photos/5503259/pexels-photo-5503259.jpeg", slug: "sugarcane" },
    { name: "Cotton", image: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg", slug: "cotton" },
  ];

  return (
    <div className="bg-green-50 min-h-screen py-12">

      {/* TITLE */}
      <h1 className="text-4xl font-bold text-center mb-10 text-green-700">
        🌾 Crop Categories
      </h1>

      {/* GRID */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">

        {categories.map((cat) => (

          <div
            key={cat.slug}
            onClick={() => navigate(`/product/${cat.name}`)}
            className="cursor-pointer group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
          >

            {/* IMAGE */}
            <div className="relative overflow-hidden">

              <img
                src={cat.image}
                alt={cat.name}
                className="h-40 w-full object-cover transform group-hover:scale-110 transition duration-300"
              />

              <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition"></div>

            </div>

            {/* NAME */}
            <div className="p-4 text-center">

              <h2 className="font-semibold text-gray-800 group-hover:text-green-600">
                {cat.name}
              </h2>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default Categories;