import ContactIcons from "@/components/ContactIcons";

export default function ContactSection() {
  return <section id="contact" className="container section-block contact-section" aria-label="Contacto">
    <div className="section-header reveal-curtain"><h2 className="section-label">Contacto</h2><span className="meta">Puebla, México</span></div>
    <div className="contact-grid"><p>Estoy interesada en oportunidades iniciales en análisis de datos, Business Intelligence y proyectos relacionados con información y análisis cuantitativo.</p>
      <ContactIcons />
    </div>
  </section>;
}
