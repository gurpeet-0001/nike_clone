import { useState, useEffect } from "react";
import axios from "axios";
import "./addProduct.css";

export default function AddProduct() {

  const [categories, setCategories] = useState([]);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    weight: "",
    unit: "",
    description: "",
    isAvailable: true
  });

  const [message, setMessage] = useState("");

  // ✅ FETCH CATEGORIES
  useEffect(() => {
    axios.get("http://localhost:4000/category/getall")
      .then(res => {
        setCategories(res.data.data || res.data);
      })
      .catch(err => console.log(err));
  }, []);

  // ✅ HANDLE INPUT
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  // ✅ IMAGE SELECT
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // ✅ UPLOAD IMAGE (Cloudinary)
  const uploadImage = async () => {

    if (!image) return "";

    const data = new FormData();
    data.append("file", image);
    data.append("upload_preset", "foot_wear");

    try {
      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/dkwwq18va/image/upload",
        data
      );

      return res?.data?.secure_url || "";

    } catch (err) {
      console.log("Cloudinary Upload Error:", err);
      return "";
    }
  };

  // ✅ SUBMIT PRODUCT
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔴 Basic Validation
    if (!formData.name || !formData.category || !formData.price) {
      setMessage("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);

      const imageUrl = await uploadImage();

      await axios.post("http://localhost:4000/product/create", {
        name: formData.name,
        category: formData.category,
        price: Number(formData.price),
        description: formData.description,
        weight: Number(formData.weight),
        unit: formData.unit,
        images: imageUrl,
        isAvailable: formData.isAvailable
      });

      setMessage("🌾 Product Added Successfully");

      // RESET
      setFormData({
        name: "",
        category: "",
        price: "",
        weight: "",
        unit: "",
        description: "",
        isAvailable: true
      });

      setImage(null);
      setPreview(null);

    } catch (err) {
      console.log(err);
      setMessage("Error adding product");
    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="product-page">

      <div className="product-card">

        <h2>👟 Add Footwear Product</h2>

        <form onSubmit={handleSubmit}>

          {/* Product Name */}
          <input
            type="text"
            name="name"
            placeholder="Foot Name "
            value={formData.name}
            onChange={handleChange}
          />

          {/* Category */}
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">Select  Category</option>
            {categories.map(cat => (
              <option key={cat._id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>

          {/* Price */}
          <input
            type="number"
            name="price"
            placeholder="Price (₹)"
            value={formData.price}
            onChange={handleChange}
          />

          {/* Weight */}
          <input
            type="number"
            name="weight"
            placeholder="Weight"
            value={formData.weight}
            onChange={handleChange}
          />

          {/* Unit */}
          <select
            name="unit"
            value={formData.unit}
            onChange={handleChange}
          >
            <option value="">Select Unit</option>
            <option value="kg">Box</option>
           
            <option value="piece">Piece</option>
          </select>

          {/* Description */}
          <textarea
            name="description"
            placeholder="Footwear details, quality, origin..."
            value={formData.description}
            onChange={handleChange}
          />

          {/* Availability */}
          <label className="checkbox">
            <input
              type="checkbox"
              name="isAvailable"
              checked={formData.isAvailable}
              onChange={handleChange}
            />
            Available
          </label>

          {/* Image Upload */}
          <input
            type="file"
            onChange={handleImageChange}
          />

          {/* Preview */}
          {preview && (
            <div className="preview-container">
              <img
                src={preview}
                alt="preview"
                className="preview-img"
              />
            </div>
          )}

          {/* Button */}
          <button type="submit" disabled={loading}>
            {loading ? "Adding..." : "Add Product"}
          </button>

        </form>

        {/* Message */}
        {message && <p className="msg">{message}</p>}

      </div>

    </div>

  );
}