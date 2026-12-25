import { PROFILE } from "../../data/content";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={`container spine ${styles.footer}`}>
      <p>
        © {new Date().getFullYear()} {PROFILE.name}
      </p>
      <p>{PROFILE.location}</p>
    </footer>
  );
}

export default Footer;
