import SectionTitle from "../components/SectionTitle";

function Contact() {
  return (
    <section className="page page-alt">
      <div className="page-content">
        <SectionTitle
          title="Contact Us"
          subtitle="We’d love to hear from you"
        />

        <div className="contact-box">
          <p><strong>Email:</strong> info@brightfutureschool.com</p>
          <p><strong>Phone:</strong> +256 700 000 000</p>
          <p><strong>Location:</strong> Kampala, Uganda</p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
