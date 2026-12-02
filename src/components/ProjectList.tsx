import { portfolio } from "@/config/portfolio.config";
import ProjectItem from "./ProjectItem";

export default function ProjectList() {
  const projects = portfolio.projects.filter((project) => project.visible).sort((a, b) => a.number.localeCompare(b.number));

  return (
    <section id="work" className="container section-block" aria-label="Proyectos">
      {/* Cortina de izquierda a derecha: el separador y las etiquetas
          se "imprimen" desde el margen izquierdo al pasar el scroll */}
      <div className="section-header reveal-curtain" data-delay="0">
        <h2 className="section-label">Proyectos</h2>
        <span className="meta">{projects.length.toString().padStart(2, "0")} casos</span>
      </div>

      <div className="project-list project-bento">
        {projects.map((project, index) => (
          // Stagger más generoso: 130ms entre tarjetas para que el
          // efecto escalonado sea claramente perceptible
          <ProjectItem key={project.id} project={project} delay={index * 130} />
        ))}
      </div>
    </section>
  );
}
