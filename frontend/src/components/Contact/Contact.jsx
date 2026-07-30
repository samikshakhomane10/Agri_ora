import "./Contact.css";

function Contact({ language = "en" }) {
const text = {
en: {
title1: "Contact",
title2: "Us",
description: "We'd love to hear from you. Get in touch with us.",
info: "📞 Contact Information",
name: "Your Name",
email: "Your Email",
subject: "Subject",
message: "Your Message",
send: "Send Message",
},

hi: {
  title1: "हमसे",
  title2: "संपर्क करें",
  description:
    "हमें आपकी बात सुनकर खुशी होगी। हमसे संपर्क करें।",
  info: "📞 संपर्क जानकारी",
  name: "आपका नाम",
  email: "आपका ईमेल",
  subject: "विषय",
  message: "आपका संदेश",
  send: "संदेश भेजें",
},

mr: {
  title1: "आमच्याशी",
  title2: "संपर्क करा",
  description:
    "आम्हाला तुमच्याकडून ऐकायला आवडेल. आमच्याशी संपर्क करा.",
  info: "📞 संपर्क माहिती",
  name: "तुमचे नाव",
  email: "तुमचा ईमेल",
  subject: "विषय",
  message: "तुमचा संदेश",
  send: "संदेश पाठवा",
},

};

const t = text[language] || text.en;

return (
<section id="contact" className="contact">

  <h2>
    {t.title1} <span>{t.title2}</span>
  </h2>

  <p className="contact-desc">
    {t.description}
  </p>

  <div className="contact-container">

    <div className="contact-info">

      <h3>{t.info}</h3>

      <p>📍 Pune, Maharashtra, India</p>

      <p>📧 AgriOra@gmail.com</p>

      <p>📱 +91 9356098078</p>

      <p>🕒 Mon - Sat : 9:00 AM - 6:00 PM</p>

    </div>

    <form className="contact-form">

      <input
        type="text"
        placeholder={t.name}
      />

      <input
        type="email"
        placeholder={t.email}
      />

      <input
        type="text"
        placeholder={t.subject}
      />

      <textarea
        rows="5"
        placeholder={t.message}
      ></textarea>

      <button type="submit">
        {t.send}
      </button>

    </form>

  </div>

</section>

);
}

export default Contact;