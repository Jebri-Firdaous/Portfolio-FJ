import { useState, useRef } from 'react';
import { useLang } from '../contexts/LanguageContext';
import { profile } from '../data/profile';

export default function ContactForm() {
  const { t } = useLang();
  const [showMessage, setShowMessage] = useState(false);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const subjectRef = useRef(null);
  const messageRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = nameRef.current.value.trim();
    const email = emailRef.current.value.trim();
    const subject = subjectRef.current.value.trim() || 'Prise de contact';
    const message = messageRef.current.value.trim();

    if (!name || !email || !message) {
      [nameRef, emailRef, messageRef].forEach(ref => {
        if (ref.current) {
          ref.current.style.borderColor = ref.current.value.trim() ? '' : '#d92d3a';
        }
      });
      return;
    }

    const body = message + '\n\n' + name + ' (' + email + ')';
    setShowMessage(true);
    window.location.href = `mailto:${profile.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="fm" id="cf" noValidate onSubmit={handleSubmit}>
      <div className="row2">
        <div>
          <label htmlFor="n">{t('contact.name')}</label>
          <input className="in" id="n" ref={nameRef} required autoComplete="name" />
        </div>
        <div>
          <label htmlFor="e">{t('contact.emailLabel')}</label>
          <input className="in" id="e" type="email" ref={emailRef} required autoComplete="email" />
        </div>
      </div>
      <div>
        <label htmlFor="s">{t('contact.subject')}</label>
        <input className="in" id="s" ref={subjectRef} placeholder="Offre d'emploi, mission, collaboration…" />
      </div>
      <div>
        <label htmlFor="m">{t('contact.message')}</label>
        <textarea className="in" id="m" ref={messageRef} required></textarea>
      </div>
      <p className="okmsg" id="ok" role="status" style={{ display: showMessage ? 'block' : 'none' }}>
        Votre messagerie s'ouvre avec le message prêt à envoyer.
      </p>
      <button className="btn b1" type="submit" style={{ alignSelf: 'flex-start' }}>
        {t('contact.send')}
      </button>
    </form>
  );
}
