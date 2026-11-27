import { FilterCategory } from '../types';

interface PortfolioFilterProps {
  activeFilter: FilterCategory;
  onFilterChange: (cat: FilterCategory) => void;
  totalCount: number;
}

export function PortfolioFilter({ activeFilter, onFilterChange, totalCount }: PortfolioFilterProps) {
  const categories = [
    { key: 'huid', label: 'Tattoos (Huid)' },
    { key: 'doek', label: 'Schilderijen (Doek)' },
    { key: 'studio', label: 'Studio (In de cel)' },
    { key: 'building', label: 'Gebouw (Wolvenplein)' },
    { key: 'drone', label: 'Drone (Luchtbeelden)' },
    { key: 'alles', label: `Alles (${totalCount})` }
  ] as const;

  return (
    <div className="portfolio-controls" role="group" aria-label="Filter portfolio">
      {categories.map((cat) => (
        <button
          key={cat.key}
          type="button"
          className={`filter-button ${activeFilter === cat.key ? 'active' : ''}`}
          aria-pressed={activeFilter === cat.key}
          onClick={() => onFilterChange(cat.key as FilterCategory)}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
