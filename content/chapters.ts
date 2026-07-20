import type { Chapter } from "./types";

export const chapters: Chapter[] = [
  //------ Computer Fundamentals (BEGIN) ------
  {
    id: "number-systems",
    subjectId: "computer-fundamentals",
    title: "Number Systems",
    description:
      "Foundational positional number systems, base conversions, and common computer representations.",
    order: 1,
    status: "available",
    estimatedMinutes: 35,
  },
  //------ Computer Fundamentals (END) ------

   //------ Digital Electronics (BEGIN) ------
  {
    id: "digital-electronics-foundations",
    subjectId: "digital-electronics",
    title: "Digital Electronics Foundations",
    description:
      "Fundamental concepts of digital systems, signals, logic levels, and digital circuit terminology.",
    order: 1,
    status: "coming-soon",
    estimatedMinutes: 120,
  },
  {
    id: "number-systems",
    subjectId: "digital-electronics",
    title: "Number Systems",
    description:
      "Binary, octal, decimal, and hexadecimal systems, conversions, complements, and signed representations.",
    order: 2,
    status: "coming-soon",
    estimatedMinutes: 240,
  },
  {
    id: "binary-codes",
    subjectId: "digital-electronics",
    title: "Binary Codes",
    description:
      "Weighted, non-weighted, alphanumeric, self-complementing, and error-detecting codes.",
    order: 3,
    status: "coming-soon",
    estimatedMinutes: 180,
  },
  {
    id: "binary-arithmetic",
    subjectId: "digital-electronics",
    title: "Binary Arithmetic",
    description:
      "Binary arithmetic operations, complement-based subtraction, BCD arithmetic, and overflow.",
    order: 4,
    status: "coming-soon",
    estimatedMinutes: 180,
  },
  {
    id: "logic-gates",
    subjectId: "digital-electronics",
    title: "Logic Gates",
    description:
      "Basic, universal, exclusive, bubbled, active-low, and cascaded logic gates.",
    order: 5,
    status: "coming-soon",
    estimatedMinutes: 240,
  },
  {
    id: "boolean-algebra",
    subjectId: "digital-electronics",
    title: "Boolean Algebra",
    description:
      "Boolean laws, identities, theorems, simplification, and circuit-expression conversion.",
    order: 6,
    status: "coming-soon",
    estimatedMinutes: 240,
  },
  {
    id: "canonical-forms-and-logic-representation",
    subjectId: "digital-electronics",
    title: "Canonical Forms and Logic Representation",
    description:
      "Truth tables, minterms, maxterms, SOP, POS, canonical forms, and symbolic notation.",
    order: 7,
    status: "coming-soon",
    estimatedMinutes: 210,
  },
  {
    id: "karnaugh-maps-and-minimization",
    subjectId: "digital-electronics",
    title: "Karnaugh Maps and Logic Minimization",
    description:
      "Karnaugh-map representation, grouping, minimization, implicants, and tabular reduction.",
    order: 8,
    status: "coming-soon",
    estimatedMinutes: 300,
  },
  {
    id: "combinational-circuits",
    subjectId: "digital-electronics",
    title: "Combinational Circuits",
    description:
      "Arithmetic circuits, multiplexers, decoders, encoders, comparators, and code converters.",
    order: 9,
    status: "coming-soon",
    estimatedMinutes: 360,
  },
  {
    id: "sequential-circuit-fundamentals",
    subjectId: "digital-electronics",
    title: "Sequential Circuit Fundamentals",
    description:
      "Memory, feedback, clocks, triggering, timing constraints, synchronization, and metastability.",
    order: 10,
    status: "coming-soon",
    estimatedMinutes: 180,
  },
  {
    id: "latches-and-flip-flops",
    subjectId: "digital-electronics",
    title: "Latches and Flip-Flops",
    description:
      "Latches, flip-flops, characteristic equations, excitation tables, conversions, and timing.",
    order: 11,
    status: "coming-soon",
    estimatedMinutes: 300,
  },
  {
    id: "registers",
    subjectId: "digital-electronics",
    title: "Registers",
    description:
      "Storage registers, shift registers, ring counters, Johnson counters, and register applications.",
    order: 12,
    status: "coming-soon",
    estimatedMinutes: 180,
  },
  {
    id: "counters",
    subjectId: "digital-electronics",
    title: "Counters",
    description:
      "Asynchronous, synchronous, up, down, modulus, decade, and designed counter circuits.",
    order: 13,
    status: "coming-soon",
    estimatedMinutes: 240,
  },
  {
    id: "finite-state-machines",
    subjectId: "digital-electronics",
    title: "Finite-State Machines",
    description:
      "State representation, Moore and Mealy models, reduction, assignment, and sequential design.",
    order: 14,
    status: "coming-soon",
    estimatedMinutes: 180,
  },
  {
    id: "semiconductor-memories",
    subjectId: "digital-electronics",
    title: "Semiconductor Memories",
    description:
      "RAM, ROM, programmable memories, memory organization, expansion, and hierarchy.",
    order: 15,
    status: "coming-soon",
    estimatedMinutes: 240,
  },
  {
    id: "programmable-logic-devices",
    subjectId: "digital-electronics",
    title: "Programmable Logic Devices",
    description:
      "ROM-based logic, PLA, PAL, CPLD, FPGA, and programmable-device comparisons.",
    order: 16,
    status: "coming-soon",
    estimatedMinutes: 150,
  },
  {
    id: "digital-logic-families",
    subjectId: "digital-electronics",
    title: "Digital Logic Families",
    description:
      "RTL, DTL, TTL, ECL, MOS, CMOS, electrical characteristics, and output configurations.",
    order: 17,
    status: "coming-soon",
    estimatedMinutes: 300,
  },
  {
    id: "data-converters",
    subjectId: "digital-electronics",
    title: "Data Converters",
    description:
      "Digital-to-analog and analog-to-digital conversion methods and performance parameters.",
    order: 18,
    status: "coming-soon",
    estimatedMinutes: 210,
  },
  {
    id: "hazards-and-practical-digital-design",
    subjectId: "digital-electronics",
    title: "Hazards and Practical Digital Design",
    description:
      "Logic hazards, switch debouncing, clock behavior, and safe synchronous design practices.",
    order: 19,
    status: "coming-soon",
    estimatedMinutes: 150,
  },


  //------ Digital Electronics (ENDS) ------
];
