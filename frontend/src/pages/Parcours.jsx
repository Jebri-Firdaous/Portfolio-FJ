import { Link } from 'react-router-dom';
import { useLang } from '../contexts/LanguageContext';
import { experiences } from '../data/experiences';
import TimelineItem from '../components/TimelineItem';

const professionalExperiences = experiences.filter(e => e.type === 'professional');
const educationExperiences = experiences.filter(e => e.type === 'education');
const associationExperiences = experiences.filter(e => e.type === 'association');

export default function Parcours() {
  const { t } = useLang();

  return (
    <>
      <div className="pagehead">
        <div className="wrap">
          <h1>{t('nav.parcours')}</h1>
          <p className="lead">Six ans entre bancs d'école, stages et premiers projets d'ingénieure, avec un engagement constant dans le design et la communication.</p>
        </div>
      </div>
      <section className="sub">
        <div className="wrap">
          <h2>Expériences professionnelles</h2>
          <div className="tl">
            {professionalExperiences.map((exp) => (
              <TimelineItem key={exp.id} experience={exp} />
            ))}
          </div>
        </div>
      </section>
      <section className="sub skills">
        <div className="wrap">
          <h2>Formation</h2>
          <div className="two">
            {educationExperiences.map((exp) => (
              <div key={exp.id} className="card">
                <h3>{exp.position}</h3>
                <div className="co">{exp.company}</div>
                <p className="d">{exp.description}</p>
              </div>
            ))}
            <div className="card">
              <h3>Langues</h3>
              <div className="co"></div>
              <p className="d">Arabe (langue maternelle), français (B2), anglais (B2), allemand (B1).</p>
            </div>
          </div>
        </div>
      </section>
      <section className="sub">
        <div className="wrap">
          <h2>Engagements associatifs</h2>
          <p className="lead">Médias, design et gestion d'équipe dans quatre clubs de l'ISI.</p>
          <div className="two">
            {associationExperiences.map((exp) => (
              <div key={exp.id} className="card">
                <h3>{exp.position}</h3>
                <div className="co">{exp.company}</div>
                <p className="d">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section style={{ padding: 0 }}>
        <div className="wrap">
          <div className="band">
            <div className="sp"><h2>Un poste ou une mission en vue ?</h2><p>Parlons de ce que je peux construire pour votre équipe.</p></div>
            <Link to="/contact" className="btn">{t('contact.cta')}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
