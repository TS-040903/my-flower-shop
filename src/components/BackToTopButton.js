
import React, { useState, useEffect } from 'react';
import '../styles/BackToTopButton.css';

function BackToTopButton() {
  const [showButton, setShowButton] = useState(false);

  // Обработчик прокрутки
  const handleScroll = () => {
    const currentScrollPosition = window.pageYOffset || document.documentElement.scrollTop;
    if (currentScrollPosition >= 300) {
      setShowButton(true);
    } else {
      setShowButton(false);
    }
  };

  // Добавляем слушатель прокрутки
  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Навигация наверх
  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return showButton ? (
    <a href="/#" className="back-to-top" onClick={goToTop}>
      <i className="fa-solid fa-chevron-up" style={{ color: '#ffffff' }}></i>
    </a>
  ) : null;
}

export default BackToTopButton;