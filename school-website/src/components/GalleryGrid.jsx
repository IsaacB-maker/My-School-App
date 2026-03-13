function GalleryGrid() {
  return (
    <div className="gallery-grid">
      {[1,2,3,4,5,6].map((item) => (
        <div key={item} className="gallery-item"></div>
      ))}
    </div>
  );
}

export default GalleryGrid;
