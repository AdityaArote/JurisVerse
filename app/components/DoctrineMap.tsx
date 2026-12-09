"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CASE_DOCTRINE_ANALYSES,
  CONCEPT_LABELS,
  DOCTRINE_EDGES,
  DOCTRINE_NODES,
  type DoctrineNode,
} from "@/app/data/doctrine";
import type { CaseCompletionRecord, CaseSlug, ConceptTag } from "@/app/types/case";
import { ArrowRight, CheckCircle2, GitBranch, Lock } from "lucide-react";

type MapScope = "all" | CaseSlug;

const SCOPE_TABS: { id: MapScope; label: string }[] = [
  { id: "all", label: "All Cases Overview" },
  { id: "maneka", label: "Maneka (1978)" },
  { id: "kesavananda", label: "Kesavananda (1973)" },
  { id: "ratlam", label: "Ratlam (1980)" },
  { id: "vishaka", label: "Vishaka (1997)" },
];

interface DoctrineMapProps {
  masteredConcepts: ConceptTag[];
  completedCases: Partial<Record<CaseSlug, CaseCompletionRecord>>;
  unsealedSlugs?: CaseSlug[];
  initialScope?: MapScope;
  lockScope?: boolean;
  sealRulingDetails?: boolean;
}

export function DoctrineMap({
  masteredConcepts,
  completedCases,
  unsealedSlugs,
  initialScope = "all",
  lockScope = false,
  sealRulingDetails = false,
}: DoctrineMapProps) {
  const [scope, setScope] = useState<MapScope>(initialScope);
  const [selectedId, setSelectedId] = useState<string>("maneka");

  const isCaseRevealed = (slug?: CaseSlug): boolean => {
    if (!slug) return true;
    if (sealRulingDetails) return false;
    if (unsealedSlugs) return unsealedSlugs.includes(slug);
    return Boolean(completedCases[slug]);
  };

  const isNodeUnlocked = (node: DoctrineNode): boolean => {
    if (node.isHistoricalAnchor) {
      if (node.id === "gopalan") {
        return isCaseRevealed("maneka");
      }
      if (node.id === "golaknath") {
        return isCaseRevealed("kesavananda");
      }
      return false;
    }
    if (node.caseSlug) {
      return Boolean(completedCases[node.caseSlug]) || isCaseRevealed(node.caseSlug);
    }
    return false;
  };

  const selectedNode =
    DOCTRINE_NODES.find((n) => n.id === selectedId) || DOCTRINE_NODES[1];
  const selectedNodeSealed = Boolean(
    selectedNode.caseSlug && !isCaseRevealed(selectedNode.caseSlug)
  );
  const unlockedCount = DOCTRINE_NODES.filter(isNodeUnlocked).length;
  const activeAnalysis = scope !== "all" ? CASE_DOCTRINE_ANALYSES[scope] : null;
  const activeScopeSealed =
    scope !== "all" ? !isCaseRevealed(scope) : false;
  const activeCaseMastered =
    scope !== "all"
      ? Boolean(completedCases[scope]?.masteryAchieved)
      : false;
  const crossCaseThreadUnlocked = activeAnalysis
    ? !activeScopeSealed &&
      activeAnalysis.crossCaseDeps.every((dep) => isCaseRevealed(dep))
    : false;

  return (
    <div className="rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-5 text-[#EFEAE0] sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(239,234,224,0.12)] pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 font-mono-citation text-[#C2A26D]">
            <GitBranch className="h-3.5 w-3.5" />
            Constitutional Doctrine Map
          </div>
          <h3 className="font-serif-display mt-1.5 text-2xl font-normal text-[#EFEAE0] sm:text-3xl">
            {activeAnalysis
              ? `${activeAnalysis.title} (${activeAnalysis.year}) — Doctrinal Lineage`
              : "How All Four Landmark Cases Connect"}
          </h3>
        </div>
        <div className="font-mono-citation text-[11px] text-[#9A9286]">
          Nodes Mastered:{" "}
          <span className="text-[#C2A26D]">
            {unlockedCount}/{DOCTRINE_NODES.length}
          </span>{" "}
          · Concepts:{" "}
          <span className="text-[#C2A26D]">{masteredConcepts.length}/10</span>
        </div>
      </div>

      {/* Scope Tabs: Overview + Every Individual Case */}
      {!lockScope && (
        <div className="no-scrollbar mt-4 flex flex-nowrap gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
          {SCOPE_TABS.map((tab) => {
            const isSelected = scope === tab.id;
            const isMastered =
              tab.id !== "all" && Boolean(completedCases[tab.id]?.masteryAchieved);
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setScope(tab.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-[3px] border px-3 py-1.5 text-xs font-medium transition ${
                  isSelected
                    ? "border-[#EFEAE0] bg-[#EFEAE0] text-[#12100E]"
                    : "border-[rgba(239,234,224,0.16)] bg-[#1B1815] text-[#9A9286] hover:border-[#C2A26D]/50 hover:text-[#EFEAE0]"
                }`}
              >
                {isMastered && <CheckCircle2 className="h-3 w-3 text-[#C2A26D]" />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {scope === "all" || !activeAnalysis ? (
        <>
          {/* Cross-Case Overview SVG (Desktop >= md) */}
          <div className="mt-5 hidden overflow-x-auto pb-2 md:block">
            <div className="min-w-[760px]">
              <svg
                viewBox="0 0 860 285"
                className="h-auto w-full rounded-[3px] border border-[rgba(239,234,224,0.1)] bg-[#171411]"
                role="img"
                aria-label="Constitutional Doctrine Lineage Graph"
              >
                <text
                  x="20"
                  y="26"
                  fill="#C2A26D"
                  fontSize="10"
                  letterSpacing="1.6"
                  fontFamily="monospace"
                >
                  LINEAGE I · ARTICLE 21 LIBERTY &amp; DIGNITY
                </text>
                <text
                  x="20"
                  y="170"
                  fill="#9A9286"
                  fontSize="10"
                  letterSpacing="1.6"
                  fontFamily="monospace"
                >
                  LINEAGE II · ARTICLE 368 &amp; CONSTITUTIONAL SUPREMACY
                </text>

                {DOCTRINE_EDGES.map((edge) => {
                  const from = DOCTRINE_NODES.find((n) => n.id === edge.from);
                  const to = DOCTRINE_NODES.find((n) => n.id === edge.to);
                  if (!from || !to) return null;
                  const dashed =
                    edge.kind === "reinforces" || edge.kind === "overrules";
                  const strokeColor =
                    edge.kind === "overrules"
                      ? "#b55a4a"
                      : edge.kind === "reinforces"
                      ? "rgba(194,162,109,0.45)"
                      : "#C2A26D";
                  const midX = (from.x + to.x) / 2;
                  const midY = (from.y + to.y) / 2;
                  const edgeRevealed =
                    (!from.caseSlug || isCaseRevealed(from.caseSlug)) &&
                    (!to.caseSlug || isCaseRevealed(to.caseSlug));
                  const displayEdgeLabel = edgeRevealed ? edge.label : "Sealed";
                  const pillW = edgeRevealed
                    ? Math.max(92, Math.round(displayEdgeLabel.length * 5.6 + 16))
                    : 52;
                  return (
                    <g key={`${edge.from}-${edge.to}`}>
                      <line
                        x1={from.x}
                        y1={from.y}
                        x2={to.x}
                        y2={to.y}
                        stroke={strokeColor}
                        strokeWidth={edge.kind === "reinforces" ? 1.25 : 2}
                        strokeDasharray={dashed ? "5 4" : undefined}
                      />
                      <rect
                        x={midX - pillW / 2}
                        y={midY - 9}
                        width={pillW}
                        height="17"
                        rx="2"
                        fill="#12100E"
                        stroke="rgba(239,234,224,0.12)"
                      />
                      <text
                        x={midX}
                        y={midY + 3}
                        textAnchor="middle"
                        fill="#9A9286"
                        fontSize="8.5"
                        fontFamily="monospace"
                      >
                        {displayEdgeLabel}
                      </text>
                    </g>
                  );
                })}

                {DOCTRINE_NODES.map((node) => {
                  const unlocked = isNodeUnlocked(node);
                  const isSelected = node.id === selectedNode.id;
                  return (
                    <g
                      key={node.id}
                      onClick={() => setSelectedId(node.id)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={node.x - 82}
                        y={node.y - 30}
                        width="164"
                        height="60"
                        rx="4"
                        fill={unlocked ? "#1B1815" : "#12100E"}
                        stroke={
                          isSelected
                            ? "#EFEAE0"
                            : unlocked
                            ? "#C2A26D"
                            : "rgba(239,234,224,0.2)"
                        }
                        strokeWidth={isSelected ? 2 : 1.2}
                      />
                      <text
                        x={node.x - 68}
                        y={node.y - 10}
                        fill={unlocked ? "#C2A26D" : "#9A9286"}
                        fontSize="9.5"
                        fontFamily="monospace"
                      >
                        {node.year}{" "}
                        {node.isHistoricalAnchor
                          ? unlocked
                            ? "· UNLOCKED CONTRAST"
                            : "· SEALED ANCHOR"
                          : unlocked
                          ? "· UNSEALED"
                          : "· SEALED"}
                      </text>
                      <text
                        x={node.x - 68}
                        y={node.y + 10}
                        fill="#EFEAE0"
                        fontSize="11.5"
                        fontWeight="500"
                      >
                        {node.title.split(" v. ")[0].slice(0, 22)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Mobile Vertical-Timeline Doctrine Map (md:hidden) */}
          <div className="mt-4 space-y-5 md:hidden">
            {[
              {
                title: "LINEAGE I · ARTICLE 21 LIBERTY & DIGNITY",
                ids: ["gopalan", "maneka", "ratlam", "vishaka"],
              },
              {
                title: "LINEAGE II · ARTICLE 368 & SUPREMACY",
                ids: ["golaknath", "kesavananda"],
              },
            ].map((lineage) => (
              <div key={lineage.title} className="space-y-2.5">
                <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                  {lineage.title}
                </div>
                <div className="space-y-2.5 border-l border-[rgba(194,162,109,0.35)] pl-3.5">
                  {lineage.ids.map((id, idx) => {
                    const node = DOCTRINE_NODES.find((n) => n.id === id);
                    if (!node) return null;
                    const unlocked = isNodeUnlocked(node);
                    const isSelected = node.id === selectedNode.id;
                    const nextId = lineage.ids[idx + 1];
                    const nextEdge = nextId
                      ? DOCTRINE_EDGES.find(
                          (e) => e.from === node.id && e.to === nextId
                        )
                      : undefined;
                    const nextNode = nextId
                      ? DOCTRINE_NODES.find((n) => n.id === nextId)
                      : undefined;
                    const edgeRevealed =
                      nextEdge &&
                      (!node.caseSlug || isCaseRevealed(node.caseSlug)) &&
                      (!nextNode?.caseSlug || isCaseRevealed(nextNode.caseSlug));

                    return (
                      <div key={node.id} className="space-y-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedId(node.id)}
                          className={`w-full rounded-[3px] border p-3 text-left transition ${
                            isSelected
                              ? "border-[#EFEAE0] bg-[#1B1815]"
                              : unlocked
                              ? "border-[#C2A26D]/55 bg-[#1B1815]"
                              : "border-[rgba(239,234,224,0.14)] bg-[#171411]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 font-mono-citation text-[9.5px]">
                            <span className={unlocked ? "text-[#C2A26D]" : "text-[#9A9286]"}>
                              {node.year} ·{" "}
                              {node.isHistoricalAnchor
                                ? unlocked
                                  ? "UNLOCKED ANCHOR"
                                  : "SEALED ANCHOR"
                                : unlocked
                                ? "UNSEALED"
                                : "SEALED"}
                            </span>
                            {unlocked ? (
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#C2A26D]" />
                            ) : (
                              <Lock className="h-3.5 w-3.5 text-[#9A9286]" />
                            )}
                          </div>
                          <div className="mt-1 text-sm font-medium text-[#EFEAE0]">
                            {node.title}
                          </div>
                        </button>
                        {nextEdge && (
                          <div className="pl-2 font-mono-citation text-[9px] text-[#9A9286]">
                            ↓ {edgeRevealed ? nextEdge.label : "Sealed"}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Selected Node Detail Card */}
          <div className="mt-4 flex flex-col justify-between gap-4 rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-4 sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                {isNodeUnlocked(selectedNode) ? (
                  <CheckCircle2 className="h-4 w-4 text-[#C2A26D]" />
                ) : (
                  <Lock className="h-4 w-4 text-[#9A9286]" />
                )}
                <h4 className="font-serif-display text-lg font-normal text-[#EFEAE0]">
                  {selectedNode.title} ({selectedNode.year})
                </h4>
              </div>
              <p className="text-xs leading-relaxed text-[#9A9286]">
                {selectedNodeSealed
                  ? "Ruling summary sealed until you pronounce judgment in Phase F (enter the case to argue and unseal the doctrinal shift)."
                  : selectedNode.summary}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {selectedNode.concepts.map((c) => {
                  const has = masteredConcepts.includes(c);
                  return (
                    <span
                      key={c}
                      className={`rounded-[2px] border px-2 py-0.5 font-mono-citation text-[9px] ${
                        has
                          ? "border-[#C2A26D]/60 bg-[#12100E] text-[#C2A26D]"
                          : "border-[rgba(239,234,224,0.14)] bg-[#12100E] text-[#9A9286]"
                      }`}
                    >
                      {has ? "✓ " : ""}
                      {CONCEPT_LABELS[c]}
                    </span>
                  );
                })}
              </div>
            </div>

            {selectedNode.caseSlug && (
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setScope(selectedNode.caseSlug!)}
                  className="rounded-[3px] border border-[#C2A26D]/55 bg-[#12100E] px-3.5 py-2 text-xs font-medium text-[#C2A26D] transition hover:bg-[#C2A26D] hover:text-[#12100E]"
                >
                  Inspect Case Lineage
                </button>
                <Link
                  href={`/cases/${selectedNode.caseSlug}`}
                  className="inline-flex items-center gap-1.5 rounded-[3px] bg-[#EFEAE0] px-4 py-2 text-xs font-medium text-[#12100E] transition hover:bg-[#C2A26D]"
                >
                  Argue Case <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>
        </>
      ) : (
        /* Per-Case Deep Doctrinal Lineage & Analysis */
        <div className="mt-5 space-y-5">
          {/* Case-Specific SVG Lineage Graph: Antecedents -> Turning Point -> Progeny */}
          <div className="overflow-x-auto pb-1">
            <div className="min-w-[740px]">
              <svg
                viewBox="0 0 860 270"
                className="h-auto w-full rounded-[3px] border border-[rgba(239,234,224,0.1)] bg-[#171411]"
                role="img"
                aria-label={`${activeAnalysis.title} Doctrinal Lineage Diagram`}
              >
                <text
                  x="24"
                  y="24"
                  fill="#9A9286"
                  fontSize="9.5"
                  letterSpacing="1.4"
                  fontFamily="monospace"
                >
                  I. ANTECEDENTS (BEFORE)
                </text>
                <text
                  x="335"
                  y="24"
                  fill="#C2A26D"
                  fontSize="9.5"
                  letterSpacing="1.4"
                  fontFamily="monospace"
                >
                  II. TURNING POINT
                </text>
                <text
                  x="610"
                  y="24"
                  fill="#9A9286"
                  fontSize="9.5"
                  letterSpacing="1.4"
                  fontFamily="monospace"
                >
                  III. DOWNSTREAM PROGENY
                </text>

                {/* Connectors */}
                {[65, 138, 211].map((yPos, idx) => {
                  const ant = activeAnalysis.antecedents[idx];
                  const prog = activeAnalysis.progeny[idx];
                  return (
                    <g key={yPos}>
                      {ant && (
                        <line
                          x1="225"
                          y1={yPos}
                          x2="330"
                          y2="138"
                          stroke={
                            ant.relation === "overruled"
                              ? "#b55a4a"
                              : "rgba(194,162,109,0.55)"
                          }
                          strokeWidth="1.6"
                          strokeDasharray={
                            ant.relation === "overruled" ? "5 4" : undefined
                          }
                        />
                      )}
                      {prog && (
                        <line
                          x1="530"
                          y1="138"
                          x2="615"
                          y2={yPos}
                          stroke={
                            activeScopeSealed
                              ? "rgba(239,234,224,0.18)"
                              : "#C2A26D"
                          }
                          strokeWidth="1.6"
                          strokeDasharray={activeScopeSealed ? "4 4" : undefined}
                        />
                      )}
                    </g>
                  );
                })}

                {/* Antecedent Nodes */}
                {activeAnalysis.antecedents.map((ant, idx) => {
                  const yPos = [40, 113, 186][idx] ?? 40;
                  return (
                    <g key={ant.name}>
                      <rect
                        x="24"
                        y={yPos}
                        width="202"
                        height="50"
                        rx="4"
                        fill="#12100E"
                        stroke={
                          ant.relation === "overruled"
                            ? "rgba(181,90,74,0.65)"
                            : "rgba(239,234,224,0.2)"
                        }
                      />
                      <text
                        x="34"
                        y={yPos + 17}
                        fill={!activeScopeSealed && ant.relation === "overruled" ? "#e6b8af" : "#C2A26D"}
                        fontSize="8.5"
                        fontFamily="monospace"
                      >
                        {ant.year} · {activeScopeSealed ? "ANTECEDENT" : ant.relation.toUpperCase()}
                      </text>
                      <text
                        x="34"
                        y={yPos + 35}
                        fill="#EFEAE0"
                        fontSize="11"
                      >
                        {ant.name.slice(0, 27)}
                      </text>
                    </g>
                  );
                })}

                {/* Center Turning Point Node */}
                <rect
                  x="330"
                  y="98"
                  width="200"
                  height="80"
                  rx="4"
                  fill="#1B1815"
                  stroke={activeCaseMastered ? "#C2A26D" : "#EFEAE0"}
                  strokeWidth="2"
                />
                <text
                  x="344"
                  y="120"
                  fill="#C2A26D"
                  fontSize="9.5"
                  fontFamily="monospace"
                >
                  {activeAnalysis.year} ·{" "}
                  {activeScopeSealed
                    ? "SEALED PENDING PRONOUNCEMENT"
                    : activeCaseMastered
                    ? "MASTERED"
                    : "LANDMARK SHIFT"}
                </text>
                <text
                  x="344"
                  y="142"
                  fill="#EFEAE0"
                  fontSize="12.5"
                  fontWeight="600"
                >
                  {activeAnalysis.title.split(" v. ")[0]}
                </text>
                <text
                  x="344"
                  y="160"
                  fill="#9A9286"
                  fontSize="9.5"
                >
                  {activeAnalysis.constitutionalAnchor.slice(0, 32)}
                </text>

                {/* Progeny Nodes */}
                {activeAnalysis.progeny.map((prog, idx) => {
                  const yPos = [40, 113, 186][idx] ?? 40;
                  const progSealed =
                    activeScopeSealed ||
                    Boolean(prog.linkedCaseSlug && !isCaseRevealed(prog.linkedCaseSlug));
                  return (
                    <g key={prog.name}>
                      <rect
                        x="615"
                        y={yPos}
                        width="220"
                        height="50"
                        rx="4"
                        fill="#12100E"
                        stroke="rgba(194,162,109,0.4)"
                      />
                      <text
                        x="626"
                        y={yPos + 17}
                        fill="#C2A26D"
                        fontSize="8.5"
                        fontFamily="monospace"
                      >
                        {prog.year} · {progSealed ? "SEALED" : "PROGENY"}
                      </text>
                      <text
                        x="626"
                        y={yPos + 35}
                        fill="#EFEAE0"
                        fontSize="11"
                      >
                        {progSealed
                          ? prog.linkedCaseSlug
                            ? "Complete linked case"
                            : "Complete Phase F to unlock"
                          : prog.name.slice(0, 29)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* 3-Column Doctrinal Analysis */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {/* Antecedents */}
            <div className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-4">
              <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                1. Before {activeAnalysis.year} · Antecedents
              </div>
              <div className="mt-3 space-y-3">
                {activeAnalysis.antecedents.map((ant) => (
                  <div
                    key={ant.name}
                    className="rounded-[2px] border border-[rgba(239,234,224,0.1)] bg-[#12100E] p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#EFEAE0]">
                        {ant.name} ({ant.year})
                      </span>
                      <span
                        className={`rounded-[2px] px-1.5 py-0.5 font-mono-citation text-[8.5px] ${
                          !activeScopeSealed && ant.relation === "overruled"
                            ? "bg-[#221513] text-[#e6b8af]"
                            : "bg-[#1B1815] text-[#C2A26D]"
                        }`}
                      >
                        {activeScopeSealed && ant.relation === "overruled"
                          ? "contended"
                          : ant.relation}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#9A9286]">
                      {ant.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Turning Point */}
            <div className="rounded-[3px] border border-[rgba(194,162,109,0.4)] bg-[#1B1815] p-4">
              <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                2. The Turning Point ({activeAnalysis.year})
              </div>
              {activeScopeSealed ? (
                <div className="mt-4 flex flex-col items-center justify-center py-8 text-center">
                  <Lock className="h-6 w-6 text-[#C2A26D]" />
                  <p className="mt-2 text-xs leading-relaxed text-[#9A9286]">
                    Ruling shift &amp; progeny remain sealed until you commit to a prediction and complete Open-Court Pronouncement (Phase F).
                  </p>
                </div>
              ) : (
                <div className="mt-3 space-y-3">
                  <p className="text-xs font-medium leading-relaxed text-[#EFEAE0]">
                    {activeAnalysis.turningPoint.headlineSummary}
                  </p>
                  <p className="text-xs leading-relaxed text-[#9A9286]">
                    {activeAnalysis.turningPoint.doctrinalShift}
                  </p>
                  <ul className="space-y-1.5 border-t border-[rgba(239,234,224,0.1)] pt-2.5 text-[11px] text-[#EFEAE0]/90">
                    {activeAnalysis.turningPoint.mechanisms.map((m, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-0.5 text-[#C2A26D]">▸</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Downstream Progeny */}
            <div className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-4">
              <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                3. Downstream Progeny &amp; Impact
              </div>
              {activeScopeSealed ? (
                <div className="mt-4 flex flex-col items-center justify-center py-8 text-center">
                  <Lock className="h-6 w-6 text-[#9A9286]" />
                  <p className="mt-2 text-xs leading-relaxed text-[#9A9286]">
                    Downstream cases &amp; statutes unlock at Open-Court Pronouncement (Phase F).
                  </p>
                </div>
              ) : (
                <div className="mt-3 space-y-3">
                  {activeAnalysis.progeny.map((prog) => {
                    const progLinkedSealed = Boolean(
                      prog.linkedCaseSlug && !isCaseRevealed(prog.linkedCaseSlug)
                    );
                    return (
                      <div
                        key={prog.name}
                        className="rounded-[2px] border border-[rgba(239,234,224,0.1)] bg-[#12100E] p-3"
                      >
                        <div className="text-xs font-medium text-[#EFEAE0]">
                          {progLinkedSealed
                            ? "Linked Precedent (Sealed)"
                            : `${prog.name} (${prog.year})`}
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#9A9286]">
                          {progLinkedSealed
                            ? "Complete that companion case to unlock its downstream holding here."
                            : prog.impact}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Concept Mastery Strip + Cross-Case Thread + CTA */}
          <div className="flex flex-col justify-between gap-4 rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-4 sm:flex-row sm:items-center">
            <div className="space-y-2">
              {!activeScopeSealed && (
                <p className="text-xs leading-relaxed text-[#EFEAE0]/90">
                  <strong className="font-medium text-[#C2A26D]">
                    Cross-Case Constitutional Thread:
                  </strong>{" "}
                  {crossCaseThreadUnlocked
                    ? activeAnalysis.crossCaseLink
                    : `Locked until all companion cases in this doctrinal thread are completed (${activeAnalysis.crossCaseDeps.filter((dep) => isCaseRevealed(dep)).length}/${activeAnalysis.crossCaseDeps.length} unsealed).`}
                </p>
              )}
              <div className="flex flex-wrap gap-1.5">
                {activeAnalysis.concepts.map((c) => {
                  const has = masteredConcepts.includes(c);
                  return (
                    <span
                      key={c}
                      className={`rounded-[2px] border px-2 py-0.5 font-mono-citation text-[9px] ${
                        has
                          ? "border-[#C2A26D]/60 bg-[#12100E] text-[#C2A26D]"
                          : "border-[rgba(239,234,224,0.14)] bg-[#12100E] text-[#9A9286]"
                      }`}
                    >
                      {has ? "✓ " : ""}
                      {CONCEPT_LABELS[c]}
                    </span>
                  );
                })}
              </div>
            </div>

            {!lockScope && (
              <Link
                href={`/cases/${activeAnalysis.slug}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-[3px] bg-[#EFEAE0] px-4 py-2 text-xs font-medium text-[#12100E] transition hover:bg-[#C2A26D]"
              >
                Enter {activeAnalysis.title.split(" v. ")[0]} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
