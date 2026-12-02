import { portfolio } from "@/config/portfolio.config";
import ContactIcons from "@/components/ContactIcons";

export default function Footer() {
  const year = new Intl.DateTimeFormat("es-MX", { year: "numeric", timeZone: "America/Mexico_City" }).format(new Date());
  return <footer className="footer-wrap">
    <section id="contact" className="container section-block contact-section" aria-label="Contacto">
      <div className="section-header reveal-curtain"><h2 className="section-label">Contacto</h2><span className="meta">Puebla, México</span></div>
      <div className="footer-contact">
        {portfolio.contact.email ? <a href={`mailto:${portfolio.contact.email}`}>{portfolio.contact.email}</a> : <span className="footer-contact-pending">Correo: TODO</span>}
        <ContactIcons />
      </div>
    </section>
    <div className="container footer reveal" data-delay="80"><p>{portfolio.name} · {year}</p><p>{portfolio.location} · Análisis de datos · Business Intelligence</p></div>
  </footer>;
}
