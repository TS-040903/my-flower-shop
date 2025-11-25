import React from 'react';
import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer" id="connect">
      <div className="wrapper">
        <h2>СВЯЖИТЕСЬ С НАМИ</h2>
        <a href="tel:+11234567890" className="contacts">+1 123 456 78 90</a>
        <p>Мы открыты ежедневно в 10:00 - 22:00</p>
        <div className="social">
          <a href="https://www.facebook.com"><i className="fa-brands fa-facebook-f"></i></a>
          <a href="https://www.twitter.com"><i className="fa-brands fa-twitter"></i></a>
          <a href="https://www.instagram.com"><i className="fa-brands fa-instagram"></i></a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;