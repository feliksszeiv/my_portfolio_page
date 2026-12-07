import { useState } from 'react';
import PhoenixLogo from './PhoenixLogo';

export interface NavItem {
  id: string;
  label: string;
}

interface Props {
  items: NavItem[];
  activeId: string;
}

export default function Navigation({ items, activeId }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <header className={`nav ${open ? 'nav--open' : ''}`}>
      <a className="nav__brand" href="#welcome" onClick={() => setOpen(false)} aria-label="Cobalt Phoenix Team, back to top">
        <PhoenixLogo className="nav__logo" />
      </a>
      <button
        type="button"
        className="nav__toggle"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="nav-links"
        aria-label="Toggle navigation menu"
      >
        <span />
        <span />
        <span />
      </button>
      <nav id="nav-links" className="nav__links" aria-label="Main">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={item.id === activeId ? 'is-active' : ''}
            aria-current={item.id === activeId ? 'true' : undefined}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
