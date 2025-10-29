import React from 'react';

const Layer1 = () => {
  return (
    <>
      <header className="layer1">
        <div className="logo-section">
          <img
            src="src/assets/Vector.png"
            alt="logo1"
            className="logo-icon"
          />
          <h1 className="logo-text">LOGO</h1>
        </div>

        <img
          src="src/assets/Icons.png"
          alt="logo2"
          className="icons"
        />
      </header>

      <nav>
        <ul className="menu-items">
          <li>SHOP</li>
          <li>SKILLS</li>
          <li>STORIES</li>
          <li>ABOUT</li>
          <li>CONTACT</li>
        </ul>
      </nav>
    </>
  );
};

export default Layer1;
