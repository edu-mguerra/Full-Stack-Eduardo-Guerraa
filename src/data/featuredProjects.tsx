import React from "react";
import { FiMapPin, FiCpu, FiShield, FiRepeat } from "react-icons/fi";
import { FeaturedProject } from "@/types";

export const FEATURED_REPO_NAMES = [
  "LaserControl-High-Availability-Production-System",
  "SentinelMonitor",
];

export const IGNORED_REPO_NAMES = [
  "edu-mguerra",
  "Full-Stack-Eduardo-Guerraa",
  "mini-mario",
  "pokedex",
];

export const featuredProjects: FeaturedProject[] = [
  {
    number: "01",
    icon: <FiMapPin size={20} />,
    name: "Análise Fitossanitária e Mapa de Calor",
    tagline: "Monitoramento agronômico offline-first com mapas de calor georreferenciados",
    problem:
      "Coleta de pragas em áreas rurais sem internet dependia de fichas manuais, atrasando decisões em dias.",
    architecture: "Ecossistema em 3 camadas (Mobile Offline, API REST e Dashboard Web):",
    flowTrace: "Coleta GPS (Offline) ➔ Fila AsyncStorage ➔ Sync API Node.js ➔ Mapa de Calor",
    architectureLayers: [
      {
        layer: "Front-end Web",
        badge: "Next.js & React",
        description:
          "Dashboard com mapas de calor (Leaflet) cruzando GPS, severidade e filtros por talhão.",
      },
      {
        layer: "Mobile",
        badge: "React Native (Offline-First)",
        description:
          "Operação 100% offline em campo com fila local (AsyncStorage) e sincronização automática.",
      },
      {
        layer: "Back-end & API",
        badge: "Node.js & TypeScript",
        description:
          "API em Clean Architecture para ingestão em lote, resolução de conflitos e validação GPS.",
      },
    ],
    highlight:
      "Pipeline Offline-First completo: coleta sem rede até visualização em mapa de calor, eliminando fichas manuais.",
    stack: [
      "Next.js",
      "React",
      "React Native",
      "TypeScript",
      "Node.js",
      "Leaflet",
      "AsyncStorage",
      "Offline-First",
    ],
    githubUrl: "",
    demoUrl: "",
    proprietary: true,
  },
  {
    number: "02",
    icon: <FiCpu size={20} />,
    name: "LaserControl — Sistema de Produção a Laser",
    tagline: "Controle industrial Offline-First para chão de fábrica e máquinas a laser",
    problem:
      "Quedas de rede não podiam parar máquinas a laser nem comprometer a rastreabilidade dos operadores.",
    architecture: "Arquitetura em 3 camadas (Desktop, Web API e Shared Library) para operação contínua:",
    flowTrace: "Serial RS-232 ➔ Cofre SQLite (60s) ➔ ASP.NET Core ➔ MySQL HTTP 200",
    architectureLayers: [
      {
        layer: "Desktop App",
        badge: "C# (.NET) & ReaLTaiizor UI",
        description:
          "Comandos via porta Serial (RS-232/COM) com modo simulador e fila de contingência em SQLite.",
      },
      {
        layer: "Back-end & Web API",
        badge: "ASP.NET Core & MySQL",
        description:
          "API REST com RBAC, BCrypt, MySQL, Auto-Migration e seed automático.",
      },
      {
        layer: "LaserProduction.Shared",
        badge: "Class Library & DTOs",
        description:
          "Entidades de domínio e DTOs tipados compartilhados entre desktop e servidor.",
      },
    ],
    highlight:
      "Rotina de contingência em background a cada 60s: drena a fila SQLite, envia em lote e limpa após HTTP 200 OK.",
    stack: [
      "C#",
      ".NET",
      "Windows Forms",
      "ReaLTaiizor",
      "ASP.NET Core",
      "MySQL",
      "SQLite",
      "SerialPort (RS-232)",
      "BCrypt",
      "Offline-First",
    ],
    githubUrl: "https://github.com/edu-mguerra/LaserControl-High-Availability-Production-System",
    demoUrl: "",
    proprietary: false,
  },
  {
    number: "03",
    icon: <FiShield size={20} />,
    name: "Sentinel Monitor — Observabilidade & Agentes Multi-Tenant",
    tagline: "SaaS de monitoramento VPS com agentes em Python e proteção Anti-SSRF",
    problem:
      "Monitorar servidores VPS sem expor portas de entrada e com proteção Anti-SSRF em sondas sintéticas.",
    architecture: "Microsserviços integrando agentes Python, FastAPI assíncrono e dashboard Next.js 15:",
    flowTrace: "Agente Python (Outbound) ➔ FastAPI Anti-SSRF ➔ Dashboard Next.js 15",
    architectureLayers: [
      {
        layer: "Agente Multiplataforma",
        badge: "Python 3.10+ & psutil",
        description:
          "Daemon 100% outbound coletando CPU, RAM, I/O, portas e Docker com buffer local criptografado.",
      },
      {
        layer: "Back-end & API Assíncrona",
        badge: "FastAPI & SQLAlchemy 2.0 Async",
        description:
          "Sondas HTTP/TCP com bloqueio pós-DNS Anti-SSRF e alertas via SMTP.",
      },
      {
        layer: "Front-end & Dashboard SaaS",
        badge: "Next.js 15 & Tailwind CSS",
        description:
          "Painel multi-tenant com RBAC, telemetria em tempo real e gráficos Recharts.",
      },
    ],
    highlight:
      "Agentes 100% outbound sem portas abertas e sondas sintéticas com bloqueio pós-DNS contra SSRF.",
    stack: [
      "Python",
      "FastAPI",
      "Next.js 15",
      "TypeScript",
      "SQLAlchemy Async",
      "PostgreSQL / MySQL",
      "Pydantic v2",
      "Docker",
      "Tailwind CSS",
      "Recharts",
    ],
    githubUrl: "https://github.com/edu-mguerra/SentinelMonitor",
    demoUrl: "",
    proprietary: false,
  },
  {
    number: "04",
    icon: <FiRepeat size={20} />,
    name: "Integração TOTVS — Sistemas de Terceiros & RM",
    tagline: "Middleware proprietário desenvolvido para sincronização bidirecional entre APIs externas e o TOTVS RM",
    problem:
      "Dados espalhados em sistemas de terceiros exigiam lançamentos manuais no TOTVS RM, gerando atrasos e divergências.",
    architecture: "Fluxo interativo entre origens externas, middleware próprio e o TOTVS RM:",
    isFlowDiagram: true,
    architectureLayers: [
      {
        layer: "Sistemas de Terceiros",
        badge: "APIs REST & Webhooks",
        description:
          "Consumo e envio de eventos com plataformas externas, bancos SQL e arquivos estruturados.",
      },
      {
        layer: "Middleware Próprio",
        badge: "C# / .NET & Node.js",
        description:
          "Mapeamento De/Para, validação de regras, controle de idempotência e fila de reprocessamento.",
      },
      {
        layer: "TOTVS RM",
        badge: "TBC / DataServer & SQL Server",
        description:
          "Gravação e leitura via WebServices nativos (SOAP/REST), preservando regras e integridade do ERP.",
      },
    ],
    highlight:
      "Motor de integração desenvolvido sob medida com controle de idempotência, auditoria por transação e reprocessamento automático.",
    stack: [
      "TOTVS RM",
      "TBC / DataServer",
      "C# / .NET",
      "Node.js",
      "REST & SOAP",
      "SQL Server",
      "ETL",
      "Webhooks",
    ],
    githubUrl: "",
    demoUrl: "",
    proprietary: true,
  },
];
