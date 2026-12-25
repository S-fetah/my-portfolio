import { useMemo } from "react";
import Hero from "../components/Hero/Hero";
import Projects from "../components/projects/Projects";
import Experience from "../components/Experience/Experience";
import Skills from "../components/skills/Skills";
import Contact from "../components/Contact/Contact";
import { getMetaForPath } from "../lib/seo";
import { useDocumentMeta } from "../hooks/useDocumentMeta";

function HomePage() {
  const meta = useMemo(() => getMetaForPath("/"), []);
  useDocumentMeta(meta);

  return (
    <>
      <Hero />
      <Projects />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}

export default HomePage;
