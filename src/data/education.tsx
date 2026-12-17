import React from "react";
import { FiBookOpen, FiCpu, FiLayout, FiServer, FiDatabase } from "react-icons/fi";
import { EducationItem, TechCategory } from "@/types";

export const educationData: EducationItem[] = [
  {
    id: 1,
    title: "Análise e Desenvolvimento de Sistemas",
    degree: "",
    institution: "Universidade Federal do Vale do São Francisco (UNIVASF)",
    period: "2024 - 2027",
    status: "Em andamento",
    type: "academic",
    tags: ["Tecnologia", "Desenvolvimento", "Software"],
    icon: <FiBookOpen size={24} />,
  },
  {
    id: 2,
    title: "Engenharia de Software",
    degree: "",
    institution: "Unicesumar",
    period: "2025 - 2029",
    status: "Em andamento",
    type: "engineering",
    tags: ["Engenharia", "Software", "Arquitetura"],
    icon: <FiCpu size={24} />,
  },
];

export const experienceHighlights = [
  {
    title: "Full Stack & Mobile",
    description: "Sistemas web, desktop industrial e apps offline-first com Next.js, React Native e C#/.NET.",
    accent: "#667eea",
  },
  {
    title: "Integrações & ERP",
    description: "Middlewares e APIs conectando sistemas de terceiros ao TOTVS RM (TBC, REST/SOAP e SQL).",
    accent: "#4facfe",
  },
  {
    title: "IA & Automação",
    description: "Agentes autônomos, fluxos com LangGraph/RAG e pipelines de dados corporativos.",
    accent: "#10b981",
  },
];

export const techStack: TechCategory[] = [
  {
    category: "IA & Agentes",
    color: "#10b981",
    icon: <FiCpu size={18} />,
    items: ["Python", "LangChain", "LangGraph", "RAG", "LLMs", "Fine-Tuning"],
  },
  {
    category: "Back-end & ERP",
    color: "#4facfe",
    icon: <FiServer size={18} />,
    items: ["C#", ".NET Core", "NestJS", "Node.js", "APIs REST", "TOTVS RM / TBC"],
  },
  {
    category: "Front-end & Mobile",
    color: "#667eea",
    icon: <FiLayout size={18} />,
    items: ["React", "Next.js", "React Native", "Expo", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Dados, Cloud & DevOps",
    color: "#f093fb",
    icon: <FiDatabase size={18} />,
    items: ["PostgreSQL", "SQL Server", "MySQL", "Redis", "Docker", "AWS / Linux"],
  },
];
