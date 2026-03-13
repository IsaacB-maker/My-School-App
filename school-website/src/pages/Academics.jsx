import SectionTitle from "../components/SectionTitle";
import Card from "../components/Card";

function Academics() {
  return (
    <section className="page page-alt">
      <div className="page-content">
        <SectionTitle
          title="Our Academic Programs"
          subtitle="Structured learning at every stage"
        />

        <div className="cards">
          <Card title="Pre-Primary" description="Early childhood development" />
          <Card title="Primary" description="Strong academic foundation" />
          <Card title="Secondary" description="Preparing future leaders" />
        </div>
      </div>
    </section>
  );
}

export default Academics;
