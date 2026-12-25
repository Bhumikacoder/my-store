import React from 'react'
import ProductCard from '../components/ProductCard'
import { useState, useEffect } from 'react'
import { FaTimes, FaImage } from "react-icons/fa";

const categories = [
  "Wedding Outfits",
  "Casual Outfits",
  "Party Wear",
  "Traditional Wear",
  "Men's Wear",
  "Women's Wear",
  "Footwear",
  "Accessories",
]

export default function products({products, setProducts}) {
    const [search, setSearch] = useState("")
    const [showModel, setShowModel] = useState(false)

    const [formData, setFormData] = useState({
        name: " ",
        price: " ",
        category: " ",
        image: " ",
    })

    useEffect(() => {
        fetch("http://localhost:2000/api/products")
            .then((res) => res.json())
            .then((data) => setProducts(data))
            .catch((error) => console.log(error));
        }, [setProducts]);

    const handleImage = (e) => {
        const file = e.target.files[0]
        if(file){
            const reader = new FileReader()
            reader.onload = () => {
                setFormData({
                    ...formData, image: reader.result
                })
            }
            reader.readAsDataURL(file)
        }
    }
    
    const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        const url = editingId
        ? `http://localhost:2000/api/products/update/${editingId}`
        : "http://localhost:2000/api/products/add";

        const res = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
        });

        const data = await res.json();

        if (res.ok) {
        if (editingId) {
            setProducts(
            products.map((product) =>
                product._id === editingId ? data : product
            )
            );
        } else {
            setProducts([...products, data]);
        }

        setFormData({
            name: "",
            price: "",
            category: "",
            image: "",
        });

        setEditingId(null);
        setShowModel(false);
        } else {
        alert(data.message);
        }
    } catch (error) {
        console.log(error);
    }
    };


const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this product?"
  );

  if (!confirmDelete) return;

  try {
    const res = await fetch(
      `http://localhost:2000/api/products/delete/${id}`,
      {
        method: "DELETE",
      }
    );

    const data = await res.json();

    if (res.ok) {
      setProducts(products.filter((product) => product._id !== id));
      alert("Product moved to Recently Deleted");
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.log(error);
  }
};


    const filteredProducts = products.filter((product) => 
    product.name.toLowerCase().includes(search.toLowerCase()) ||
    product.category.toLowerCase().includes(search.toLowerCase())
    )

    const [editingId, setEditingId] = useState(null);

    const handleEdit = (product) => {
        setFormData({
            name: product.name,
            price: product.price,
            category: product.category,
            image: product.image || "",
        });

        setEditingId(product._id);
        setShowModel(true);
        };

 return (
    <>
      <div className="products-header">
          <div>
            <h2>My Products</h2>
            <p>Manage your fashion collection</p>
          </div>

          <button
            className="add-product-btn"
            onClick={() => setShowModel(true)}
          >
            + Add Product
          </button>
      </div>

      <div className="products-search">
        <input
          type="text"
          placeholder="Search products by name or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="row g-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="col-12 col-sm-4 col-xl-4 col-xxl-3" key={product._id || product.id}>
              <ProductCard
                product={product}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            </div>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>

      
{showModel && (
  <div className="modal-backdrop-custom">
    <div className="product-modal">

      <div className="modal-header-custom">
        <div>
          <h4>{editingId ? "Edit Product" : "Add New Product"}</h4>
          <p>Enter product details for your collection</p>
        </div>

        <button
          type="button"
          className="modal-close-btn"
          onClick={() => {
            setShowModel(false);
            setEditingId(null);
            setFormData({
              name: "",
              price: "",
              category: "",
              image: "",
            });
          }}
        >
          <FaTimes />
        </button>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="mb-4">
          <label className="form-label">Product Image</label>

          <label className="image-upload-area">
            {formData.image && formData.image.trim() ? (
              <img src={formData.image} alt="Product Preview" />
            ) : (
              <>
                <FaImage />
                <strong>Upload Product Image</strong>
                <span>Click here to choose an image</span>
              </>
            )}

            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              hidden
            />
          </label>
        </div>

        <div className="mb-3">
          <label className="form-label">Product Name</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter product name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            required
          />
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">Price (₹)</label>
            <input
              type="number"
              className="form-control"
              placeholder="Enter price"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Category</label>
            <select
              className="form-select"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              required
            >
              <option value="">Select Category</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="modal-footer-custom">
          <button
            type="button"
            className="cancel-btn"
            onClick={() => {
              setShowModel(false);
              setEditingId(null);
              setFormData({
                name: "",
                price: "",
                category: "",
                image: "",
              });
            }}
          >
            Cancel
          </button>

          <button type="submit" className="save-product-btn">
            {editingId ? "Update Product" : "Save Product"}
          </button>
        </div>

      </form>
    </div>
  </div>
)}

    </>
  );

}



