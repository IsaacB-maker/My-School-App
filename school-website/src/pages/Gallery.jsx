import SectionTitle from "../components/SectionTitle";

function Gallery() {
  return (
    <section className="page">
      <div className="page-content">
        <SectionTitle title="Gallery" subtitle="School life in pictures" />

        <div className="gallery-grid">
          <div className="gallery-box" />
          <div className="gallery-box" />
          <div className="gallery-box" />
          <div className="gallery-box" />
        </div>
      </div>
    </section>
  );
}

export default Gallery;
