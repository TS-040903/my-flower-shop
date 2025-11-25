import React from 'react';
import '../styles/Banner.css';


function Banner() {
  return (
    <section className="banner">
      <h1 className="banner__title">ЦВЕТЫ</h1>
      <p className="banner__description">КОТОРЫЕ ДЕЛАЮТ ВАС СЧАСТЛИВЫМИ</p>
      <a href="#shop-item" className="book">ПЕРЕЙТИ В КАТАЛОГ</a>
    </section>
  );
}

export default Banner;