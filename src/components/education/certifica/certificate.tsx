"use client";

import React, { useState } from "react";
import "./style.css";
import {
  FiChevronRight,
  FiLayers,
  FiBox,
  FiCloud,
  FiMonitor,
} from "react-icons/fi";
import { skillCategories } from "@/data/skills";

const filterOptions = [
  { id: "all", label: "Todas" },
  { id: "ai", label: "IA & Agentes" },
  { id: "backend", label: "Back-end" },
  { id: "frontend", label: "Front-end & Mobile" },
  { id: "databases", label: "Dados" },
  { id: "devops", label: "Cloud & DevOps" },
];

const handleSpotlightMove = (e: React.MouseEvent<HTMLDivElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
};

export const Certificatee = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleCategories =
    activeFilter === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeFilter);

  return (
    <div className="certifications" id="skills">
      <div className="certificationsHeader">
        <h3 className="certificationsTitle">Habilidades &amp; Tecnologias</h3>
        <div className="headerDivider"></div>
        <p className="certificationsSubtitle">
          Tecnologias que domino e utilizo no meu dia a dia
        </p>

        <div className="skillsFilterBar">
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`skillsFilterBtn ${activeFilter === opt.id ? "active" : ""}`}
              onClick={() => setActiveFilter(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="skillsGrid">
        {visibleCategories.map((category, index) => (
          <div
            key={category.title}
            className="skillCategory"
            style={
              { "--category-color": category.color } as React.CSSProperties
            }
            onMouseMove={handleSpotlightMove}
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <div className="categoryHeader">
              <div
                className="categoryIconWrapper"
                style={{
                  backgroundColor: `${category.color}20`,
                  border: `2px solid ${category.color}40`,
                }}
              >
                {category.icon}
              </div>
              <div className="categoryTitleWrapper">
                <h4 className="categoryTitle">{category.title}</h4>
                <span className="categoryCount">
                  {category.skills.length} tecnologias
                </span>
              </div>
              <FiChevronRight className="chevronIcon" />
            </div>

            <div className="skillsContainer">
              {category.skills.map((skill) => (
                <div key={skill.name} className="skillItem" title={skill.name}>
                  <div className="skillIconWrapper">
                    <img
                      alt={skill.name}
                      src={skill.src}
                      className="skillIcon"
                      style={skill.style}
                      loading="lazy"
                    />
                    <div className="skillOverlay"></div>
                  </div>
                  <span className="skillName">{skill.name}</span>
                </div>
              ))}
            </div>

            <div className="categoryFooter">
              <div className="footerIcons">
                <FiLayers size={14} />
                <FiBox size={14} />
                <FiCloud size={14} />
                <FiMonitor size={14} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Certificatee;
