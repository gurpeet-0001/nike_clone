import React from "react";

const About = () => {
  return (
    <section className="bg-gradient-to-b from-green-50 to-white py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              About Our Agriculture Platform 🌾
            </h1>

            <p className="text-gray-600 mb-6 text-lg">
              We provide high-quality crop products directly from farms to your doorstep.
              Our mission is to connect farmers and buyers through a trusted digital platform,
              ensuring fair prices, fresh produce, and reliable delivery.
            </p>

            {/* Feature Boxes */}
            <div className="grid grid-cols-2 gap-4 mt-8">

              <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
                <h3 className="font-semibold text-green-600 text-lg">
                  Farm Fresh
                </h3>
                <p className="text-gray-500 text-sm">
                  Directly sourced from trusted farmers
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
                <h3 className="font-semibold text-green-600 text-lg">
                  Fast Delivery
                </h3>
                <p className="text-gray-500 text-sm">
                  Quick delivery to your location
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
                <h3 className="font-semibold text-green-600 text-lg">
                  Best Prices
                </h3>
                <p className="text-gray-500 text-sm">
                  Fair pricing for farmers and buyers
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
                <h3 className="font-semibold text-green-600 text-lg">
                  Trusted Platform
                </h3>
                <p className="text-gray-500 text-sm">
                  Serving thousands of satisfied customers
                </p>
              </div>

            </div>

          </div>

          {/* Right Images */}
          <div className="grid grid-cols-2 gap-4">

            <img
              src="https://images.pexels.com/photos/440731/pexels-photo-440731.jpeg"
              className="rounded-xl shadow-lg"
              alt="farm"
            />

            <img
              src="https://images.pexels.com/photos/2255935/pexels-photo-2255935.jpeg"
              className="rounded-xl shadow-lg mt-8"
              alt="harvest"
            />

            <img
              src="https://images.pexels.com/photos/2132227/pexels-photo-2132227.jpeg"
              className="rounded-xl shadow-lg"
              alt="vegetables"
            />

            <img
              src="https://images.pexels.com/photos/1459339/pexels-photo-1459339.jpeg"
              className="rounded-xl shadow-lg mt-8"
              alt="wheat"
            />

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;