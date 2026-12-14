import { useState } from 'react';
import Header from './components/Header';
import ProjectModal from './components/ProjectModal';
import AboutSection from './sections/AboutSection';
import SkillsSection from './sections/SkillsSection';
import ProjectsSection from './sections/ProjectsSection';
import ContactSection from './sections/ContactSection';
import Activity from './sections/Activity';

export default function App() {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <Header />
      <main>
        <AboutSection />
        <Activity />
        <SkillsSection />
        <ProjectsSection filter={filter} setFilter={setFilter} onSelect={setSelectedProject} />
        <ContactSection />
      </main>
      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </>
  );
}
