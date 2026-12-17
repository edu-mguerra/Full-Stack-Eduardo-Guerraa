"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiGlobe, FiRepeat, FiDatabase, FiArrowRight, FiArrowLeft, FiRefreshCw, FiTerminal } from "react-icons/fi";
import { ArchitectureLayer } from "@/types";
import "./IntegrationDiagram.css";

type FlowMode = "inbound" | "outbound" | "retry";

interface IntegrationDiagramProps {
  layers: ArchitectureLayer[];
  isMultiMode?: boolean;
  defaultTrace?: string;
}

const FLOW_MODES: Record<
  FlowMode,
  { label: string; badge: string; trace: string; accent: string; direction: "ltr" | "rtl" | "pulse" }
> = {
  inbound: {
    label: "Terceiros ➔ TOTVS RM",
    badge: "Webhook JSON ➔ De/Para ➔ TBC / DataServer",
    trace: "POST /webhook/sync ➔ De/Para JSON ➔ TBC.SaveRecord() ➔ 200 OK",
    accent: "#4facfe",
    direction: "ltr",
  },
  outbound: {
    label: "TOTVS RM ➔ Terceiros",
    badge: "SQL View / Evento ➔ Transformação ➔ API REST",
    trace: "SELECT rm_view ➔ Worker ETL ➔ PUT /api-externa ➔ Sync OK",
    accent: "#f093fb",
    direction: "rtl",
  },
  retry: {
    label: "Resiliência & Retry",
    badge: "Timeout / Erro ➔ Fila Idempotente ➔ Reprocessamento",
    trace: "Timeout 504 ➔ Fila Idempotente (attempt #2) ➔ Reprocessado",
    accent: "#10b981",
    direction: "pulse",
  },
};

const NODE_META = [
  { icon: <FiGlobe size={18} />, accent: "#4facfe" },
  { icon: <FiRepeat size={18} />, accent: "#667eea" },
  { icon: <FiDatabase size={18} />, accent: "#f093fb" },
];

export default function IntegrationDiagram({
  layers,
  isMultiMode = false,
  defaultTrace,
}: IntegrationDiagramProps) {
  const [mode, setMode] = useState<FlowMode>("inbound");
  const [activeNode, setActiveNode] = useState<number>(1);
  const currentFlow = FLOW_MODES[mode];
  const traceText = isMultiMode ? currentFlow.trace : defaultTrace ?? currentFlow.trace;

  return (
    <div className="diagramWrapper">
      {isMultiMode && (
        <div className="diagramToolbar">
          <div className="diagramModeTabs">
            <span className="diagramModeLabel">Simular fluxo:</span>
            {(Object.keys(FLOW_MODES) as FlowMode[]).map((key) => (
              <button
                key={key}
                type="button"
                className={`diagramModeBtn ${mode === key ? "active" : ""}`}
                style={{ "--mode-accent": FLOW_MODES[key].accent } as React.CSSProperties}
                onClick={() => {
                  setMode(key);
                  if (key === "retry") setActiveNode(1);
                }}
              >
                {key === "inbound" && <FiArrowRight size={13} />}
                {key === "outbound" && <FiArrowLeft size={13} />}
                {key === "retry" && <FiRefreshCw size={13} />}
                <span>{FLOW_MODES[key].label}</span>
              </button>
            ))}
          </div>

          <div
            className="diagramPipelineStatus"
            style={{ "--mode-accent": currentFlow.accent } as React.CSSProperties}
          >
            <span className="statusDot" />
            <span>{currentFlow.badge}</span>
          </div>
        </div>
      )}

      <div className="diagramCanvas">
        {layers.map((layer, idx) => {
          const meta = NODE_META[idx] ?? NODE_META[1];
          const isSelected = activeNode === idx;
          const isHighlighted = mode === "retry" ? idx === 1 : isSelected;

          return (
            <React.Fragment key={layer.layer}>
              <motion.button
                type="button"
                className={`diagramNode ${isHighlighted ? "selected" : ""}`}
                style={{ "--node-accent": meta.accent } as React.CSSProperties}
                onClick={() => setActiveNode(idx)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="diagramNodeTop">
                  <span className="diagramNodeIcon">{meta.icon}</span>
                  <span className="diagramNodeBadge">{layer.badge}</span>
                </div>
                <span className="diagramNodeTitle">{layer.layer}</span>
                <span className="diagramNodeDesc">{layer.description}</span>
              </motion.button>

              {idx < layers.length - 1 && (
                <div className="diagramConnector" aria-hidden="true">
                  <div className="connectorTrack">
                    <motion.span
                      key={`${mode}-${idx}`}
                      className="connectorPacket"
                      style={{ background: currentFlow.accent }}
                      initial={{
                        left: currentFlow.direction === "rtl" ? "100%" : "0%",
                        opacity: 0,
                      }}
                      animate={
                        currentFlow.direction === "pulse"
                          ? { left: ["15%", "85%", "15%"], opacity: [0.3, 1, 0.3] }
                          : {
                              left: currentFlow.direction === "rtl" ? ["100%", "0%"] : ["0%", "100%"],
                              opacity: [0, 1, 1, 0],
                            }
                      }
                      transition={{
                        duration: currentFlow.direction === "pulse" ? 2.2 : 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: idx * 0.35,
                      }}
                    />
                  </div>
                  <span className="connectorDirectionIcon">
                    {currentFlow.direction === "rtl" ? (
                      <FiArrowLeft size={14} />
                    ) : currentFlow.direction === "pulse" ? (
                      <FiRefreshCw size={13} />
                    ) : (
                      <FiArrowRight size={14} />
                    )}
                  </span>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      <div
        className="diagramTraceBar"
        style={{ "--mode-accent": currentFlow.accent } as React.CSSProperties}
      >
        <FiTerminal size={14} className="traceIcon" />
        <code className="traceCode">{traceText}</code>
      </div>
    </div>
  );
}
