import type { LessonBlock } from "../types";

// Supported Mermaid diagram types: flowchart, sequenceDiagram, stateDiagram-v2,
// classDiagram, erDiagram. Keep definitions short — huge diagrams are hard to
// read on mobile. For hardware/logic diagrams, use `logic-circuit` instead.

export const mermaidFlowchartTemplate: Extract<LessonBlock, { type: "mermaid" }> = {
  type: "mermaid",
  caption: "Typical request lifecycle.",
  definition: `flowchart LR
  Client --> LB[Load Balancer]
  LB --> App1[App server 1]
  LB --> App2[App server 2]
  App1 --> DB[(Database)]
  App2 --> DB`,
};

export const mermaidStateTemplate: Extract<LessonBlock, { type: "mermaid" }> = {
  type: "mermaid",
  caption: "Process state transitions.",
  definition: `stateDiagram-v2
  [*] --> New
  New --> Ready: admit
  Ready --> Running: dispatch
  Running --> Waiting: I/O
  Waiting --> Ready: I/O done
  Running --> [*]: exit`,
};
