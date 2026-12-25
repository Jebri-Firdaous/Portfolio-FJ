import { useLang } from '../contexts/LanguageContext';
import { filterOptions } from '../data/projects';

export default function FilterBar({ activeFilter, onFilterChange }) {
  const { t } = useLang();

  const translatedOptions = filterOptions.map(opt => ({
    ...opt,
    label: t(`proj.${opt.id}`)
  }));

  return (
    <div className="filters" role="group" aria-label="Filtrer par catégorie">
      {translatedOptions.map(option => (
        <button
          key={option.id}
          className={`fbtn ${activeFilter === option.id ? 'on' : ''}`}
          onClick={() => onFilterChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
