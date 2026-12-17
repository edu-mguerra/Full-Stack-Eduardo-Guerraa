"use client";

import React, { useState } from "react";
import "./style.css";
import { motion, AnimatePresence } from "framer-motion";
import { FiLink, FiCheck, FiLayers } from "react-icons/fi";
import { services } from "@/data/services";

interface DiagramNodeMeta {
  serviceIndex: number;
  layerLabel: string;
  connections: number[];
  stack: string[];
  deliverables: string[];
}

const NODE_META: Record<number, DiagramNodeMeta> = {
  0: {
    serviceIndex: 0,
    layerLabel: "Orquestração Ponta a Ponta",
    connections: [1, 2, 3, 4, 5],
    stack: [".NET / C#", "Node.js", "React / Next.js", "TypeScript"],
    deliverables: [
      "Arquitetura integrada do banco de dados até a interface final",
      "Decisões de performance, escala e manutenibilidade em todo o ciclo",
    ],
  },
  3: {
    serviceIndex: 3,
    layerLabel: "Camada de Interface",
    connections: [0, 2, 4],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    deliverables: [
      "Dashboards analíticos, mapas interativos e painéis SaaS responsivos",
      "Componentização reutilizável com foco em UX, velocidade e SEO",
    ],
  },
  4: {
    serviceIndex: 4,
    layerLabel: "Camada de Interface",
    connections: [0, 2, 3],
    stack: ["React Native", "Expo", "AsyncStorage", "Offline-First"],
    deliverables: [
      "Aplicativos de campo com fila local e sincronização automática",
      "Publicação e manutenção para Android (Google Play) e iOS (App Store)",
    ],
  },
  2: {
    serviceIndex: 2,
    layerLabel: "Core & Regras de Negócio",
    connections: [0, 1, 3, 4, 5],
    stack: ["C# / ASP.NET Core", "NestJS", "Node.js", "TOTVS RM / TBC"],
    deliverables: [
      "APIs RESTful seguras com autenticação JWT, RBAC e validação de domínio",
      "Middlewares de integração entre sistemas de terceiros e ERPs (TOTVS RM)",
    ],
  },
  1: {
    serviceIndex: 1,
    layerLabel: "Inteligência & Agentes",
    connections: [0, 2, 5],
    stack: ["Python", "LangChain", "LangGraph", "RAG & LLMs"],
    deliverables: [
      "Agentes autônomos conectados a APIs, bancos e documentos corporativos",
      "Busca semântica (RAG) e automação inteligente de fluxos operacionais",
    ],
  },
  5: {
    serviceIndex: 5,
    layerLabel: "Persistência & Pipelines",
    connections: [0, 1, 2],
    stack: ["PostgreSQL", "SQL Server", "MySQL", "Redis"],
    deliverables: [
      "Modelagem relacional/NoSQL, tuning de queries e views analíticas",
      "Pipelines ETL/ELT, cache distribuído e garantia de integridade",
    ],
  },
};

const BranchConnector = ({
  variant,
  color,
}: {
  variant: "split" | "parallel" | "merge";
  color: string;
}) => (
  <div className="archSvgConnector" aria-hidden="true">
    <svg viewBox="0 0 320 36" preserveAspectRatio="none" className="connectorSvg">
      {variant === "split" && (
        <>
          <path d="M160 0 L160 16 L80 16 L80 36" className="svgTrack" />
          <path d="M160 0 L160 16 L240 16 L240 36" className="svgTrack" />
          <path
            d="M160 0 L160 16 L80 16 L80 36"
            className="svgPulse"
            style={{ stroke: color }}
          />
          <path
            d="M160 0 L160 16 L240 16 L240 36"
            className="svgPulse svgPulseDelayed"
            style={{ stroke: color }}
          />
        </>
      )}
      {variant === "parallel" && (
        <>
          <path d="M80 0 L80 36" className="svgTrack" />
          <path d="M240 0 L240 36" className="svgTrack" />
          <path d="M80 18 L240 18" className="svgTrack" />
          <path d="M80 0 L80 36" className="svgPulse" style={{ stroke: color }} />
          <path
            d="M240 0 L240 36"
            className="svgPulse svgPulseDelayed"
            style={{ stroke: color }}
          />
        </>
      )}
      {variant === "merge" && (
        <>
          <path d="M80 0 L80 18 L160 18 L160 36" className="svgTrack" />
          <path d="M240 0 L240 18 L160 18 L160 36" className="svgTrack" />
          <path
            d="M80 0 L80 18 L160 18 L160 36"
            className="svgPulse"
            style={{ stroke: color }}
          />
          <path
            d="M240 0 L240 18 L160 18 L160 36"
            className="svgPulse svgPulseDelayed"
            style={{ stroke: color }}
          />
        </>
      )}
    </svg>
  </div>
);

export const Stats = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const activeService = services[activeIndex];
  const activeMeta = NODE_META[activeIndex];

  const renderNode = (idx: number, isHub = false) => {
    const item = services[idx];
    const meta = NODE_META[idx];
    const isActive = activeIndex === idx;
    const isConnected = activeMeta.connections.includes(idx);
    const isDimmed = !isActive && !isConnected;

    return (
      <motion.button
        key={item.title}
        type="button"
        className={`archNode ${isHub ? "archHub" : ""} ${isActive ? "active" : ""} ${
          isConnected ? "connected" : ""
        } ${isDimmed ? "dimmed" : ""}`}
        style={{ "--node-color": item.color } as React.CSSProperties}
        onClick={() => setActiveIndex(idx)}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.98 }}
      >
        <div
          className="archNodeIcon"
          style={{
            backgroundColor: `${item.color}20`,
            border: `1.5px solid ${item.color}70`,
          }}
        >
          {item.icon}
        </div>
        <div className="archNodeText">
          <span className="archNodeLayer">{meta.layerLabel}</span>
          <span className="archNodeTitle">{item.title}</span>
        </div>
        {isActive && <span className="archActivePulse" />}
      </motion.button>
    );
  };

  return (
    <section className="services" id="areas">
      <div className="servicesHeader">
        <h1 className="servicesTitle">Áreas de Atuação</h1>
        <div className="headerDivider"></div>
        <p className="servicesSubtitle">
          Clique em qualquer camada do diagrama para ver como as especialidades se integram e o que entrego em cada frente
        </p>
      </div>

      <div className="archDiagramContainer">
        <div className="archDiagramBoard">
          <div className="archTier archTierSingle">{renderNode(0, true)}</div>

          <BranchConnector variant="split" color={activeService.color} />

          <div className="archTier archTierDouble">
            {renderNode(3)}
            {renderNode(4)}
          </div>

          <BranchConnector variant="parallel" color={activeService.color} />

          <div className="archTier archTierDouble">
            {renderNode(2)}
            {renderNode(1)}
          </div>

          <BranchConnector variant="merge" color={activeService.color} />

          <div className="archTier archTierSingle">{renderNode(5)}</div>
        </div>

        <div
          className="archInspector"
          style={{ "--inspector-color": activeService.color } as React.CSSProperties}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="inspectorContent"
            >
              <div className="inspectorTop">
                <div
                  className="inspectorIcon"
                  style={{
                    backgroundColor: `${activeService.color}20`,
                    border: `1.5px solid ${activeService.color}80`,
                  }}
                >
                  {activeService.icon}
                </div>
                <div>
                  <span className="inspectorBadge">{activeMeta.layerLabel}</span>
                  <h3 className="inspectorTitle">{activeService.title}</h3>
                </div>
              </div>

              <p className="inspectorDescription">{activeService.description}</p>

              <div className="inspectorDeliverables">
                <span className="connectionsLabel">
                  <FiLayers size={13} /> Na prática:
                </span>
                <ul className="deliverablesList">
                  {activeMeta.deliverables.map((del) => (
                    <li key={del}>
                      <FiCheck size={13} className="deliverableCheck" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="inspectorStack">
                {activeMeta.stack.map((tech) => (
                  <span key={tech} className="inspectorTechPill">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="inspectorConnections">
                <span className="connectionsLabel">
                  <FiLink size={13} /> Integra diretamente com (clique para ver):
                </span>
                <div className="connectionsChips">
                  {activeMeta.connections.map((connIdx) => (
                    <button
                      key={services[connIdx].title}
                      type="button"
                      className="connectionChip"
                      style={{ "--chip-color": services[connIdx].color } as React.CSSProperties}
                      onClick={() => setActiveIndex(connIdx)}
                    >
                      <span>{services[connIdx].title}</span>
                      <span className="chipArrow">→</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Stats;
