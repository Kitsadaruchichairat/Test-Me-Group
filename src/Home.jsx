import React, { useState, useEffect } from "react"; 
import "./Home.css";
import Header from "./components/Header";
import Banner from "./components/Banner";
import Card from "./components/card";
import { bannerData, mostViewerList, newestList } from "./data/mockData";

function Home() {
  const [viewMode, setViewMode] = useState("grid");

  const [isMobileTablet, setIsMobileTablet] = useState(window.innerWidth <= 1024);
  const [visibleCount, setVisibleCount] = useState(window.innerWidth <= 1024 ? 2 : newestList.length);

  useEffect(() => {
    const handleResize = () => {
      const mobileStatus = window.innerWidth <= 1024;
      setIsMobileTablet(mobileStatus);
      

      if (!mobileStatus) {
        setVisibleCount(newestList.length);
      } else {
        if (visibleCount > 2) {
          setVisibleCount(2);
        }
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [visibleCount]);

  const handleLoadMore = () => {
    if (isMobileTablet) {
      if (visibleCount >= newestList.length) {
        setVisibleCount(2);
        document.getElementById("newest-section")?.scrollIntoView({ behavior: 'smooth' });
      } else {
        setVisibleCount(prev => prev + 3);
      }
    }
  };

  return (
    <div className="app-wrapper">
      <Header />
      <main className="container">
        <Banner data={bannerData} />
        
        <section className="section">
          <h2 className="section-title">Most Viewer</h2>
          <div className="most-viewer-grid">
            {mostViewerList.map((item) => (
              <Card key={item.id} item={item} viewMode="grid" isMostViewer={true} />
            ))}
          </div>
        </section>

        {/* Newest Section */}
        <section className="section" id="newest-section">
          <div className="section-header">
            <h2 className="section-title">Newest</h2>
            <div className="view-toggle">
              <button className={viewMode === "list" ? "active" : ""} onClick={() => setViewMode("list")}>
                <img src="/Menu.png" alt="List View" />
              </button>
              <div className="divider-small"></div>
              <button className={viewMode === "grid" ? "active" : ""} onClick={() => setViewMode("grid")}>
                <img src="/darhboard.png" alt="Grid View" />
              </button>
            </div>
          </div>

          <div className={`newest-container ${viewMode}`}>
            {newestList.slice(0, visibleCount).map((item) => (
              <Card key={item.id} item={item} viewMode={viewMode} />
            ))}
          </div>

          {/* ปุ่ม "ดูเพิ่มเติม" จะแสดงตลอดเวลาบน Desktop และสลับข้อความบน Mobile */}
          <div className="load-more-container">
            <button className="btn-load-more" onClick={handleLoadMore}>
              {isMobileTablet && visibleCount >= newestList.length ? "แสดงน้อยลง" : "ดูเพิ่มเติม"}
            </button>
          </div>
        </section>
      </main>
      <footer className="footer">
        <p>Copyright © 2025 | <a href="#">SEDA</a></p>
      </footer>
    </div>
  );
}

export default Home;