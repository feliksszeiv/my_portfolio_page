import { useEffect, useRef } from 'react';
import type { Artwork } from '../data/artworks';

interface Props {
  artworks: Artwork[];
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
}

export default function Lightbox({ artworks, index, onClose, onChange }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const art = artworks[index];
  const go = (delta: number) => onChange((index + delta + artworks.length) % artworks.length);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      opener?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={art.title} onClick={onClose}>
      <button ref={closeRef} type="button" className="lightbox__close" onClick={onClose} aria-label="Close">
        ×
      </button>
      {artworks.length > 1 && (
        <>
          <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous artwork">
            ‹
          </button>
          <button type="button" className="lightbox__nav lightbox__nav--next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next artwork">
            ›
          </button>
        </>
      )}
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={art.full} alt={art.alt} />
        <figcaption>{art.title}</figcaption>
      </figure>
    </div>
  );
}
