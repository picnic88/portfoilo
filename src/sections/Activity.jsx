import { activity } from '../data/portfolio';

export default function Activity() {
  return (
    <section className="skills-section" id="activity">
      <h2>Activity</h2>
      <div className="skill-list">{activity.map(([name, description]) => (
        <details key={name}><summary>{name}</summary><p>{description}</p></details>
      ))}</div>
    </section>
  );
}
