import manifest from './artManifest.json';

export interface Artwork {
  id: string;
  title: string;
  alt: string;
  thumb: string;
  full: string;
  width: number;
  height: number;
}

export interface Category {
  id: 'concept' | 'illustration' | '3d';
  title: string;
  blurb: string;
  artworks: Artwork[];
}

type Key = keyof typeof manifest;

const art = (key: Key, title: string, alt: string): Artwork => {
  const base = `${import.meta.env.BASE_URL}art/${key}`;
  return {
    id: key,
    title,
    alt,
    thumb: `${base}-thumb.webp`,
    full: `${base}-full.webp`,
    width: manifest[key].width,
    height: manifest[key].height,
  };
};

export const categories: Category[] = [
  {
    id: 'concept',
    title: 'Concept Art',
    blurb: 'Characters, creatures and worlds, from first sketch to polished design.',
    artworks: [
      art('concept-art-illustration125', 'Main Character Concept', 'Character concept sheet of a green-haired girl with a mechanical pistol'),
      art('concept-art-portfolio-pro-sketch', 'Forest Creature Lineup', 'Lineup of stylised plant and mushroom creatures'),
      art('concept-art-screenshot-2026-11-10-235746', 'Ruins and Cloaks', 'Painted sketch of cloaked figures beneath a ruined tower'),
      art('concept-art-illustration83', 'Mechanical Pod Study', 'Line drawing of a bubble-domed mechanical vehicle with a small passenger'),
      art('concept-art-illustration200', 'Rooftop Silhouette', 'Ink silhouette of a woman sitting with a drink'),
      art('concept-art-screenshot-2026-11-27-002546', 'Armour Material Study', 'Material study of a red and blue armour piece'),
    ],
  },
  {
    id: 'illustration',
    title: 'Illustration',
    blurb: 'Finished illustrations with mood, colour and character.',
    artworks: [
      art('illustration-cristmas-illustration-scedule-full-illustration1', 'Christmas Schedule', 'Illustrated Christmas schedule poster with a girl in a Santa hat'),
      art('illustration-screenshot-2026-03-15-192709', 'Portrait Study', 'Painted portrait of a girl with brown hair'),
      art('illustration-screenshot-2026-05-07-111553', 'Neon Portrait', 'Portrait lit in orange and blue neon light'),
      art('illustration-illustration199-4', 'Halloween Sketch', 'Line illustration of costumed characters with Start School Halloween lettering'),
      art('illustration-screenshot-2026-07-28-151533', 'Figure Gesture', 'Line drawing of a figure in a dynamic pose'),
    ],
  },  {
    id: '3d',
    title: '3D / AI',
    blurb: 'Turnarounds and 3D presentations, from creature to prop.',
    artworks: [
      art('3d-illustration208', 'Dragon Turnaround', 'Turnaround sheet of a blue dragon from side, front and back'),
      art('3d-screenshot-2026-11-26-113436', 'Character Turnaround', 'Front, side and back views of a character in a brown robe'),
      art('3d-illustration210', 'Four-Poster Bed', 'Turnaround of an ornate wooden bed'),
      art('3d-screenshot-2026-11-25-110536', 'Treasure Sack', 'Prop sheet of a woven sack with material swatches'),
    ],
  },
];
