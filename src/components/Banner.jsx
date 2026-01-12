const Banner = ({ data }) => (
  <section className="banner-section">
    <div className="banner-img-wrapper">
      <img src={data.image} alt="Banner" className="full-banner" />
      <div className="banner-overlay">
        {/* จัดกลุ่มเนื้อหาเพื่อแยกซ้าย-ขวา */}
        <div className="banner-overlay-content">
          <p className="banner-title">{data.title}</p>
          <div className="banner-meta">
            <span><img src="/Date_range_light 1.png" alt="date" /> {data.date}</span>
            <span><img src="/Eye_light 1.png" alt="views" /> {data.views} Views</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Banner;