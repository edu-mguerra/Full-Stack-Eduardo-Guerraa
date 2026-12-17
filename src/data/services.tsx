import React from "react";
import { AiFillRocket } from "react-icons/ai";
import { FiLayout, FiSmartphone, FiServer, FiDatabase, FiCpu } from "react-icons/fi";
import { ServiceItem } from "@/types";

export const services: ServiceItem[] = [
  {
    title: "Full Stack",
    icon: <AiFillRocket size={28} />,
    description:
      "Soluções ponta a ponta com .NET/C# e Node.js/React/Next.js, unindo front-end e back-end com foco em performance e escala.",
    color: "#667eea",
  },
  {
    title: "Engenheiro de IA",
    icon: <FiCpu size={28} />,
    description:
      "Agentes autônomos e fluxos com Python, LangChain e LangGraph, além de RAG e integração de LLMs (OpenAI, Gemini) a APIs e bancos.",
    color: "#10b981",
  },
  {
    title: "Back-end",
    icon: <FiServer size={28} />,
    description:
      "APIs RESTful com C#/.NET e Node.js (NestJS/Express), autenticação JWT/RBAC, regras de negócio e integração com ERPs e serviços externos.",
    color: "#4facfe",
  },
  {
    title: "Front-end",
    icon: <FiLayout size={28} />,
    description:
      "Interfaces responsivas e rápidas com React, Next.js e Tailwind CSS, com componentização limpa, estado previsível e foco em UX.",
    color: "#764ba2",
  },
  {
    title: "Mobile",
    icon: <FiSmartphone size={28} />,
    description:
      "Apps multiplataforma com React Native e Expo, arquitetura offline-first resiliente e publicação na Google Play e App Store.",
    color: "#38bdf8",
  },
  {
    title: "Banco de Dados & Engenharia de Dados",
    icon: <FiDatabase size={28} />,
    description:
      "Modelagem SQL/NoSQL, tuning de queries, pipelines ETL/ELT e cache com Redis para alta disponibilidade e integridade.",
    color: "#43e97b",
  },
];
