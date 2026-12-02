"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { portfolio } from "@/config/portfolio.config";

const links = [
  { label: "Sobre mí", href: "#about", id: "about" },
  { label: "Proyectos", href: "#work", id: "work" },
  { label: "Habilidades", href: "#skills", id: "skills" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const initials = useMemo(
    () =>
      portfolio.name
        .split(" ")
        .map((name) => name[0])
        .slice(0, 3)
        .join(""),
    []
  );

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    setTheme(savedTheme ?? preferredTheme);
  }, []);

  useEffect(() => {
    const ids = ["work", "skills", "about", "contact"];
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-42% 0px -52% 0px" }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
    setTheme(nextTheme);
  };

  return (
    <header className="site-header">
      <nav className="container nav" aria-label="Navegación principal">
        <Link href="/" className="nav-logo" aria-label={portfolio.name}>
          {initials}
        </Link>

        <div className="nav-links" aria-label="Secciones de la página">
          {links.map((link, index) => (
            <a
              key={`${link.id}-${index}`}
              href={link.href}
              className="nav-link"
              data-active={activeSection === link.id}
            >
              {link.label}
            </a>
          ))}
        </div>

        <a className="nav-contact nav-link" href="#contact" data-active={activeSection === "contact"}>
          Contáctame
        </a>

        <button
          className="theme-toggle"
          type="button"
          data-active={theme === "dark"}
          aria-label={theme === "light" ? "Cambiar a modo oscuro" : "Cambiar a modo claro"}
          onClick={toggleTheme}
        >
          {theme === "light" ? (
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
              <path
                d="M2.9 1.2A6.4 6.4 0 1 0 13.8 7.1 4.9 4.9 0 0 1 7.6 1.8 5 5 0 0 1 2.9 1.2Z"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
              <circle cx="7.5" cy="7.5" r="2.5" stroke="currentColor" strokeWidth="1.25" />
              <path
                d="M7.5 1V2.6M7.5 12.4V14M1 7.5H2.6M12.4 7.5H14M3.1 3.1L4.2 4.2M10.8 10.8L11.9 11.9M11.9 3.1L10.8 4.2M4.2 10.8L3.1 11.9"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </nav>
    </header>
  );
}
