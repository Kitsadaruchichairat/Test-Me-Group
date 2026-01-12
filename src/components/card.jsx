import React from "react";

const Card = ({ item, viewMode, isMostViewer }) => {
  return (
    <div className={`custom-card ${viewMode}`}>
      <div className="card-img-wrapper">
        <img src={item.image} alt={item.title} />

        {/* 1. แสดง Overlay ทับบนรูป เฉพาะ Most Viewer เท่านั้น */}
        {isMostViewer && (
          <div className="card-image-overlay">
            <span className="overlay-title">{item.title}</span>
          </div>
        )}
      </div>

      <div className="card-body">
        {/* 2. แสดงหัวข้อ "ใต้รูป" เฉพาะส่วน Newest เท่านั้น */}
        {!isMostViewer && (
          <h3 className="card-title-newest">{item.title}</h3>
        )}

        <p className="card-text">{item.description}</p>

        <div className="card-info">
          <span>
            <img src="/Date_range_light.png" alt="date" /> {item.date}
          </span>
          <span>
            <img src="/Eye_light.png" alt="views" /> {item.views}
          </span>
        </div>

        <button className="tag-btn">{item.category}</button>
      </div>
    </div>
  );
};

export default Card;