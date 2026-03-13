function ContactForm() {
  return (
    <form className="contact-form">
      <input type="text" placeholder="Full Name" />
      <input type="email" placeholder="Email Address" />
      <textarea placeholder="Your Message"></textarea>
      <button type="submit">Send Message</button>
    </form>
  );
}

export default ContactForm;
