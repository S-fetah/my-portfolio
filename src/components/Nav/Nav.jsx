import { Moon, Sun } from "lucide-react";
import Link from "../../router/Link";
import { NAV_LINKS, PROFILE } from "../../data/content";
import { useThemeContext } from "../common/ThemeContext";
import styles from "./Nav.module.css";

function Nav() {
  const { theme, toggleTheme } = useThemeContext();
  const nextTheme = theme === "light" ? "dark" : "light";

  return (
    <header className={styles.header}>
      <nav className={`container spine ${styles.nav}`} aria-label="Primary">
        <Link to="/" className={styles.brand}>
          {PROFILE.name}
        </Link>
        <ul className={styles.links}>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link to={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className={styles.theme}
          onClick={toggleTheme}
          aria-label={`Switch to ${nextTheme} theme`}
        >
          {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </nav>
    </header>
  );
}

export default Nav;
