
import "./Contact.css";
import ContactInformation from "./ContactInformation";

function Contact() {
  return (
    <>
      <section className="contact-hero">
        <div className="contact-overlay"></div>

        <div className="contact-content">
          <span className="contact-tag">
            Welcome To Mumbai Made Tour And Travel....
          </span>

          <h1>Contact Mumbai Made Travels</h1>

          <h2>Every Trip Starts With a Conversation</h2>

          <p>
            Whether you have a destination in mind or just a rough
            idea of what you're looking for, call us, WhatsApp us,
            or fill in the form. We'll get back to you promptly
            and help make your journey special.
          </p>

          <a href="#contact-form" className="contact-button">
            Get In Touch ↗
          </a>
        </div>
      </section>

      <ContactInformation />
    </>
  );
}

export default Contact;
