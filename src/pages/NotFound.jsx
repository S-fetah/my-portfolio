import { useMemo } from "react";
import Link from "../router/Link";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { PROFILE } from "../data/content";
import { getMetaForPath, SITE_URL } from "../lib/seo";
import styles from "./NotFound.module.css";

function NotFound() {
  const meta = useMemo(
    () => ({
      ...getMetaForPath("/"),
      title: `Page not found | ${PROFILE.name}`,
      canonical: `${SITE_URL}/404`,
      noindex: true,
    }),
    []
  );
  useDocumentMeta(meta);

  return (
    <section className={`container ${styles.page}`}>
      <h1>Page not found</h1>
      <p>The address may be wrong, or the page may have been removed.</p>
      <Link to="/" className="button">
        Go to the home page
      </Link>
    </section>
  );
}

export default NotFound;
