import { skills } from '../data/portfolio';

export default function SkillsSection() {
  return (
    <section className="skills-section" id="skills">
      <h2>Skills</h2>
      <div className="skill-list">{skills.map(([name, description]) => (
        <details key={name}><summary>{name}<span>＋</span></summary><p>{description}</p></details>
      ))}</div>
    </section>
  );
}
