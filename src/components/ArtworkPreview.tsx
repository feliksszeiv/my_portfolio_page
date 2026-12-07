import type { Artwork } from '../data/artworks';

interface Props {
  artwork: Artwork;
  onOpen: (artwork: Artwork) => void;
  priority?: boolean;
}

export default function ArtworkPreview({ artwork, onOpen, priority = false }: Props) {
  return (
    <button type="button" className="artwork" onClick={() => onOpen(artwork)} aria-label={`View ${artwork.title}`}>
      <img
        src={artwork.thumb}
        alt={artwork.alt}
        width={artwork.width}
        height={artwork.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
      <span className="artwork__title">{artwork.title}</span>
    </button>
  );
}
