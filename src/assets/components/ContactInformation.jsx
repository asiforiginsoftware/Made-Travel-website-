
import "./ContactInformation.css";

const contactDetails = {
  phone: "",
  email: "",
  whatsapp: "",
  address: "",
};

function ContactInformation() {
  const contacts = [
    {
      icon: "☎",
      title: "Call Us",
      description: "Speak directly with our travel experts.",
      value: contactDetails.phone,
      link: contactDetails.phone
        ? `tel:${contactDetails.phone}`
        : null,
      action: "Call Now",
    },
    {
      icon: "✉",
      title: "Email Us",
      description: "Send us your travel questions.",
      value: contactDetails.email,
      link: contactDetails.email
        ? `mailto:${contactDetails.email}`
        : null,
      action: "Send Email",
    },
    {
      icon: (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 24 24"
    fill="#25D366"
  >
    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.029 18.88c-1.161 0-2.305-.292-3.318-.844l-3.677.964.984-3.595c-.607-1.052-.927-2.246-.926-3.468.001-3.825 3.113-6.937 6.937-6.937 1.856.001 3.598.723 4.907 2.034 1.31 1.311 2.031 3.054 2.03 4.908-.001 3.825-3.113 6.938-6.937 6.938z" />
  </svg>
),
      title: "WhatsApp",
      description: "Get quick assistance with your trip.",
      value: contactDetails.whatsapp,
      link: contactDetails.whatsapp
        ? `https://wa.me/${contactDetails.whatsapp.replace(/\D/g, "")}`
        : null,
      action: "Chat With Us",
    },

    {
      icon: (
        <svg
         xmlns="http://www.w3.org/2000/svg"
         width="30"
         height="30"
         viewBox="0 0 24 24"
         fill="none"
         stroke="#D6B46A"
         strokeWidth="2"
         strokeLinecap="round"
         strokeLinejoin="round"
        >
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="3"/>
        </svg> 
      ),
      title: "Visit Us",
      description: "We would love to help plan your journey.",
      value: contactDetails.address,
      link: null,
      action: "Office Address",
    },
  ];

  return (
    <section className="contact-information">
      <div className="contact-info-container">

        <div className="contact-info-heading">
          <span>WE ARE HERE TO HELP</span>
          <h2>Let's Make Your Next Journey Special</h2>
          <p>
            Have questions about your next adventure?
            Our team is ready to help you plan your journey.
          </p>
        </div>

        <div className="contact-info-grid">
          {contacts.map((contact, index) => (
            <div className="contact-info-card" key={index}>
              <div className="contact-info-icon">
                {contact.icon}
              </div>

              <h3>{contact.title}</h3>
              <p>{contact.description}</p>

              {contact.value ? (
                <div className="contact-info-value">
                  {contact.value}
                </div>
              ) : (
                <div className="contact-info-placeholder">
                  Contact details to be updated
                </div>
              )}

              {contact.link && (
                <a
                  href={contact.link}
                  className="contact-info-link"
                  target={
                    contact.title === "WhatsApp" ? "_blank" : undefined
                  }
                  rel={
                    contact.title === "WhatsApp"
                      ? "noopener noreferrer"
                      : undefined
                  }
                >
                  {contact.action} ↗
                </a>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ContactInformation;
