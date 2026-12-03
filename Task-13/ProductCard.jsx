import React from "react";

function ProductCard({ image, title, description, price, category }) {

  return (
    <div className="product-card">

      <div className="product-image">
        <img src={image} alt={title} />

        <span className="category">
          {category}
        </span>
      </div>

      <div className="product-info">

        <h3>{title}</h3>

        <p>{description}</p>

        <div className="product-bottom">

          <h2>{price}</h2>

          <button className="cart-btn">
            View Product →
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;