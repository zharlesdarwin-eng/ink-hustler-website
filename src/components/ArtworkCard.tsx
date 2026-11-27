import { Artwork } from '../types';

interface ArtworkCardProps {
  item: Artwork;
  index: number;
  onClick: (index: number) => void;
}

export function ArtworkCard({ item, index, onClick }: ArtworkCardProps) {
  return (
    <article className="work-card scroll-reveal">
      <button
        type="button"
        className="work-image"
        onClick={() => onClick(index)}
      >
        <img src={item.thumb} alt={item.alt} loading="lazy" />
      </button>
      <div className="work-meta">
        <strong>{item.title}</strong>
        <span className="mono">{item.detail}</span>
      </div>
    </article>
  );
}
