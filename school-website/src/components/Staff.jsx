import SectionTitle from "./SectionTitle";

function Staff() {
  const staffMembers = [
    { name: "Mr. John Kato", role: "Head Teacher", image: "https://via.placeholder.com/300" },
    { name: "Ms. Sarah Namusoke", role: "Deputy Head Teacher", image: "https://via.placeholder.com/300" },
    { name: "Mr. David Mugisha", role: "Senior Teacher", image: "https://via.placeholder.com/300" },
    { name: "Ms. Grace Achieng", role: "Matron", image: "https://via.placeholder.com/300" },
  ];

  return (
    <section className="staff-section">
      <SectionTitle
        title="Our Dedicated Staff"
        subtitle="Meet the team shaping the future of our learners"
      />

      <div className="staff-grid">
        {staffMembers.map((staff, index) => (
          <div className="staff-card" key={index}>
            <img src={staff.image} alt={staff.name} />
            <div className="staff-info">
              <h3>{staff.name}</h3>
              <p>{staff.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Staff;  // ✅ THIS IS REQUIRED
