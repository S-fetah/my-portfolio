import resumePdf from "../../assets/Safiddine-Abdelfetah.pdf";
import { PROFILE, SOCIALS } from "../../data/content";
import SmartImage from "../common/SmartImage";
import styles from "./Hero.module.css";

function Hero() {
  return (
    <section
      className={`container spine ${styles.hero}`}
      aria-labelledby="hero-heading"
    >
      <figure className={styles.portrait}>
        <SmartImage
          image="profile"
          alt={`Portrait of ${PROFILE.name}`}
          sizes="(min-width: 960px) 400px, 112px"
          className={styles.photo}
          priority
        />
        <figcaption>
          <strong>{PROFILE.name}</strong>
          <span>{PROFILE.roleLine}</span>
        </figcaption>
      </figure>

      <div className={styles.statement}>
        <h1 id="hero-heading">
          I build booking, payment and rental systems, from the database to the
          screen.
        </h1>
        <p className={styles.lead}>
          I work on Fennec Booking&apos;s travel platform and build my own
          products alongside it. I&apos;m open to full-stack and backend roles,
          remote or on-site.
        </p>
        <div className={styles.actions}>
          <a
            href={resumePdf}
            download="Safiddine-Abdelfetah.pdf"
            className="button"
          >
            Download CV
          </a>
          <a href={`mailto:${PROFILE.email}`} className="button buttonQuiet">
            Email me
          </a>
          <span className={styles.profiles}>
            <a href={SOCIALS.linkedin}>LinkedIn</a>
            <a href={SOCIALS.github}>GitHub</a>
          </span>
        </div>
        <dl className={styles.facts}>
          <div>
            <dt>Now</dt>
            <dd>Fennec Booking, since October 2025</dd>
          </div>
          <div>
            <dt>Mostly with</dt>
            <dd>Node.js, TypeScript, PostgreSQL, React</dd>
          </div>
          <div>
            <dt>Based in</dt>
            <dd>{PROFILE.location} (UTC+1)</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export default Hero;
