import resumePdf from "../../assets/Safiddine-Abdelfetah.pdf";
import { PROFILE, SOCIALS } from "../../data/content";
import Form from "./Form";
import styles from "./Contact.module.css";

function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className={`container spine ${styles.grid}`}>
        <div>
          <h2 id="contact-heading">Get in touch</h2>
          <p className={styles.intro}>
            Write in English, French or Arabic.
          </p>
          <div className={styles.direct}>
            <a href={`mailto:${PROFILE.email}`} className={styles.email}>
              {PROFILE.email}
            </a>
            <a href={`tel:${PROFILE.phone.replaceAll(" ", "")}`}>
              {PROFILE.phone}
            </a>
            <a href={SOCIALS.linkedin}>LinkedIn</a>
            <a href={SOCIALS.github}>GitHub</a>
            <a href={resumePdf} download="Safiddine-Abdelfetah.pdf">
              Download CV (PDF)
            </a>
          </div>
        </div>
        <Form />
      </div>
    </section>
  );
}

export default Contact;
