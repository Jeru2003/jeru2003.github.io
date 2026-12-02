import { portfolio } from "@/config/portfolio.config";

const items = [
  { name: "LinkedIn", href: portfolio.contact.linkedin || "", icon: "linkedin" },
  { name: "GitHub", href: portfolio.contact.github || "", icon: "github" },
  { name: "Correo", href: portfolio.contact.email ? `mailto:${portfolio.contact.email}` : "", icon: "mail" },
];

function Icon({ icon }: { icon: string }) {
  if (icon === "linkedin") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8.5V19M5 5v.1M10 19v-6.2a3 3 0 0 1 6 0V19M10 10v9M3 3h18v18H3z"/></svg>;
  if (icon === "github") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.5 1.4-4.5-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.6 1.3 15 3.3a13.4 13.4 0 0 0-7 0C5.4 1.3 4.2 1.6 4.2 1.6a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7A3.4 3.4 0 0 0 8 18.1V22"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>;
}

export default function ContactIcons({ compact = false }: { compact?: boolean }) {
  return <nav className={`contact-icons${compact ? " contact-icons-compact" : ""}`} aria-label="Redes y correo">
    {items.map((item) => item.href ? <a key={item.name} href={item.href} target={item.href.startsWith("mailto:") ? undefined : "_blank"} rel={item.href.startsWith("mailto:") ? undefined : "noopener noreferrer"} aria-label={item.name} title={item.name}><Icon icon={item.icon} /><span>{item.name}</span></a> : <span key={item.name} className="contact-icon-placeholder" aria-label={`${item.name}: pendiente de agregar`} title={`${item.name}: pendiente de agregar`}><Icon icon={item.icon} /><span>{item.name}</span></span>)}
  </nav>;
}
