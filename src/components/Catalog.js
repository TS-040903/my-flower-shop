import React from 'react';
import ProductCard from './ProductCard';
import '../styles/Catalog.css';

function Catalog({ products }) {
  return (
    <section className="catalog" id="shop-item">
      <div className="wrapper">
        <h2 className="title">КАТАЛОГ</h2>
        <div className="flex-container">
          {products.length ? (
            products.map((product, index) => (
              <ProductCard
                key={index}
                {...product}
              />
            ))
          ) : (
            <p>К сожалению, по вашему запросу ничего не найдено.</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default Catalog;