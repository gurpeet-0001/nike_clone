import axios from "axios";
import { useEffect, useState } from "react";
import "./editCategory.css";

export default function EditCategory() {

  const [categories, setCategories] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editImage, setEditImage] = useState("");

  // ✅ Fetch categories
  async function getCategories() {
    try {
      const res = await axios.get(
        "http://localhost:4000/category/getall"
      );
      setCategories(res.data.data || res.data);
    } catch (error) {
      alert("Error fetching categories");
    }
  }

  useEffect(() => {
    getCategories();
  }, []);

  // ✅ Start editing
  function startEdit(cat) {
    setEditId(cat._id);
    setEditName(cat.name);
    setEditImage(cat.image);
  }

  // ✅ Update category
  async function updateCategory(id) {
    try {
      await axios.put(
        `http://localhost:4000/category/${id}/update`,
        {
          name: editName,
          image: editImage
        }
      );

      setEditId(null);
      getCategories();

    } catch (error) {
      alert("Error updating category");
    }
  }

  // ✅ Delete category
  async function deleteCategory(id) {
    try {
      await axios.delete(
        `http://localhost:4000/category/${id}/delete`
      );
      getCategories();
    } catch (err) {
      alert("Delete failed");
    }
  }

  return (
    <div className="cat-page">

      <div className="cat-card">

        <h2>🌾 Manage Crop Categories</h2>

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Crop</th>
              <th>Image</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {categories.map((cat) => (

              <tr key={cat._id}>

                {/* ID */}
                <td>{cat._id}</td>

                {/* Name */}
                <td>
                  {editId === cat._id ? (
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  ) : (
                    cat.name
                  )}
                </td>

                {/* Image */}
                <td>
                  {editId === cat._id ? (
                    <input
                      value={editImage}
                      onChange={(e) => setEditImage(e.target.value)}
                      placeholder="Enter image URL"
                    />
                  ) : (
                    <img
                      src={cat.image}
                      alt="crop"
                      className="cat-img"
                    />
                  )}
                </td>

                {/* Actions */}
                <td>

                  {editId === cat._id ? (
                    <button
                      className="save-btn"
                      onClick={() => updateCategory(cat._id)}
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      className="edit-btn"
                      onClick={() => startEdit(cat)}
                    >
                      Edit
                    </button>
                  )}

                  <button
                    className="delete-btn"
                    onClick={() => deleteCategory(cat._id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}