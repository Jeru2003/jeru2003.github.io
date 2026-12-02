"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { CSSProperties } from "react";
import type { Project } from "@/config/portfolio.config";
import Image from "next/image";

interface ProjectItemProps { project: Project; delay: number }

export default function ProjectItem({ project, delay }: ProjectItemProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const hasImages = project.images.length > 0;
  const canNavigate = project.images.length > 1;

  const goToImage = useCallback((index: number) => {
    const nextIndex = (index + project.images.length) % project.images.length;
    setActiveImage(nextIndex);
    // Scroll only the carousel track. scrollIntoView can also move the page
    // vertically, which interrupts reading when the carousel advances itself.
    const track = trackRef.current;
    if (track) track.scrollTo({ left: nextIndex * track.clientWidth, behavior: "smooth" });
  }, [project.images.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !canNavigate) return;
    const updateActiveImage = () => {
      const slideWidth = track.clientWidth;
      if (slideWidth) setActiveImage(Math.round(track.scrollLeft / slideWidth));
    };
    track.addEventListener("scroll", updateActiveImage, { passive: true });
    return () => track.removeEventListener("scroll", updateActiveImage);
  }, [canNavigate]);

  useEffect(() => {
    if (!canNavigate || isPaused) return;
    const timer = window.setInterval(() => goToImage(activeImage + 1), 5000);
    return () => window.clearInterval(timer);
  }, [activeImage, canNavigate, goToImage, isPaused]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!canNavigate) return;
    if (event.key === "ArrowLeft") { event.preventDefault(); goToImage(activeImage - 1); }
    if (event.key === "ArrowRight") { event.preventDefault(); goToImage(activeImage + 1); }
  };

  const resourceUrl = project.link || project.url || project.links?.[0]?.url;
  const resourceLabel = project.linkLabel || project.links?.[0]?.label || "Abrir proyecto";
  const resourceType = resourceUrl?.toLowerCase().includes(".pdf") ? "pdf" : resourceUrl?.toLowerCase().includes(".ipynb") ? "notebook" : resourceUrl?.includes("github.com") ? "GitHub" : "enlace";

  return (
    <article id={project.id} aria-label={project.title} className={`project-row project-card reveal-zoom${project.featured ? " project-featured" : ""}`} data-delay={delay}>
      <div className="project-content">
        {hasImages ? <div className="project-visual project-carousel">
          <>
            <div className="project-carousel-track" ref={trackRef} onKeyDown={handleKeyDown} onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)} onFocus={() => setIsPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsPaused(false); }} onTouchStart={() => setIsPaused(true)} onTouchEnd={() => setIsPaused(false)} tabIndex={canNavigate ? 0 : undefined} aria-label={`Imágenes de ${project.title}`}>
              {project.images.map((image, index) => {
                const content = <Image src={image.src} alt={image.alt} width={1200} height={675} unoptimized priority={index === 0} loading={index === 0 ? "eager" : "lazy"} />;
                return <div className="project-carousel-slide" key={image.src}>
                  {project.pdf ? <a className="project-slide-link" href={project.pdf} target="_blank" rel="noopener noreferrer" aria-label={`Ver reporte PDF: ${image.alt}`}>
                    {content}<span className="project-visual-action">Ver reporte PDF ↗</span>
                  </a> : content}
                </div>;
              })}
            </div>
            {canNavigate ? <>
              <button className="project-carousel-arrow project-carousel-prev" type="button" aria-label={`Imagen anterior de ${project.title}`} onClick={(event) => { event.stopPropagation(); goToImage(activeImage - 1); }}>‹</button>
              <button className="project-carousel-arrow project-carousel-next" type="button" aria-label={`Imagen siguiente de ${project.title}`} onClick={(event) => { event.stopPropagation(); goToImage(activeImage + 1); }}>›</button>
              <div className="project-carousel-dots" aria-label={`Seleccionar imagen de ${project.title}`}>
                {project.images.map((image, index) => <button key={image.src} type="button" aria-label={`Mostrar imagen ${index + 1} de ${project.images.length}`} aria-current={activeImage === index ? "true" : undefined} onClick={(event) => { event.stopPropagation(); goToImage(index); }} />)}
              </div>
            </> : null}
          </>
        </div> : null}
        {resourceUrl ? <a className="project-legacy-resource" href={resourceUrl} target="_blank" rel="noopener noreferrer" aria-label={`${resourceLabel}: ${project.title}`}>↗ <small>{resourceType}</small></a> : null}
        <div className="project-title-line"><span className="project-number meta">{project.number}</span><h3 className="project-title">{project.title}</h3></div>
        <p className="project-description">{project.description}</p>
        <p className="project-result">{project.result}</p>
        {project.metrics?.length ? <dl className="project-metrics">{project.metrics.map((metric) => <div className="project-metric" key={metric.label}><dt>{metric.label}</dt><dd>{typeof metric.value === "number" ? new Intl.NumberFormat("es-MX", { maximumFractionDigits: 3 }).format(metric.value) : metric.value}</dd></div>)}</dl> : null}
        <details className="project-details">
          <summary>Problema, método y hallazgos</summary>
          <div className="project-details-content">
            <p><strong>Problema:</strong> {project.problem}</p>
            <p><strong>Trabajo:</strong> {project.methodology}</p>
            {project.associations?.length ? <div className="association-chart"><span className="meta">Asociación · V de Cramér</span>{project.associations.map((item) => <div className="association-row" key={item.label}><span>{item.label}</span><div className="association-track"><i style={{ "--bar-width": `${(item.value / 0.45) * 100}%` } as CSSProperties} /></div><strong>{item.value.toFixed(3)}</strong></div>)}</div> : null}
            <ul className="project-findings">{project.findings.map((finding) => <li key={finding}>{finding}</li>)}</ul>
          </div>
        </details>
        <div className="tag-list">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
        {project.links?.length ? <div className="project-links-buttons">{project.links.map((link) => <a className="project-open-button" key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label} <span aria-hidden="true">↗</span></a>)}</div> : project.pdf ? <a className="project-open-button" href={project.pdf} target="_blank" rel="noopener noreferrer">Ver reporte (PDF) <span aria-hidden="true">↗</span></a> : resourceUrl ? <a className="project-open-button" href={resourceUrl} target="_blank" rel="noopener noreferrer">{resourceLabel} <span aria-hidden="true">↗</span></a> : null}
      </div>
    </article>
  );
}

