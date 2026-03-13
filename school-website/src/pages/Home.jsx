import Hero from "../components/Hero";
import SectionTitle from "../components/SectionTitle";
import Card from "../components/Card";
import Staff from "../components/Staff";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Why Choose Us Section */}
      <section className="page page-alt">
        <div className="page-content">
          <SectionTitle
            title="Why Choose Bright Future School?"
            subtitle="Excellence, Discipline, and Holistic Education"
          />

          <div className="cards">
            <Card title="Qualified Teachers" description="Our teachers are highly trained and dedicated." />
            <Card title="Modern Facilities" description="We provide the best learning environment for our students." />
            <Card title="Strong Values" description="Discipline, Integrity, and Academic Excellence." />
          </div>
        </div>
      </section>

      {/* Staff Section */}
      <Staff />
    </>
  );
}

export default Home;
