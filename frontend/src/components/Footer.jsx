import { Link } from 'react-router-dom';
import { useLang } from '../contexts/LanguageContext';
import { profile } from '../data/profile';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer>
      <div className="wrap">
        <div className="fg">
          <div>
            <div className="logo"><i>FJ</i>Firdaous Jebri</div>
            <span className="script">Where ideas bloom</span>
          </div>
          <div>
            <b>{t('footer.nav')}</b>
            <Link to="/">{t('nav.home')}</Link>
            <Link to="/projets">{t('nav.projects')}</Link>
            <Link to="/parcours">{t('nav.parcours')}</Link>
            <Link to="/contact">{t('nav.contact')}</Link>
          </div>
          <div>
            <b>{t('footer.contact')}</b>
            <a href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a>
            <span>{profile.contact.phone}</span>
          </div>
          <div>
            <b>{t('footer.social')}</b>
            <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <span>{profile.contact.location}</span>
          </div>
        </div>
        <div className="legal">{t('footer.legal')}</div>
      </div>
    </footer>
  );
}
