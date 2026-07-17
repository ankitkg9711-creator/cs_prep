import type { LessonBlock } from "../types";

// Copy the block below into a lesson's `blocks` array.
// Coordinates use an internal SVG viewBox; keep them within width × height.

export const logicCircuitTemplate: Extract<LessonBlock, { type: "logic-circuit" }> = {
  type: "logic-circuit",
  data: {
    width: 420,
    height: 200,
    title: "Half adder",
    description: "Sum = A XOR B; Carry = A AND B.",
    inputs: [
      { id: "A", label: "A", x: 20, y: 60 },
      { id: "B", label: "B", x: 20, y: 140 },
    ],
    gates: [
      { id: "xor1", kind: "XOR", x: 160, y: 40 },
      { id: "and1", kind: "AND", x: 160, y: 120 },
    ],
    outputs: [
      { id: "S", label: "Sum", x: 320, y: 60 },
      { id: "C", label: "Carry", x: 320, y: 140 },
    ],
    wires: [
      { from: "A", to: "xor1", toPort: "a" },
      { from: "B", to: "xor1", toPort: "b" },
      { from: "A", to: "and1", toPort: "a" },
      { from: "B", to: "and1", toPort: "b" },
      { from: "xor1", to: "S" },
      { from: "and1", to: "C" },
    ],
  },
};
