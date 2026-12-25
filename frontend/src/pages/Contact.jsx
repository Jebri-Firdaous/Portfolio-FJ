import { useLang } from '../contexts/LanguageContext';
import { profile } from '../data/profile';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  const { t } = useLang();

  return (
    <>
      <div className="pagehead">
        <div className="wrap">
          <span className="script">Where ideas bloom</span>
          <h1>{t('contact.title')}</h1>
          <p className="lead">{t('contact.lead')}</p>
        </div>
      </div>
      <section className="sub">
        <div className="wrap cgrid">
          <div className="infos">
            <a className="info" href={`mailto:${profile.contact.email}`}>
              <span className="chip">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="5" width="18" height="14" rx="2"/>
                  <path d="m3 7 9 6 9-6"/>
                </svg>
              </span>
              <span><small>{t('contact.email')}</small><b>{profile.contact.email}</b></span>
            </a>
            <a className="info" href={`tel:${profile.contact.phone.replace(/\s/g, '')}`}>
              <span className="chip">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>
                </svg>
              </span>
              <span><small>{t('contact.phone')}</small><b>{profile.contact.phone}</b></span>
            </a>
            <a className="info" href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer">
              <span className="chip">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="3"/>
                  <path d="M8 11v5M8 8v.01M12 16v-5m0 2a2 2 0 0 1 4 0v3"/>
                </svg>
              </span>
              <span><small>{t('contact.linkedin')}</small><b>linkedin.com/in/firdaous-jebri1998</b></span>
            </a>
            <div className="info">
              <span className="chip">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/>
                  <circle cx="12" cy="10" r="2.5"/>
                </svg>
              </span>
              <span><small>{t('contact.location')}</small><b>{profile.contact.location}</b></span>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
