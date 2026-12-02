"use client";

import { useEffect, useState } from "react";
import { portfolio } from "@/config/portfolio.config";

const actions = [
  { label: "Ir a proyectos", href: "#work" },
  { label: "Ir a habilidades", href: "#skills" },
  { label: "Ir a contacto", href: "#contact" },
  { label: "Descargar CV", href: portfolio.social.cv },
];

export default function QuickSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setOpen((value) => !value); }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const filtered = actions.filter((action) => action.label.toLowerCase().includes(query.toLowerCase()));
  return <>
    <button type="button" className="quick-search-trigger" onClick={() => setOpen(true)} aria-label="Abrir búsqueda rápida">⌘ K</button>
    {open && <div className="quick-search-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
      <div className="quick-search-dialog" role="dialog" aria-modal="true" aria-label="Búsqueda rápida">
        <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="¿A dónde quieres ir?" aria-label="Buscar sección" />
        <div className="quick-search-actions">{filtered.map((action) => <a key={action.href} href={action.href} onClick={() => setOpen(false)}>{action.label}<span>↗</span></a>)}</div>
        <p>Usa Ctrl K o ⌘ K para abrir · Esc para cerrar</p>
      </div>
    </div>}
  </>;
}
