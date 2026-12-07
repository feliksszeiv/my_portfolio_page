export interface Tier {
  price: number;
  label: string;
}

export interface Service {
  name: string;
  scope: string;
  tiers: Tier[];
}

export default function ServicePricing({ service }: { service: Service }) {
  return (
    <div className="service">
      <h4 className="service__name">{service.name}</h4>
      <p className="service__scope">{service.scope}</p>
      <ul className="service__tiers">
        {service.tiers.map((t) => (
          <li key={t.label}>
            <span className="service__price">{t.price} €</span>
            <span className="service__dash" aria-hidden="true">
              —
            </span>
            <span>{t.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
