import type { Lesson } from "../../types";

export const digitalElectronicsFoundationsLogicLevelsLesson: Lesson = {
  id: "digital-electronics-foundations-logic-levels",
  subjectId: "digital-electronics",
  chapterId: "digital-electronics-foundations",
  topicId: "digital-electronics-foundations-logic-levels",
  title: "Logic Levels",
  summary:
    "Understand how real voltage ranges represent logic 0 and logic 1, how input and output thresholds are specified, why undefined regions exist, and how to judge whether two digital devices can be connected safely.",
  difficulty: "beginner",
  estimatedMinutes: 35,
  order: 6,
  tags: [
    "digital-electronics",
    "logic-levels",
    "logic-thresholds",
    "ttl",
    "cmos",
    "vih",
    "vil",
    "voh",
    "vol",
    "interfacing",
    "dsssb",
  ],
  visibility: "draft",
  quizId: "digital-electronics-foundations-logic-levels-quiz",
  learningObjectives: [
    "Explain why logic 0 and logic 1 are represented by voltage ranges rather than exact voltages.",
    "Distinguish input thresholds from guaranteed output levels.",
    "Interpret the symbols VIL, VIH, VOL, and VOH correctly.",
    "Identify valid LOW, valid HIGH, and undefined input regions from a specification.",
    "Evaluate whether one digital output can reliably drive another digital input.",
    "Recognise common TTL and CMOS logic-level assumptions and exam traps.",
  ],
  blocks: [
    {
      type: "paragraph",
      text:
        "Digital circuits process the abstract values 0 and 1, but their pins carry physical voltages. A logic family therefore defines voltage ranges that are accepted as LOW or HIGH. These ranges allow a receiver to tolerate small variations, electrical noise, supply changes, loading, temperature, and manufacturing differences.",
    },
    {
      type: "callout",
      variant: "info",
      title: "Core idea",
      text:
        "A logic value is not normally represented by one exact voltage. It is represented by a guaranteed range of voltages.",
    },
    {
      type: "heading",
      level: 2,
      text: "From Logical Values to Physical Voltages",
    },
    {
      type: "definition",
      term: "Logic level",
      definition:
        "A permitted range of an electrical quantity, usually voltage, that a digital circuit interprets as a particular logical state.",
    },
    {
      type: "paragraph",
      text:
        "In positive logic, a lower voltage range represents logic 0 and a higher voltage range represents logic 1. The exact numerical limits depend on the technology, supply voltage, device family, operating conditions, and whether the specification refers to an input or an output.",
    },
    {
      type: "comparison",
      title: "Abstract logic and physical implementation",
      columns: ["Concept", "Meaning", "Example"],
      rows: [
        [
          "Logic 0",
          "Abstract binary state",
          "May be represented by a voltage near 0 V",
        ],
        [
          "Logic 1",
          "Abstract binary state",
          "May be represented by a voltage near the positive supply",
        ],
        [
          "LOW",
          "Lower physical signal range",
          "A receiver may accept several different voltages as LOW",
        ],
        [
          "HIGH",
          "Higher physical signal range",
          "A receiver may accept several different voltages as HIGH",
        ],
      ],
    },
    {
      type: "callout",
      variant: "warning",
      title: "Common misconception",
      text:
        "Logic 0 does not always mean exactly 0 V, and logic 1 does not always mean exactly the supply voltage. Real devices specify valid ranges.",
    },
    {
      type: "heading",
      level: 2,
      text: "Why Logic Levels Are Ranges",
    },
    {
      type: "list",
      style: "bullet",
      items: [
        "Output voltage changes slightly with load current.",
        "Power-supply voltage is never perfectly constant.",
        "Wires and circuit traces introduce resistance, capacitance, and interference.",
        "Temperature affects transistor characteristics.",
        "Manufactured devices are not perfectly identical.",
        "Noise may add to or subtract from the intended signal voltage.",
      ],
    },
    {
      type: "highlight",
      title: "Engineering reason",
      text:
        "Digital design remains reliable because a receiver accepts a range of voltages as the same logical value instead of demanding one exact value.",
    },
    {
      type: "heading",
      level: 2,
      text: "Input Logic Thresholds",
    },
    {
      type: "definition",
      term: "VIL(max)",
      definition:
        "The maximum input voltage guaranteed to be recognised as logic LOW. Any input voltage at or below this limit must be accepted as LOW.",
    },
    {
      type: "definition",
      term: "VIH(min)",
      definition:
        "The minimum input voltage guaranteed to be recognised as logic HIGH. Any input voltage at or above this limit must be accepted as HIGH.",
    },
    {
      type: "table",
      headers: ["Input voltage", "Receiver interpretation"],
      rows: [
        ["$V_{IN} \\le V_{IL(max)}$", "Guaranteed LOW"],
        [
          "$V_{IL(max)} < V_{IN} < V_{IH(min)}$",
          "Undefined or indeterminate region",
        ],
        ["$V_{IN} \\ge V_{IH(min)}$", "Guaranteed HIGH"],
      ],
      caption: "General input interpretation using VIL and VIH.",
    },
    {
      type: "callout",
      variant: "exam",
      title: "Exam trap",
      text:
        "VIL and VIH are input requirements. They tell you what the receiving device is guaranteed to recognise.",
    },
    {
      type: "heading",
      level: 3,
      text: "The Undefined Region",
    },
    {
      type: "definition",
      term: "Undefined input region",
      definition:
        "The voltage interval between VIL(max) and VIH(min), where the manufacturer does not guarantee whether the input will be interpreted as LOW or HIGH.",
    },
    {
      type: "paragraph",
      text:
        "An input in the undefined region is not a third digital state. It is an unreliable operating condition. The device may read it as 0, read it as 1, respond differently across devices, or switch unexpectedly when noise is present.",
    },
    {
      type: "callout",
      variant: "warning",
      title: "Do not design inside the undefined region",
      text:
        "A voltage in this interval must not be intentionally used to represent a stable binary value.",
    },
    {
      type: "heading",
      level: 2,
      text: "Output Logic Levels",
    },
    {
      type: "definition",
      term: "VOL(max)",
      definition:
        "The maximum output voltage that a device guarantees when producing logic LOW under the specified loading conditions.",
    },
    {
      type: "definition",
      term: "VOH(min)",
      definition:
        "The minimum output voltage that a device guarantees when producing logic HIGH under the specified loading conditions.",
    },
    {
      type: "table",
      headers: ["Output state", "Guaranteed output condition"],
      rows: [
        ["LOW output", "$V_{OUT} \\le V_{OL(max)}$"],
        ["HIGH output", "$V_{OUT} \\ge V_{OH(min)}$"],
      ],
      caption: "Guaranteed output levels.",
    },
    {
      type: "callout",
      variant: "exam",
      title: "Input versus output notation",
      text:
        "The second letter identifies the direction: I means input and O means output. The final letter identifies the logical level: L means LOW and H means HIGH.",
    },
    {
      type: "keyPoints",
      points: [
        "VIL: input LOW threshold.",
        "VIH: input HIGH threshold.",
        "VOL: output LOW guarantee.",
        "VOH: output HIGH guarantee.",
        "For input specifications, VIL is a maximum and VIH is a minimum.",
        "For output specifications, VOL is a maximum and VOH is a minimum.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "How to Read a Logic-Level Specification",
    },
    {
      type: "steps",
      title: "Three-step method",
      steps: [
        {
          title: "Identify whether the number belongs to an input or output",
          text:
            "Use I for input and O for output in the symbol.",
        },
        {
          title: "Identify whether it applies to LOW or HIGH",
          text:
            "Use L for LOW and H for HIGH.",
        },
        {
          title: "Apply the inequality correctly",
          text:
            "LOW limits use an upper bound; HIGH guarantees use a lower bound.",
        },
      ],
    },
    {
      type: "worked-example",
      title: "Example 1: Classifying an input voltage",
      problem:
        "A receiver specifies VIL(max) = 0.8 V and VIH(min) = 2.0 V. Classify input voltages of 0.6 V, 1.4 V, and 2.5 V.",
      steps: [
        {
          title: "Classify 0.6 V",
          text:
            "Because 0.6 V is less than or equal to 0.8 V, it is guaranteed LOW.",
        },
        {
          title: "Classify 1.4 V",
          text:
            "Because 1.4 V lies between 0.8 V and 2.0 V, it is in the undefined region.",
        },
        {
          title: "Classify 2.5 V",
          text:
            "Because 2.5 V is greater than or equal to 2.0 V, it is guaranteed HIGH.",
        },
      ],
      finalAnswer:
        "0.6 V is LOW, 1.4 V is undefined, and 2.5 V is HIGH.",
    },
    {
      type: "heading",
      level: 2,
      text: "Interfacing One Digital Device to Another",
    },
    {
      type: "paragraph",
      text:
        "For reliable communication, the driving device's guaranteed output levels must satisfy the receiving device's input requirements.",
    },
    {
      type: "formula",
      name: "Reliable HIGH-level compatibility",
      latex: "V_{OH(min,driver)} \\ge V_{IH(min,receiver)}",
      description:
        "The weakest guaranteed HIGH from the driver must still be high enough for the receiver.",
    },
    {
      type: "formula",
      name: "Reliable LOW-level compatibility",
      latex: "V_{OL(max,driver)} \\le V_{IL(max,receiver)}",
      description:
        "The worst guaranteed LOW from the driver must still be low enough for the receiver.",
    },
    {
      type: "worked-example",
      title: "Example 2: Checking compatibility",
      problem:
        "A driver guarantees VOH(min) = 2.4 V and VOL(max) = 0.4 V. A receiver requires VIH(min) = 2.0 V and VIL(max) = 0.8 V. Can the driver reliably drive the receiver?",
      steps: [
        {
          title: "Check HIGH compatibility",
          text:
            "2.4 V is greater than or equal to 2.0 V, so the HIGH requirement is satisfied.",
        },
        {
          title: "Check LOW compatibility",
          text:
            "0.4 V is less than or equal to 0.8 V, so the LOW requirement is satisfied.",
        },
      ],
      finalAnswer:
        "Yes. Both HIGH and LOW compatibility conditions are satisfied.",
    },
    {
      type: "worked-example",
      title: "Example 3: Detecting an incompatible HIGH level",
      problem:
        "A driver guarantees VOH(min) = 2.4 V, but the receiver requires VIH(min) = 3.0 V. Is HIGH-level operation guaranteed?",
      steps: [
        {
          title: "Compare the limits",
          text:
            "The driver may produce a valid HIGH as low as 2.4 V, while the receiver requires at least 3.0 V.",
        },
        {
          title: "Reach the design conclusion",
          text:
            "Because 2.4 V is below 3.0 V, the receiver is not guaranteed to recognise the driver's HIGH output.",
        },
      ],
      finalAnswer:
        "No. A level translator, compatible buffer, or different interface arrangement may be required.",
    },
    {
      type: "heading",
      level: 2,
      text: "Typical 5 V TTL Logic Levels",
    },
    {
      type: "paragraph",
      text:
        "A commonly taught standard TTL input specification uses VIL(max) = 0.8 V and VIH(min) = 2.0 V. Typical guaranteed output limits are VOL(max) = 0.4 V and VOH(min) = 2.4 V under specified loading. These are classic reference values for exam questions, but an actual design must use the relevant data sheet.",
    },
    {
      type: "table",
      headers: ["Parameter", "Common textbook TTL value", "Meaning"],
      rows: [
        ["VIL(max)", "0.8 V", "Highest guaranteed LOW input"],
        ["VIH(min)", "2.0 V", "Lowest guaranteed HIGH input"],
        ["VOL(max)", "0.4 V", "Highest guaranteed LOW output"],
        ["VOH(min)", "2.4 V", "Lowest guaranteed HIGH output"],
      ],
      caption: "Common 5 V TTL reference values.",
    },
    {
      type: "callout",
      variant: "warning",
      title: "Why 2.4 V can still be a valid HIGH",
      text:
        "A 5 V TTL output does not need to reach exactly 5 V to represent HIGH. It only needs to meet the specified VOH guarantee and the receiver's VIH requirement.",
    },
    {
      type: "heading",
      level: 2,
      text: "Typical CMOS Logic Levels",
    },
    {
      type: "paragraph",
      text:
        "Traditional CMOS thresholds are often expressed as fractions of the supply voltage. A common introductory approximation is that voltages up to about 0.3VDD are LOW and voltages from about 0.7VDD upward are HIGH. The exact limits depend on the CMOS family and must be taken from the data sheet.",
    },
    {
      type: "formula",
      name: "Common CMOS LOW-input approximation",
      latex: "V_{IL(max)} \\approx 0.3V_{DD}",
    },
    {
      type: "formula",
      name: "Common CMOS HIGH-input approximation",
      latex: "V_{IH(min)} \\approx 0.7V_{DD}",
    },
    {
      type: "worked-example",
      title: "Example 4: Approximate CMOS thresholds",
      problem:
        "For a 5 V CMOS device using the common 0.3VDD and 0.7VDD approximations, estimate VIL(max) and VIH(min).",
      steps: [
        {
          title: "Calculate VIL(max)",
          text:
            "$0.3 \\times 5 = 1.5$ V.",
        },
        {
          title: "Calculate VIH(min)",
          text:
            "$0.7 \\times 5 = 3.5$ V.",
        },
      ],
      finalAnswer:
        "Approximately VIL(max) = 1.5 V and VIH(min) = 3.5 V.",
    },
    {
      type: "comparison",
      title: "Textbook-level TTL and CMOS comparison",
      columns: ["Aspect", "Classic 5 V TTL", "Traditional CMOS"],
      rows: [
        [
          "Threshold basis",
          "Often taught using fixed reference values",
          "Often related to VDD",
        ],
        [
          "Typical HIGH input requirement",
          "About 2.0 V minimum",
          "Often about 0.7VDD minimum",
        ],
        [
          "Typical LOW input requirement",
          "About 0.8 V maximum",
          "Often about 0.3VDD maximum",
        ],
        [
          "Design rule",
          "Use family-specific data sheet",
          "Use family-specific data sheet",
        ],
      ],
    },
    {
      type: "callout",
      variant: "exam",
      title: "DSSSB focus",
      text:
        "Questions commonly ask you to identify the undefined region, expand VIL/VIH/VOH/VOL, classify a given voltage, or determine whether a driver and receiver are compatible.",
    },
    {
      type: "heading",
      level: 2,
      text: "5 V and 3.3 V Interfacing",
    },
    {
      type: "paragraph",
      text:
        "A 3.3 V output may or may not satisfy the HIGH-input requirement of a 5 V device. Similarly, a 5 V output may exceed the maximum permitted voltage of a 3.3 V input and damage it. Logic recognition and voltage tolerance are separate checks.",
    },
    {
      type: "keyPoints",
      points: [
        "First check whether the receiver will interpret LOW and HIGH correctly.",
        "Then check absolute maximum input ratings and whether the input is 5 V tolerant.",
        "A signal may be logically compatible yet electrically unsafe.",
        "Use a level shifter, resistor network, open-drain interface, or suitable buffer when required.",
      ],
    },
    {
      type: "callout",
      variant: "warning",
      title: "Safety trap",
      text:
        "Do not assume that because a 3.3 V device can recognise a signal, it can safely tolerate a 5 V input. Consult the absolute maximum ratings and recommended operating conditions.",
    },
    {
      type: "heading",
      level: 2,
      text: "Floating Inputs",
    },
    {
      type: "definition",
      term: "Floating input",
      definition:
        "An input that is not being driven to a defined HIGH or LOW voltage.",
    },
    {
      type: "paragraph",
      text:
        "A floating digital input can pick up interference and may be interpreted unpredictably. Pull-up or pull-down resistors are often used to establish a known default logic level.",
    },
    {
      type: "callout",
      variant: "tip",
      title: "Practical rule",
      text:
        "Unused digital inputs should normally be connected according to the manufacturer's recommendation rather than left floating.",
    },
    {
      type: "heading",
      level: 2,
      text: "Common Mistakes",
    },
    {
      type: "common-mistakes",
      items: [
        {
          mistake:
            "Assuming every HIGH output equals exactly the supply voltage.",
          correction:
            "Use VOH(min), not an ideal supply value, when checking guaranteed operation.",
        },
        {
          mistake:
            "Treating every voltage above VIL(max) as HIGH.",
          correction:
            "Voltages between VIL(max) and VIH(min) are undefined, not guaranteed HIGH.",
        },
        {
          mistake:
            "Using VIH and VIL as output specifications.",
          correction:
            "VIH and VIL belong to receiving inputs; VOH and VOL belong to driving outputs.",
        },
        {
          mistake:
            "Checking only the HIGH-level condition during interfacing.",
          correction:
            "Both HIGH and LOW compatibility conditions must be satisfied.",
        },
        {
          mistake:
            "Assuming logical compatibility guarantees electrical safety.",
          correction:
            "Also check maximum input voltage, current limits, and device tolerance.",
        },
        {
          mistake:
            "Using textbook TTL or CMOS values for every modern IC.",
          correction:
            "Reference values help in exams, but real design requires the exact device data sheet.",
        },
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Exam Strategy",
    },
    {
      type: "exam-pattern",
      exam: "DSSSB TGT Computer Science",
      frequency: "frequent",
      note:
        "Expect direct definitions, symbol expansion, voltage classification, and simple compatibility questions. Write the four parameters and their meanings before solving numerical options.",
    },
    {
      type: "exam-pattern",
      exam: "GATE and university examinations",
      frequency: "occasional",
      note:
        "Questions may combine logic-level compatibility with noise margins, loading, fan-out, or mixed-family interfacing.",
    },
    {
      type: "steps",
      title: "Fast method for threshold questions",
      steps: [
        {
          title: "Write the LOW and HIGH input limits",
          text:
            "Mark VIL(max) and VIH(min) on an imaginary voltage axis.",
        },
        {
          title: "Place the given voltage",
          text:
            "At or below VIL means LOW; at or above VIH means HIGH.",
        },
        {
          title: "Treat the middle region as undefined",
          text:
            "Do not force an answer of 0 or 1 if the value lies between the thresholds.",
        },
      ],
    },
    {
      type: "flashcards",
      title: "Rapid Revision Flashcards",
      cards: [
        {
          front: "What does VIL(max) mean?",
          back:
            "The maximum input voltage guaranteed to be recognised as LOW.",
        },
        {
          front: "What does VIH(min) mean?",
          back:
            "The minimum input voltage guaranteed to be recognised as HIGH.",
        },
        {
          front: "What does VOL(max) mean?",
          back:
            "The maximum output voltage guaranteed while producing LOW.",
        },
        {
          front: "What does VOH(min) mean?",
          back:
            "The minimum output voltage guaranteed while producing HIGH.",
        },
        {
          front: "What is the undefined region?",
          back:
            "The interval between VIL(max) and VIH(min), where no input interpretation is guaranteed.",
        },
        {
          front: "What conditions establish interface compatibility?",
          back:
            "VOH(min,driver) must be at least VIH(min,receiver), and VOL(max,driver) must be at most VIL(max,receiver).",
        },
      ],
    },
    {
      type: "practice-question",
      id: "logic-levels-practice-1",
      prompt:
        "A receiver specifies VIL(max) = 0.8 V and VIH(min) = 2.0 V. How should an input of 1.2 V be classified?",
      questionType: "mcq",
      options: [
        { id: "a", text: "Guaranteed LOW" },
        { id: "b", text: "Guaranteed HIGH" },
        { id: "c", text: "Undefined" },
        { id: "d", text: "Always logic 1" },
      ],
      correctAnswer: "c",
      explanation:
        "1.2 V lies between 0.8 V and 2.0 V, so it is in the undefined input region.",
      difficulty: "beginner",
    },
    {
      type: "practice-question",
      id: "logic-levels-practice-2",
      prompt:
        "Which inequality is required for reliable HIGH-level interfacing?",
      questionType: "mcq",
      options: [
        {
          id: "a",
          text: "$V_{OH(min,driver)} \\ge V_{IH(min,receiver)}$",
        },
        {
          id: "b",
          text: "$V_{OH(min,driver)} < V_{IL(max,receiver)}$",
        },
        {
          id: "c",
          text: "$V_{OL(max,driver)} \\ge V_{IH(min,receiver)}$",
        },
        {
          id: "d",
          text: "$V_{IL(max,driver)} = V_{DD}$",
        },
      ],
      correctAnswer: "a",
      explanation:
        "The driver's weakest guaranteed HIGH must still meet or exceed the receiver's minimum accepted HIGH.",
      difficulty: "intermediate",
    },
    {
      type: "practice-question",
      id: "logic-levels-practice-3",
      prompt:
        "Which parameter specifies the highest guaranteed LOW output voltage?",
      questionType: "mcq",
      options: [
        { id: "a", text: "VIL(max)" },
        { id: "b", text: "VIH(min)" },
        { id: "c", text: "VOL(max)" },
        { id: "d", text: "VOH(min)" },
      ],
      correctAnswer: "c",
      explanation:
        "O indicates output and L indicates LOW, so VOL(max) is the maximum guaranteed LOW output voltage.",
      difficulty: "beginner",
    },
    {
      type: "summary",
      title: "Lesson Summary",
      points: [
        "Logic 0 and logic 1 are represented by voltage ranges, not universal exact voltages.",
        "VIL(max) and VIH(min) describe what a receiver accepts as LOW and HIGH.",
        "VOL(max) and VOH(min) describe what a driver guarantees as LOW and HIGH.",
        "The region between VIL(max) and VIH(min) is undefined and must not be used intentionally.",
        "Reliable interfacing requires both HIGH-level and LOW-level compatibility.",
        "Classic TTL values are useful for exams, while real designs require exact data-sheet values.",
        "CMOS thresholds often depend on VDD, but the exact family specification is authoritative.",
        "Logical compatibility does not by itself guarantee voltage tolerance or electrical safety.",
      ],
    },
  ],
};
