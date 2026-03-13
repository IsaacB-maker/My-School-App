function NewsCard({ title, date, description }) {
  return (
    <div className="news-card">
      <span>{date}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default NewsCard;
