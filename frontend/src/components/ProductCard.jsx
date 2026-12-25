
import { useState } from "react";
import { FaImage, FaEdit, FaTrash } from "react-icons/fa";

export default function ProductCard({ product, onDelete, onEdit }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="product-card">
      <div className="product-image">
        {product.image && !imageError ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImageError(true)}
          />
        ) : (
          <FaImage />
        )}
      </div>

      <div className="product-details">
        <span className="category-badge">{product.category}</span>

        <h5>{product.name}</h5>

        <div className="product-bottom">
          <strong>₹{product.price}</strong>

          {(onEdit || onDelete) && (
            <div className="product-actions">
              {onEdit && (
                <button
                  className="edit-btn"
                  onClick={() => onEdit(product)}
                >
                  <FaEdit /> Edit
                </button>
              )}

              {onDelete && (
                <button
                  className="delete-btn"
                  onClick={() => onDelete(product._id)}
                >
                  <FaTrash /> Delete
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
