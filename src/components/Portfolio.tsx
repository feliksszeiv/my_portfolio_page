import { useState } from 'react';
import { categories, type Artwork, type Category } from '../data/artworks';
import PortfolioCategory from './PortfolioCategory';
import ArtworkPreview from './ArtworkPreview';
import Lightbox from './Lightbox';

export default function Portfolio() {
  const [openId, setOpenId] = useState<Category['id'] | null>(null);
  // Keeps the last opened gallery rendered while the panel animates closed
  const [shownId, setShownId] = useState<Category['id']>(categories[0].id);
  const [lightbox, setLightbox] = useState<{ list: Artwork[]; index: number } | null>(null);

  const shown = categories.find((c) => c.id === shownId)!;

  const toggle = (id: Category['id']) => {
    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
      setShownId(id);
      // Gallery sits below the columns, so bring it into view
      requestAnimationFrame(() => document.getElementById('gallery-panel')?.scrollIntoView({ block: 'start' }));
    }
  };

  const openArtwork = (list: Artwork[]) => (art: Artwork) => setLightbox({ list, index: list.indexOf(art) });

  return (
    <section id="portfolio" className="portfolio" aria-labelledby="portfolio-title">
      <div className="section-head">
        <h2 id="portfolio-title">Portfolio</h2>
      </div>

      <div className="portfolio__columns">
        {categories.map((cat) => (
          <PortfolioCategory
            key={cat.id}
            category={cat}
            expanded={openId === cat.id}
            onToggle={toggle}
            onOpenArtwork={openArtwork(cat.artworks)}
          />
        ))}
      </div>

      <div id="gallery-panel" className={`gallery ${openId ? 'gallery--open' : ''}`} aria-hidden={!openId} inert={!openId}>
        <div className="gallery__inner">
          <div className="gallery__bar">
            <h3>{shown.title}</h3>
            <div className="gallery__tabs" role="group" aria-label="Switch gallery">
              {categories.map((c) => (
                <button key={c.id} type="button" className={c.id === shownId ? 'is-active' : ''} onClick={() => toggle(c.id)}>
                  {c.title}
                </button>
              ))}
            </div>
            <button type="button" className="gallery__close" onClick={() => setOpenId(null)}>
              Close gallery
            </button>
          </div>
          <div className="gallery__masonry">
            {shown.artworks.map((art) => (
              <ArtworkPreview key={art.id} artwork={art} onOpen={openArtwork(shown.artworks)} />
            ))}
          </div>
        </div>
      </div>

      {lightbox && (
        <Lightbox
          artworks={lightbox.list}
          index={lightbox.index}
          onClose={() => setLightbox(null)}
          onChange={(index) => setLightbox({ ...lightbox, index })}
        />
      )}
    </section>
  );
}
