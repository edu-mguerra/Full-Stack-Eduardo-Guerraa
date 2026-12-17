"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./style.css";

const navItems = [
  { id: "hero", label: "Início" },
  { id: "projects", label: "Projetos" },
  { id: "experience", label: "Experiência" },
  { id: "skills", label: "Habilidades" },
  { id: "areas", label: "Áreas" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contato" },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPos = window.scrollY + 150;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= scrollPos) {
            setActiveId(navItems[i].id);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`floatingNavWrapper ${scrolled ? "scrolled" : ""}`}>
      <nav className="floatingNav" aria-label="Navegação principal">
        {navItems.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`navItem ${isActive ? "active" : ""}`}
              onClick={() => setActiveId(item.id)}
            >
              {isActive && (
                <motion.span
                  layoutId="navActivePill"
                  className="navActivePill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="navItemLabel">{item.label}</span>
            </a>
          );
        })}
      </nav>
    </header>
  );
}
