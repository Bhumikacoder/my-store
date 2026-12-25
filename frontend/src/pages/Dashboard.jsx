
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBox, FaGem, FaTshirt, FaShoePrints, FaSearch } from "react-icons/fa";
import StatCard from "../components/StatCard";
import ProductCard from "../components/ProductCard";

export default function Dashboard({ products }) {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const stats = [
    {
      title: "Total Products",
      count: products.length,
      icon: <FaBox />,
      color: "purple",
    },
    {
      title: "Wedding Outfits",
      count: products.filter((p) => p.category === "Wedding Outfits").length,
      icon: <FaGem />,
      color: "pink",
    },
    {
      title: "Casual Outfits",
      count: products.filter((p) => p.category === "Casual Outfits").length,
      icon: <FaTshirt />,
      color: "green",
    },
    {
      title: "Footwear",
      count: products.filter((p) => p.category === "Footwear").length,
      icon: <FaShoePrints />,
      color: "orange",
    },
  ];

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="dashboard-search mb-4">
        <FaSearch />
        <input
          type="text"
          placeholder="Search products by name or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="banner mb-4">
        <h2>Welcome to StyleAura</h2>
        <h1>Discover Your Fashion Collection</h1>
        <p>Manage your products and keep your store up to date.</p>

        <button
          className="btn banner-btn mt-3"
          onClick={() => navigate("/products")}
        >
          + Add Product
        </button>
      </div>

      <div className="row g-3 mb-4">
        {stats.map((item, i) => (
          <div className="col-md-6 col-xl-3" key={i}>
            <StatCard {...item} />
          </div>
        ))}
      </div>

      <div className="section-heading py-4">
        <div>
          <h3>Recent Products</h3>
          <p>Your latest fashion collection</p>
        </div>
      </div>

      <div className="row g-3">
        {filteredProducts.length > 0 ? (
          filteredProducts.slice(-3).reverse().map((product) => (
            <div className="col-md-4" key={product._id || product.id}>
              <ProductCard product={product} />
            </div>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </>
  );
}
