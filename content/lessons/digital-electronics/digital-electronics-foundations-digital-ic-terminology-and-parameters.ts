import type { Lesson } from "../../types";

export const digitalElectronicsFoundationsDigitalICTerminologyAndParametersLesson: Lesson = {
  id: "digital-electronics-foundations-digital-ic-terminology-and-parameters",
  subjectId: "digital-electronics",
  chapterId: "digital-electronics-foundations",
  topicId: "digital-electronics-foundations-basic-digital-ic-terminology-and-parameters",
  title: "Digital IC Terminology and Parameters",
  summary: "Introduces the most important characteristics used to compare digital integrated circuits including propagation delay, power dissipation, fan-in, fan-out, noise immunity, speed-power product, operating voltage, and loading.",
  difficulty: "beginner",
  estimatedMinutes: 45,
  order: 8,
  tags: ["digital-electronics", "digital-ic", "propagation-delay", "fan-in", "fan-out", "power-dissipation"],
  visibility: "draft",
  quizId: "digital-electronics-foundations-digital-ic-terminology-and-parameters-quiz",
  learningObjectives: [
    "Define propagation delay, rise time and fall time.",
    "Explain fan-in and fan-out.",
    "Interpret power dissipation and speed-power product.",
    "Distinguish static and dynamic power.",
    "Identify the major parameters found in digital IC datasheets."
  ],
  blocks: [
    {
      type: "paragraph",
      text: "Digital integrated circuits are compared using standard electrical and timing parameters. These specifications allow engineers to predict speed, loading capability, power consumption and compatibility before connecting devices together."
    },
    {
      type: "definition",
      term: "Propagation delay",
      definition: "The time taken for a change at the input of a gate to produce the corresponding change at its output."
    },
    {
      type: "definition",
      term: "Rise time",
      definition: "Time required for a signal to transition from LOW toward HIGH over the specified percentage range."
    },
    {
      type: "definition",
      term: "Fall time",
      definition: "Time required for a signal to transition from HIGH toward LOW."
    },
    {
      type: "definition",
      term: "Fan-in",
      definition: "Maximum number of inputs provided on a logic gate."
    },
    {
      type: "definition",
      term: "Fan-out",
      definition: "Maximum number of standard logic inputs that one output can reliably drive while maintaining guaranteed logic levels."
    },
    {
      type: "definition",
      term: "Power dissipation",
      definition: "Average electrical power consumed by an integrated circuit during operation."
    },
    {
      type: "formula",
      name: "Speed-power product",
      latex: "SPP = P_D \times t_{pd}",
      description: "Lower values generally indicate a more efficient logic family."
    },
    {
      type: "comparison",
      title: "Important Digital IC Parameters",
      columns: ["Parameter","Why it matters","Typical concern"],
      rows: [
        ["Propagation delay","Speed","Fast systems"],
        ["Power dissipation","Battery life and heating","Embedded systems"],
        ["Fan-out","Loading capability","Large digital systems"],
        ["Noise margin","Reliability","Industrial environments"],
        ["Supply voltage","Compatibility","Mixed-voltage systems"]
      ]
    },
    {
      type: "worked-example",
      title: "Example: Fan-out",
      problem: "A gate is specified with fan-out 10. How many standard logic inputs can it drive?",
      steps: [
        {"title":"Interpret the specification","text":"Fan-out defines the maximum supported standard inputs."},
        {"title":"Answer","text":"The output may reliably drive up to ten standard inputs."}
      ],
      finalAnswer: "Maximum supported load is 10 standard logic inputs."
    },
    {
      type: "worked-example",
      title: "Example: Speed-power product",
      problem: "A logic family dissipates 8 mW with propagation delay 15 ns.",
      steps: [
        {"title":"Apply formula","text":"SPP = 8 × 15 = 120 mW·ns."}
      ],
      finalAnswer: "The speed-power product is 120 mW·ns."
    },
    {
      type: "common-mistakes",
      items: [
        {
          "mistake":"Confusing fan-in with fan-out.",
          "correction":"Fan-in counts gate inputs. Fan-out counts driven loads."
        },
        {
          "mistake":"Assuming propagation delay is zero.",
          "correction":"Every practical gate has finite delay."
        }
      ]
    },
    {
      type: "summary",
      title: "Lesson Summary",
      points: [
        "Propagation delay determines circuit speed.",
        "Fan-in counts inputs; fan-out measures driving capability.",
        "Power dissipation influences efficiency and heating.",
        "Noise margin determines voltage robustness.",
        "Speed-power product compares logic-family efficiency."
      ]
    }
  ]
};
