import { SKILLS } from "../../data/content";
import styles from "./Skills.module.css";

function Skills() {
  return (
    <section
      id="skills"
      className="section container spine"
      aria-labelledby="skills-heading"
    >
      <h2 id="skills-heading" className="sticky">Skills, and where I used them</h2>
      <dl className="rows">
        {SKILLS.map((skill) => (
          <div key={skill.area}>
            <dt className={styles.area}>{skill.area}</dt>
            <dd>
              <p>{skill.items}</p>
              <p className="note">Used in {skill.where}</p>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default Skills;
