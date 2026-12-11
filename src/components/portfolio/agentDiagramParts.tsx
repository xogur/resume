import type { ReactNode } from "react";

const icons: Record<string, ReactNode> = {
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
      <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  graph: (
    <>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="7" r="2.5" />
      <circle cx="12" cy="18" r="2.5" />
      <path d="M8.5 6.2 15.5 6.8M7.2 8.3l3.6 7.4M16.8 9.3l-3.5 6.5" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="M8 17v-5M13 17V8M18 17v-9" />
    </>
  ),
  file: (
    <>
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <path d="M14 3v6h6M8 13h8M8 17h5" />
    </>
  ),
  quote: <path d="M4 5h16v11H9l-5 4zM8 9h8M8 12h5" />,
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5z" />
      <path d="m3 13 9 5 9-5" />
    </>
  ),
  stream: (
    <>
      <path d="M5 12a7 7 0 0 1 14 0" />
      <path d="M8.5 12a3.5 3.5 0 0 1 7 0" />
      <path d="M12 12v8" />
    </>
  ),
  log: <path d="M4 6h16M4 12h10M4 18h13" />,
  hub: (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="4" cy="5" r="2" />
      <circle cx="20" cy="5" r="2" />
      <circle cx="4" cy="19" r="2" />
      <circle cx="20" cy="19" r="2" />
      <path d="m5.6 6.4 4.2 3.8M18.4 6.4l-4.2 3.8M5.6 17.6l4.2-3.8M18.4 17.6l-4.2-3.8" />
    </>
  ),
  cpu: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <rect x="9.5" y="9.5" width="5" height="5" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </>
  ),
  sheet: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 10h18M3 15h18M9 4v16" />
    </>
  ),
  plug: (
    <>
      <path d="M9 2v6M15 2v6" />
      <path d="M6 8h12v3a6 6 0 0 1-12 0z" />
      <path d="M12 17v5" />
    </>
  ),
  box: (
    <>
      <path d="M3 8h18v12H3z" />
      <path d="M2 4h20v4H2zM10 12h4" />
    </>
  ),
  link: (
    <>
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
    </>
  ),
  ban: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m5.6 5.6 12.8 12.8" />
    </>
  ),
  map: (
    <>
      <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z" />
      <path d="M9 3v15M15 6v15" />
    </>
  ),
  mic: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5" />
    </>
  ),
  screen: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </>
  ),
};

export type IconName = keyof typeof icons;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}

export function Chip({ icon, children }: { icon?: IconName; children: ReactNode }) {
  return (
    <span className="fad-chip">
      {icon ? <span className="fad-icon"><Icon name={icon} /></span> : null}
      {children}
    </span>
  );
}

export function Arrow({ area, label, back, vertical }: { area: string; label: string; back?: string; vertical?: boolean }) {
  return (
    <div className={vertical ? "fad-arrow fad-arrow-down" : "fad-arrow"} style={{ gridArea: area }} aria-hidden="true">
      <span>{label}</span>
      <i />
      {back ? (
        <>
          <i className="fad-arrow-back" />
          <span>{back}</span>
        </>
      ) : null}
    </div>
  );
}

export type NodeKind = "control" | "llm" | "agent" | "stop";
export type GraphNode = { id: string; x: number; y: number; w: number };
export type GraphEdge = { d: string; label?: string; lx?: number; ly?: number; anchor?: "start" | "middle" | "end"; rotate?: boolean; tone?: "loop" | "retry" };
export type GraphLayout = {
  id: string;
  className: string;
  width: number;
  height: number;
  start: [number, number];
  end: [number, number];
  region: { x: number; y: number; w: number; h: number; label: string; lx: number; ly: number };
  group?: { x: number; y: number; w: number; h: number };
  nodes: GraphNode[];
  edges: GraphEdge[];
};

export type GraphText = Record<string, { label: string; sub: string; kind: NodeKind }>;

export function AgentGraph({ layout, text, label }: { layout: GraphLayout; text: GraphText; label: string }) {
  const marker = `fad-arrowhead-${layout.id}`;
  const { region, group } = layout;
  return (
    <svg
      className={layout.className}
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      role="img"
      aria-label={label}
    >
      <defs>
        <marker id={marker} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10Z" />
        </marker>
      </defs>
      <rect className="fad-graph-region" x={region.x} y={region.y} width={region.w} height={region.h} rx="16" />
      <text className="fad-graph-region-label" x={region.lx} y={region.ly} textAnchor="end">{region.label}</text>
      {group ? <rect className="fad-graph-group" x={group.x} y={group.y} width={group.w} height={group.h} rx="12" /> : null}
      <circle className="fad-graph-terminal" cx={layout.start[0]} cy={layout.start[1]} r="7" />
      <circle className="fad-graph-terminal fad-graph-end" cx={layout.end[0]} cy={layout.end[1]} r="7" />
      {layout.edges.map((edge) => (
        <g key={edge.d} className="fad-graph-edge" data-tone={edge.tone}>
          <path d={edge.d} markerEnd={`url(#${marker})`} />
          {edge.label ? (
            <text
              x={edge.lx}
              y={edge.ly}
              textAnchor={edge.anchor ?? "middle"}
              transform={edge.rotate ? `rotate(-90 ${edge.lx} ${edge.ly})` : undefined}
            >
              {edge.label}
            </text>
          ) : null}
        </g>
      ))}
      {layout.nodes.map((node) => {
        const node_text = text[node.id];
        return (
          <g key={node.id} className="fad-graph-node" data-kind={node_text.kind} transform={`translate(${node.x - node.w / 2} ${node.y - 20})`}>
            <rect width={node.w} height="40" rx="10" />
            <text className="fad-graph-label" x={node.w / 2} y="18">{node_text.label}</text>
            <text className="fad-graph-sub" x={node.w / 2} y="33">{node_text.sub}</text>
          </g>
        );
      })}
    </svg>
  );
}
