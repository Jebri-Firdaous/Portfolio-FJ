import { Link } from 'react-router-dom';
import { useLang } from '../contexts/LanguageContext';
import { profile } from '../data/profile';
import { skillCategories } from '../data/skills';
import { projects } from '../data/projects';
import { experiences } from '../data/experiences';
import Hero from '../components/Hero';
import Dock from '../components/Dock';
import ProjectCard from '../components/ProjectCard';
import SkillGroup from '../components/SkillGroup';
import TimelineItem from '../components/TimelineItem';

const featuredProjects = projects.filter(p => p.featured).slice(0, 4);
const professionalExperiences = experiences.filter(e => e.type === 'professional').slice(0, 5);


export default function Home() {
  const { t } = useLang();

  return (
    <>
      <Hero />
      <Dock />

      <section id="apropos">
        <div className="wrap about">
          <div>
            <h2>{t('about.title')}</h2>
            <p className="lead">{profile.aboutText}</p>
            <p className="lead" style={{ marginTop: 16 }}>{profile.languages}</p>
          </div>
          <div className="stats">
            <div className="card"><div className="kpi">{profile.stats.stages}</div><p className="m">{t('about.stat1')}</p></div>
            <div className="card"><div className="kpi">{profile.stats.projects}</div><p className="m">{t('about.stat2')}</p></div>
            <div className="card"><div className="kpi">{profile.stats.technologies}</div><p className="m">{t('about.stat3')}</p></div>
            <div className="card"><div className="kpi">{profile.stats.languages}</div><p className="m">{t('about.stat4')}</p></div>
          </div>
        </div>
      </section>

      <section id="competences" className="skills">
        <div className="wrap">
          <h2>{t('skills.title')}</h2>
          <p className="lead">{t('skills.lead')}</p>
          <div className="sk-grid">
            {skillCategories.map((category, i) => (
              <SkillGroup key={i} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section id="projets">
        <div className="wrap">
          <h2>{t('proj.title')}</h2>
          <p className="lead">{t('proj.lead')}</p>
          <div className="proj">
            {featuredProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
          <div className="more"><Link to="/projets" className="btn b2">{t('proj.more')}</Link></div>
        </div>
      </section>

      <section id="parcours" className="skills">
        <div className="wrap">
          <h2>{t('parcours.title')}</h2>
          <div className="tl">
            {professionalExperiences.map((exp, i) => (
              <TimelineItem key={exp.id} experience={exp} isFirst={i === 0} />
            ))}
          </div>
          <div className="more"><Link to="/parcours" className="btn b2">{t('parcours.more')}</Link></div>
        </div>
      </section>

      <section id="contact" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <div className="band">
            <div className="sp"><h2>{t('contact.title')}</h2><p>{t('contact.lead')}</p></div>
            <Link to="/contact" className="btn">{t('contact.cta')}</Link>
          </div>
        </div>
      </section>
    </>
  );
}

