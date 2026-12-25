import { useState } from 'react';
import { useLang } from '../contexts/LanguageContext';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import FilterBar from '../components/FilterBar';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const { t } = useLang();

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.categories.includes(activeFilter));

  return (
    <>
      <div className="pagehead">
        <div className="wrap">
          <h1>{t('nav.projects')}</h1>
          <p className="lead">Neuf réalisations, de la plateforme d'entreprise au projet académique, où l'IA et l'expérience utilisateur avancent ensemble.</p>
          <FilterBar activeFilter={activeFilter} onFilterChange={setActiveFilter} />
        </div>
      </div>
      <section className="sub">
        <div className="wrap">
          <div className="proj three" id="grid">
            {filteredProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
