"use client";

import { useEffect, useState } from "react";
import { portfolio } from "@/config/portfolio.config";

export default function DataViz() {
  const [ready, setReady] = useState(false);
  const [counts, setCounts] = useState<number[]>([0, 0, 0]);
  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 120);
    return () => window.clearTimeout(id);
  }, []);
  useEffect(() => {
    const metrics = portfolio.projects[0].metrics || [];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCounts(metrics.map((metric) => metric.value));
      return;
    }
    let frame = 0;
    const started = performance.now();
    const duration = 1250;
    const tick = (now: number) => {
      const progress = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(metrics.map((metric) => Math.round(metric.value * eased)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className={`data-viz${ready ? " is-ready" : ""}`} aria-label="Visualización ilustrativa de una serie de datos">
      <div className="viz-topline"><span>LECTURA DE DATOS</span><span className="live-dot" /> <span>ACTIVA</span></div>
      <svg className="viz-chart" viewBox="0 0 480 230" role="img" aria-label="Gráfica de línea ascendente">
        {[35, 85, 135, 185].map((y) => <line key={y} x1="0" y1={y} x2="480" y2={y} className="viz-gridline" />)}
        <path className="viz-line" d="M0 190 C42 180 48 142 95 154 S155 173 190 122 S238 133 275 98 S330 117 359 71 S414 92 480 27" />
        <circle cx="359" cy="71" r="5" className="viz-point" />
      </svg>
      <div className="viz-stats">
        {portfolio.projects[0].metrics?.map((metric, index) => <div className="viz-stat" key={metric.label}><strong>{counts[index].toLocaleString("es-MX")}</strong><span>{metric.label}</span></div>)}
      </div>
      <p className="viz-caption">Muestra del proyecto agroindustrial · 5 zafras</p>
    </div>
  );
}
