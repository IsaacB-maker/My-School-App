import SectionTitle from "../components/SectionTitle";
import Staff from "../components/Staff";

function AboutUs() {
  return (
    <section className="page">
      <div className="page-content">
        {/* About School Section */}
        <SectionTitle
          title="About Our School"
          subtitle="Who we are and what we stand for"
        />

        <p className="about-text">
          Bright Future School is committed to nurturing learners academically, morally, 
          and socially in a safe and supportive environment. Our aim is to produce 
          well-rounded leaders of tomorrow.
        </p>

        {/* Core Values */}
        <div className="about-values">
          <div>Discipline</div>
          <div>Integrity</div>
          <div>Academic Excellence</div>
        </div>

        {/* Staff Section */}
        <Staff />
      </div>
    </section>
  );
}

export default AboutUs;
