import { portfolio } from "@/config/portfolio.config";
import ContactIcons from "@/components/ContactIcons";

export default function Hero() {
  return (
    <section className="hero" aria-label="Presentación">
      <div className="container hero-grid">
        <div className="hero-main">
          {portfolio.headline ? <p className="eyebrow hero-kicker reveal" data-delay="0" data-hero-reveal="true">{portfolio.headline}</p> : null}
          <h1 className="hero-title reveal" data-delay="150" data-hero-reveal="true">Jerusalén<br />Estrada Ruiz</h1>
          <h2 className="hero-role reveal" data-delay="240" data-hero-reveal="true">{portfolio.role}</h2>
          <p className="hero-copy reveal" data-delay="320" data-hero-reveal="true">{portfolio.heroDescription}</p>
          <div className="hero-actions reveal" data-delay="450" data-hero-reveal="true">
            <a className="primary-button" href="#work"><span>Ver proyectos</span><span aria-hidden="true">↘</span></a>
            {portfolio.social.cvAvailable ? <a className="secondary-button" href={portfolio.social.cv} download>Descargar CV <span aria-hidden="true">↓</span></a> : null}
          </div>
        </div>
        <aside className="hero-meta reveal" data-delay="500" data-hero-reveal="true" aria-label="Perfil profesional">
          <div className="hero-stack"><div className="tag-list">{["Python", "SQL", "PostgreSQL", "R", "Machine Learning", "Excel"].map((item) => <span className="tag" key={item}>{item}</span>)}</div></div>
          <ContactIcons compact />
        </aside>
      </div>
    </section>
  );
}
