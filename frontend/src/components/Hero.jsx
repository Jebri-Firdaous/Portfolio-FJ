import { useLang } from '../contexts/LanguageContext';
import { useOrbitRing } from '../hooks/useOrbitRing';
import { useHeroCentering } from '../hooks/useHeroCentering';
import { useWovenName } from '../hooks/useWovenName';

export default function Hero() {
  const { t } = useLang();

  useOrbitRing();
  useHeroCentering();
  useWovenName();

  return (
    <div className="scp" id="scp">
      <h1>
        <span className="hi">I'm</span>
        <span className="br" aria-hidden="true">{`{`}</span>
        <span className="n l">Firdaous</span>
        <br className="mb" />
        <span className="n r">Jebri</span>
        <span className="br" aria-hidden="true">{`}`}</span>
      </h1>
      <div className="stage">
        <div className="field" id="field" aria-hidden="true">
          <div className="spin" id="spin"></div>
          <div className="spin s2" id="spin2"></div>
        </div>
        <img className="sc-d" src="/assets/sculpture.png" alt="Sculpture en marbre d'une femme voilée, bras croisés" width="860" height="1147" />
        <img className="sc-l" src="/assets/sculpture_clair_mode.png" alt="Sculpture en velours rouge d'une femme voilée, bras croisés" width="860" height="1147" />
      </div>
      <div className="side l">
        <div>
          <p>{t('hero.intro')}</p>
          <a className="btn b1" href="#projets">{t('hero.btn')}</a>
        </div>
      </div>
      <div className="side r">
        Full Stack <span style={{ font: 'normal 400 .95em "Josefin Sans", sans-serif' }}>&amp;</span> AI Engineer
        <span className="roles">
          <span>{t('hero.role1')}</span>
          <i>·</i>
          <span>{t('hero.role2')}</span>
        </span>
      </div>
    </div>
  );
}
