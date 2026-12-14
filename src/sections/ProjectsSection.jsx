import { projectFilters, projects } from '../data/portfolio';
import ProjectCard from '../components/ProjectCard';

export default function ProjectsSection({ filter, setFilter, onSelect }) {
  const visibleProjects = projects.filter(project =>
    filter === 'all' || (filter === 'featured' ? project.featured : project.kind === filter)
  );

  return (
    <section className="projects-section" id="projects">
      <div className="section-head"><h2>Projects</h2><p>프로젝트를 클릭하면 상세 내용을 확인할 수 있습니다.</p></div>
      <div className="filters">{projectFilters.map(([key, label]) => (
        <button className={filter === key ? 'active' : ''} key={key} onClick={() => setFilter(key)}>{label}</button>
      ))}</div>
      <div className="project-grid">{visibleProjects.map(project => (
        <ProjectCard key={project.name} project={project} onSelect={onSelect} />
      ))}</div>
    </section>
  );
}
