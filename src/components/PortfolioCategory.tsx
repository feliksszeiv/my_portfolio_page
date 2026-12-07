import type { Artwork, Category } from '../data/artworks';
import ArtworkPreview from './ArtworkPreview';

const PREVIEW_COUNT = 3;

interface Props {
  category: Category;
  expanded: boolean;
  onToggle: (id: Category['id']) => void;
  onOpenArtwork: (artwork: Artwork) => void;
}

export default function PortfolioCategory({ category, expanded, onToggle, onOpenArtwork }: Props) {
  return (
    <article className={`category ${expanded ? 'category--active' : ''}`}>
      <h3 className="category__title">{category.title}</h3>
      <p className="category__blurb">{category.blurb}</p>
      <button
        type="button"
        className="category__toggle"
        aria-expanded={expanded}
        aria-controls="gallery-panel"
        onClick={() => onToggle(category.id)}
      >
        {expanded ? 'Close' : `View all (${category.artworks.length})`}
      </button>
      <div className="category__previews">
        {category.artworks.slice(0, PREVIEW_COUNT).map((art) => (
          <ArtworkPreview key={art.id} artwork={art} onOpen={onOpenArtwork} />
        ))}
      </div>
    </article>
  );
}
