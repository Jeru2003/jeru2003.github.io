import { portfolio } from "@/config/portfolio.config";

function SkillIcon({ kind }: { kind: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (kind === "database") return <svg viewBox="0 0 24 24" {...common}><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>;
  if (kind === "chart" || kind === "visual") return <svg viewBox="0 0 24 24" {...common}><path d="M4 20V4M4 20h17M8 16l4-5 3 2 5-7"/><circle cx="20" cy="6" r="1"/></svg>;
  if (kind === "model") return <svg viewBox="0 0 24 24" {...common}><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="m11 7-4.5 8.5M13 7l4.5 8.5M7.5 18h9"/></svg>;
  if (kind === "app") return <svg viewBox="0 0 24 24" {...common}><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h6M8 12h8M8 16h5"/></svg>;
  return <svg viewBox="0 0 24 24" {...common}><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>;
}

export default function SkillsSection() {
  return (
    <section id="skills" className="container section-block" aria-label="Habilidades">
      <div className="section-header reveal-curtain">
        <h2 className="section-label">Habilidades</h2>
        <span className="meta">Aplicadas en los proyectos</span>
      </div>
      <div className="skills-grid">
        {portfolio.skills.map((group, index) => (
          <div className="skill-group reveal" key={group.category} data-delay={index * 55}>
            <div className="skill-heading"><SkillIcon kind={group.icon} /><h3>{group.category}</h3></div>
            <ul className="skill-items">{group.items.map((item) => (
              <li key={item.label}><span className="skill-item-label">{item.label}</span></li>
            ))}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
