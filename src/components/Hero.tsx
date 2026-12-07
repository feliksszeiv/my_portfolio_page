export default function Hero() {
  return (
    <section id="welcome" className="hero cosmos" aria-labelledby="hero-title">
      <div className="hero__shards" aria-hidden="true">
        <span /> <span /> <span /> <span /> <span /> <span />
      </div>
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__frame">
        <i className="hero__corner hero__corner--tl" />
        <i className="hero__corner hero__corner--tr" />
        <i className="hero__corner hero__corner--bl" />
        <i className="hero__corner hero__corner--br" />
        <p className="hero__kicker">Welcome to</p>
        <h1 id="hero-title" className="hero__title">
          <span className="glitch" data-text="Cobalt Phoenix">
            Cobalt Phoenix
          </span>
        </h1>
        <p className="hero__team">
          <span>Team</span>
        </p>
        <p className="hero__tag">Independent digital art studio</p>
        <a className="hero__cta" href="#portfolio">
          View our work
        </a>
      </div>
      <div className="hero__edge" aria-hidden="true" />
    </section>
  );
}
