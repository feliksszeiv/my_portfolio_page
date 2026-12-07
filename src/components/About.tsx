import ServicePricing, { type Service } from './ServicePricing';

const services: Service[] = [
  {
    name: 'Concept Art',
    scope: '1-3 variations',
    tiers: [
      { price: 10, label: 'Rough concept / sketch' },
      { price: 20, label: 'Rough render' },
      { price: 35, label: 'Polished concept art' },
    ],
  },
  {
    name: 'Illustration',
    scope: '1-2 characters',
    tiers: [
      { price: 25, label: 'Sketch' },
      { price: 45, label: 'Rough render' },
      { price: 85, label: 'Polished illustration' },
    ],
  },
];

export default function About() {
  return (
    <section id="about" className="about cosmos" aria-labelledby="about-title">
      <h2 id="about-title" className="visually-hidden">
        About us and what we offer
      </h2>
      <div className="about__columns">
        <div className="about__col">
          <h3>About Us</h3>
          <p>Welcome to the beginning, we are a humble new small studio with great ambition.</p>
          <p>Cobalt Phoenix Team is a small developing creative studio.</p>
        </div>
        <div className="about__col">
          <h3>What We Offer</h3>
          {services.map((s) => (
            <ServicePricing key={s.name} service={s} />
          ))}
        </div>
        <div className="about__col">
          <h3>Partnerships</h3>
          <p>
            Mail us about bigger offers, custom commissions or partnerships :)
          </p>
          <a className="about__mail" href="mailto:feliksszeiv@gmail.com">
            feliksszeiv@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
