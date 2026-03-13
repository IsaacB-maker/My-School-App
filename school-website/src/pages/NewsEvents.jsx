import SectionTitle from "../components/SectionTitle";

function NewsEvents() {
  return (
    <section className="page page-alt">
      <div className="page-content">
        <SectionTitle
          title="News & Events"
          subtitle="Stay updated with school activities"
        />

        <div className="news-item">
          <h3>Opening Day Ceremony</h3>
          <p>School reopens on 5th February.</p>
        </div>

        <div className="news-item">
          <h3>Sports Day</h3>
          <p>Annual sports competition coming soon.</p>
        </div>
      </div>
    </section>
  );
}

export default NewsEvents;
