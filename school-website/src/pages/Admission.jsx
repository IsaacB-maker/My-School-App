import SectionTitle from "../components/SectionTitle";

function Admission() {
  return (
    <section className="page">
      <div className="page-content">
        <SectionTitle
          title="Admissions"
          subtitle="Join our learning community"
        />

        <ul className="admission-list">
          <li>Completed application form</li>
          <li>Previous school report</li>
          <li>Birth certificate copy</li>
        </ul>

        <button className="admission-btn">Apply Now</button>
      </div>
    </section>
  );
}

export default Admission;
