
import React, { useRef, useCallback } from 'react';
import '../styles/Header.css';


function Header({ onSearchChange, onSearchSubmit, searchValue }) {
  const inputRef = useRef(null); // Реф для поля ввода

  // ✅ Функцию clearInputField определяем первой, чтобы избежать ошибки undefined
  const clearInputField = useCallback(() => {
    if (inputRef.current) {
      inputRef.current.value = '';
      inputRef.current.focus();  // Возвращаем фокус в поле
    }
  }, []);

  // Обработчик события KeyDown
  const handleKeyDown = useCallback(
    event => {
      if (event.key === 'Enter') {
        onSearchSubmit();          // Производим поиск
        clearInputField();         // Очищаем поле при нажатии Enter
      }
    },
    [onSearchSubmit, clearInputField], // ✅ Включение clearInputField в зависимости
  );

  return (
    <header className="header">
      <a href="/#" className="logo">НЕЖНОСТЬ</a>
      <nav>
        <a href="#about-us">Наша миссия</a>
        <a href="#shop-item">Каталог</a>
        <a href="#connect">Контакты</a>
      </nav>
      <div className="site-search">
        <input
          ref={inputRef}                            // Подключаем реф
          type="search"
          id="search-input"
          placeholder="Искать..."
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          onKeyDown={handleKeyDown}                // Регистрация обработчика KeyDown
        />
        <button
          type="button"
          id="search-btn"
          className="fa fa-search"
          onClick={() => {
            onSearchSubmit();                      // Обычный клик по кнопке
            clearInputField();                     // Очищаем поле при клике
          }}
        ></button>
      </div>
    </header>
  );
}

export default Header;