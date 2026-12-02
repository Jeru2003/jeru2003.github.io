import { portfolio } from "@/config/portfolio.config";

export default function AboutSection() {
  return (
    <section id="about" className="container section-block about-section" aria-label="Sobre mí">
      <div className="about-grid">
        <div className="about-heading"><p className="section-label">Sobre mí</p><span className="meta">Puebla, México</span></div>
        <div className="about-copy">
          {portfolio.about.map((paragraph, index) => <p className={index === 0 ? "about-lead" : undefined} key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="about-interests"><span className="meta">Áreas de interés</span><div className="tag-list">{portfolio.focusAreas.map((area) => <span className="tag" key={area}>{area}</span>)}</div></div>
      </div>
    </section>
  );
}
