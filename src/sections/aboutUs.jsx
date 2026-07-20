// About.jsx
const About = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <h1 className="text-4xl font-bold mt-20 text-center text-gray-900 dark:text-white mb-12">
          About Footwear
        </h1>

        {/* Content with Image - Image on Right */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
          
          {/* Text Content - Left Side */}
          <div className="flex-1">
            <h2 className="text-3xl font-semibold text-gray-800 dark:text-white mb-4">
              Your Perfect Fit Awaits
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-4">
              Since 2010, Footwear has been dedicated to providing high-quality, 
              comfortable shoes for every occasion. We believe that great shoes 
              can change your day.
            </p>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              From casual sneakers to formal wear, our collection is designed 
              with your comfort and style in mind.
            </p>
          </div>

          {/* Image - Right Side */}
          <div className="flex-1">
            <img 
              src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1171&q=80" 
              alt="Beautiful footwear collection"
              className="rounded-2xl shadow-2xl w-full h-auto object-cover"
            />
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold text-blue-600">10K+</div>
            <div className="text-gray-600 dark:text-gray-400">Customers</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-600">500+</div>
            <div className="text-gray-600 dark:text-gray-400">Styles</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-600">15+</div>
            <div className="text-gray-600 dark:text-gray-400">Years</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-600">50+</div>
            <div className="text-gray-600 dark:text-gray-400">Stores</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;