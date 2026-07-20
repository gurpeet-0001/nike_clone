function Contact() {
  return (
    <div
      className="bg-cover bg-center min-h-screen flex items-center"
      style={{
        backgroundImage:
          'url("https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg")',
      }}
    >
      <div className="w-full bg-black/40 py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6">

          {/* Left Info */}
          <div className="text-white">
            <h1 className="text-4xl font-bold mb-6">
              Contact Our Footwear Store
            </h1>

            <p className="mb-6 text-lg">
              Have questions about shoes, sneakers, or our latest collections?
              Our footwear experts are here to help you find the perfect fit and style.
              Send us a message and we will respond as soon as possible.
            </p>

            <div className="space-y-4">

              <div>
                <h3 className="font-semibold text-xl">📍 Address</h3>
                <p>Batala, Punjab, India</p>
              </div>

              <div>
                <h3 className="font-semibold text-xl">📞 Phone</h3>
                <p>+91 98765 43210</p>
              </div>

              <div>
                <h3 className="font-semibold text-xl">📧 Email</h3>
                <p>support@footwearhub.com</p>
              </div>

              <div>
                <h3 className="font-semibold text-xl">👟 Store Support</h3>
                <p>Size guide, returns & product inquiries</p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Contact;