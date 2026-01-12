import { useState } from 'react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header-main">
      <div className="container header-flex">
        {/* ฝั่งซ้าย: Logo + Search Box (สำหรับ Desktop) */}
        <div className="header-left">
          <img src="/SEDAicon.svg" className="main-logo" alt="SEDA" />
          <div className="search-box">
            <input type="text" placeholder="ค้นหาที่นี่" />
            <img src="/serchicon.png" className="search-icon" alt="search" />
          </div>
        </div>

        <nav className={`nav-links ${isOpen ? "open" : ""}`}>
          <button className="nav-btn">News</button>
          <div className="divider-v"></div>
          <button className="nav-btn">Events</button>
        </nav>

        <div className="header-right">
          <div className="lang-toggle">
            <img src="/thai-flag.png" alt="TH" />
          </div>
          <div className="user-profile"></div>
          <button className="hamburger-btn" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;