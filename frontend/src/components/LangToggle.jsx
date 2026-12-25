import { useLang } from '../contexts/LanguageContext';

const LANGS = ['FR', 'EN', 'AR'];
const LANG_CODES = ['fr', 'en', 'ar'];

export default function LangToggle() {
  const { lang, setLang } = useLang();
  const idx = LANG_CODES.indexOf(lang);

  const handleClick = () => {
    const nextIdx = (idx + 1) % LANGS.length;
    setLang(LANG_CODES[nextIdx]);
  };

  return (
    <button
      className="lang"
      id="langBtn"
      type="button"
      aria-label={`Changer de langue : ${LANGS[idx]}`}
      onClick={handleClick}
    >
      {LANGS[idx]}
    </button>
  );
}
