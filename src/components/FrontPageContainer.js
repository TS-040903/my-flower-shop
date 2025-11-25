import React from 'react';
import Header from './Header';
import Banner from './Banner';
import '../styles/front-page-container.css';

function FrontPageContainer({ onSearchChange, onSearchSubmit, onSearchClear, onKeyPress }) {
  return (
    <div className="front-page">
      <Header
        onSearchChange={onSearchChange}
        onSearchSubmit={onSearchSubmit}
        onSearchClear={onSearchClear}
        onKeyPress={onKeyPress}
      />
      <Banner />
    </div>
  );
}

export default FrontPageContainer;