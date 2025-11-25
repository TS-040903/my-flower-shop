import React from 'react';
import '../styles/ProductCard.css';

function ProductCard({ title, description, price, img, buttonText }) {
  return (
    <article className="card">
      <div className="card-image">
        <img src={img} alt={title} />
      </div>
      <div className="card-description">
        <h3 className="card-title">{title}</h3>
        <p className="card-text">{description}</p>
        <span className="price">{price}</span>
      </div>
      <button className="button-black">{buttonText}</button>
    </article>
  );
}

export default ProductCard;