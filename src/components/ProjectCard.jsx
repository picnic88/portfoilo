import pddicle from "../assets/pddicle.png";
import pddicle1 from "../assets/pddicle.png"
import pddicle2 from "../assets/pddicle2.png"
import mongle from "../assets/mongle.png";
import learninglm from "../assets/learningLM.png";
import ainterview from "../assets/ainterview.png";
import saveanimal from "../assets/saveAnimal.png";


export default function ProjectCard({ project, onSelect }) {
  const prjBanner = {
    pddicle: [pddicle, pddicle1, pddicle2],
    mongle: [mongle],
    learninglm: [learninglm],
    ainterview: [ainterview],
    saveanimal: [saveanimal],
  };

  return (
    <button className="project-card" onClick={() => onSelect(project)}>
      <span className={`project-image`}>
        <img src={prjBanner[project.imgName][0]} />
        <small>{project.kind.toUpperCase()} · 2026</small>
        <b>{prjBanner[project.art]}</b><i>↗</i>
      </span>
      <span className="card-meta"><b>{project.name}</b><small>{project.kind == 'web' ? 'web' : project.kind == 'app' ? 'app' : 'web/app'}</small></span>
      <span className="card-date">{project.date}</span>
      <span className="card-desc">{project.summary}</span>
      <span className="tech-icons">{project.tech.map(tech => <i key={tech}>{tech}</i>)}</span>
    </button>
  );
}
