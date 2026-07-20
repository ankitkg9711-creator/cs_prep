import type { Lesson } from "../../types";

export const digitalElectronicsFoundationsPositiveAndNegativeLogicLesson: Lesson = {
  id: "digital-electronics-foundations-positive-and-negative-logic",
  subjectId: "digital-electronics",
  chapterId: "digital-electronics-foundations",
  topicId: "digital-electronics-foundations-positive-and-negative-logic",
  title: "Positive and Negative Logic",
  summary:
    "Learn how physical voltage levels are assigned logical meanings, distinguish positive and negative logic conventions, interpret active-HIGH and active-LOW signals, and avoid the most common exam traps involving bubbles, complemented variables, and control pins.",
  difficulty: "beginner",
  estimatedMinutes: 45,
  order: 5,
  tags: [
    "digital-electronics",
    "foundations",
    "positive-logic",
    "negative-logic",
    "active-high",
    "active-low",
    "logic-convention",
    "dsssb",
  ],
  visibility: "published",
  learningObjectives: [
    "Distinguish a physical voltage level from the logical value assigned to it.",
    "Define positive logic and negative logic precisely.",
    "Translate the same two-level electrical signal between positive-logic and negative-logic interpretations.",
    "Interpret active-HIGH and active-LOW control signals from names, bars, bubbles, and data-sheet notation.",
    "Explain why an active-LOW signal is not the same thing as an entire circuit using negative logic.",
    "Solve conceptual and exam-oriented questions involving logic conventions without confusing voltage, logic value, and signal assertion.",
  ],
  blocks: [
    {
      type: "paragraph",
      text:
        "A digital circuit operates with physical quantities such as voltage, but Boolean algebra operates with abstract symbols such as 0 and 1. Positive and negative logic are the conventions that connect these two domains. The electrical circuit supplies two distinguishable levels; the designer decides which logical value each level represents.",
    },
    {
      type: "callout",
      variant: "info",
      title: "The central idea",
      text:
        "HIGH and LOW describe physical signal levels. Logic 1 and logic 0 describe logical meanings. They are related by a convention, but they are not identical concepts.",
    },
    {
      type: "heading",
      level: 2,
      text: "Prerequisite Recall: Voltage Levels and Logic States",
    },
    {
      type: "paragraph",
      text:
        "A binary digital system uses two distinguishable physical conditions. In voltage-mode logic, these are called the higher level and the lower level. To reason about circuits, we assign the symbols 1 and 0 to those levels. This assignment is called the logic convention.",
    },
    {
      type: "definition",
      term: "Physical level",
      definition:
        "The actual electrical condition present at a terminal, such as a higher-voltage range or a lower-voltage range.",
    },
    {
      type: "definition",
      term: "Logical value",
      definition:
        "The abstract binary meaning, 1 or 0, assigned to a physical level for analysis and design.",
    },
    {
      type: "definition",
      term: "Logic convention",
      definition:
        "The rule that maps the two physical signal levels to the two logical values 1 and 0.",
    },
    {
      type: "callout",
      variant: "warning",
      title: "Do not memorize HIGH = 1 as a universal law",
      text:
        "HIGH = 1 is true under positive logic. Under negative logic, the same HIGH level represents logic 0. The voltage has not changed; only its logical interpretation has changed.",
    },
    {
      type: "heading",
      level: 2,
      text: "Why a Logic Convention Is Necessary",
    },
    {
      type: "paragraph",
      text:
        "Suppose a wire can reliably be in one of two voltage ranges: approximately 0 V or approximately 5 V. The wire itself does not contain a visible symbol 0 or 1. Engineers must define how these physical levels will be interpreted. Once the mapping is fixed, Boolean operations, truth tables, and logical reasoning become possible.",
    },
    {
      type: "steps",
      title: "From electricity to Boolean meaning",
      steps: [
        {
          title: "Identify two distinguishable physical levels",
          text:
            "For example, a lower-voltage range and a higher-voltage range.",
        },
        {
          title: "Assign logical symbols",
          text:
            "Choose which level represents logic 1 and which represents logic 0.",
        },
        {
          title: "Analyze the circuit logically",
          text:
            "Use Boolean algebra, truth tables, and logic-gate symbols according to the chosen mapping.",
        },
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Positive Logic",
    },
    {
      type: "definition",
      term: "Positive logic",
      definition:
        "A logic convention in which the higher physical level represents logic 1 and the lower physical level represents logic 0.",
    },
    {
      type: "table",
      headers: ["Physical signal level", "Logical value under positive logic"],
      rows: [
        ["Higher level (HIGH)", "1"],
        ["Lower level (LOW)", "0"],
      ],
      caption: "Positive-logic assignment.",
    },
    {
      type: "paragraph",
      text:
        "Positive logic is the convention most commonly assumed in introductory truth tables and Boolean expressions. When a question merely states that an input is HIGH and asks for its binary value, the expected answer is usually 1 unless another convention is explicitly given.",
    },
    {
      type: "callout",
      variant: "tip",
      title: "Memory anchor",
      text:
        "Positive logic preserves the natural ordering: the higher physical level is assigned the higher binary digit, 1.",
    },
    {
      type: "heading",
      level: 2,
      text: "Negative Logic",
    },
    {
      type: "definition",
      term: "Negative logic",
      definition:
        "A logic convention in which the lower physical level represents logic 1 and the higher physical level represents logic 0.",
    },
    {
      type: "table",
      headers: ["Physical signal level", "Logical value under negative logic"],
      rows: [
        ["Higher level (HIGH)", "0"],
        ["Lower level (LOW)", "1"],
      ],
      caption: "Negative-logic assignment.",
    },
    {
      type: "paragraph",
      text:
        "Negative logic reverses the logical interpretation of the same two electrical levels. It does not require negative voltage, and it does not mean that the circuit is malfunctioning. The word negative refers to the reversed correspondence between physical magnitude and logical value.",
    },
    {
      type: "callout",
      variant: "warning",
      title: "Negative logic does not mean negative voltage",
      text:
        "A negative-logic system may use 0 V and +5 V. The lower level, 0 V, is interpreted as logic 1, while the higher level, +5 V, is interpreted as logic 0.",
    },
    {
      type: "heading",
      level: 2,
      text: "Positive Logic and Negative Logic Compared",
    },
    {
      type: "comparison",
      title: "Same hardware levels, different logical meanings",
      columns: ["Basis", "Positive logic", "Negative logic"],
      rows: [
        [
          "Higher physical level",
          "Logic 1",
          "Logic 0",
        ],
        [
          "Lower physical level",
          "Logic 0",
          "Logic 1",
        ],
        [
          "Meaning of assertion",
          "Often represented by HIGH for an active-HIGH signal",
          "Often represented by LOW when the logical assertion is encoded by the lower level",
        ],
        [
          "Voltage polarity required",
          "No special polarity requirement",
          "No negative voltage is required",
        ],
        [
          "Boolean symbols",
          "0 and 1",
          "0 and 1",
        ],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Worked Example 1: Interpreting the Same Voltage",
    },
    {
      type: "paragraph",
      text:
        "A two-level system uses 0 V as its lower level and 5 V as its higher level. Determine the logical value of 5 V under each convention.",
    },
    {
      type: "steps",
      title: "Solution",
      steps: [
        {
          title: "Identify the physical level",
          text:
            "5 V is the higher of the two permitted levels, so it is HIGH.",
        },
        {
          title: "Apply positive logic",
          text:
            "Under positive logic, HIGH represents logic 1.",
        },
        {
          title: "Apply negative logic",
          text:
            "Under negative logic, HIGH represents logic 0.",
        },
      ],
    },
    {
      type: "callout",
      variant: "info",
      title: "Result",
      text:
        "The same 5 V signal represents 1 under positive logic and 0 under negative logic. The physical voltage is unchanged; only the interpretation differs.",
    },
    {
      type: "heading",
      level: 2,
      text: "Worked Example 2: Translating a Bit Pattern",
    },
    {
      type: "paragraph",
      text:
        "A sequence of physical levels is HIGH, LOW, HIGH, HIGH, LOW. Under positive logic it represents 1 0 1 1 0. Under negative logic, every logical interpretation is complemented, so the same waveform represents 0 1 0 0 1.",
    },
    {
      type: "table",
      headers: ["Position", "Physical level", "Positive-logic value", "Negative-logic value"],
      rows: [
        ["1", "HIGH", "1", "0"],
        ["2", "LOW", "0", "1"],
        ["3", "HIGH", "1", "0"],
        ["4", "HIGH", "1", "0"],
        ["5", "LOW", "0", "1"],
      ],
      caption: "The same waveform under two logic conventions.",
    },
    {
      type: "keyPoints",
      points: [
        "When the physical waveform remains unchanged, changing from positive logic to negative logic complements every logical value.",
        "A positive-logic 1 becomes a negative-logic 0 for the same physical level.",
        "A positive-logic 0 becomes a negative-logic 1 for the same physical level.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Signal Assertion: Active and Inactive States",
    },
    {
      type: "definition",
      term: "Asserted signal",
      definition:
        "A control signal is asserted when it is in the state that commands, enables, selects, resets, interrupts, or otherwise activates its intended function.",
    },
    {
      type: "definition",
      term: "Deasserted signal",
      definition:
        "A control signal is deasserted when it is in the state that does not request its intended function.",
    },
    {
      type: "paragraph",
      text:
        "The words asserted and deasserted are better than on and off because a function may be asserted by either HIGH or LOW. You must inspect whether the signal is active-HIGH or active-LOW.",
    },
    {
      type: "heading",
      level: 2,
      text: "Active-HIGH Signals",
    },
    {
      type: "definition",
      term: "Active-HIGH signal",
      definition:
        "A signal whose intended function is asserted when the physical signal is HIGH and deasserted when it is LOW.",
    },
    {
      type: "table",
      headers: ["Physical level", "State of an active-HIGH ENABLE signal"],
      rows: [
        ["HIGH", "ENABLE asserted; function enabled"],
        ["LOW", "ENABLE deasserted; function disabled"],
      ],
      caption: "Behavior of an active-HIGH control signal.",
    },
    {
      type: "heading",
      level: 2,
      text: "Active-LOW Signals",
    },
    {
      type: "definition",
      term: "Active-LOW signal",
      definition:
        "A signal whose intended function is asserted when the physical signal is LOW and deasserted when it is HIGH.",
    },
    {
      type: "table",
      headers: ["Physical level", "State of an active-LOW RESET signal"],
      rows: [
        ["LOW", "RESET asserted; device held in or driven to reset"],
        ["HIGH", "RESET deasserted; normal operation permitted"],
      ],
      caption: "Behavior of an active-LOW control signal.",
    },
    {
      type: "callout",
      variant: "warning",
      title: "Active-LOW is not automatically negative logic",
      text:
        "A modern circuit can be analyzed using positive logic while still containing individual active-LOW control pins. Active-LOW describes when one signal performs its function; negative logic describes the mapping used for logical 0 and 1 throughout an interpretation.",
    },
    {
      type: "heading",
      level: 2,
      text: "How Active-LOW Signals Are Written",
    },
    {
      type: "table",
      headers: ["Notation", "Typical meaning"],
      rows: [
        ["RESET with an overbar", "RESET is active when LOW"],
        ["/RESET", "Slash prefix indicates active-LOW"],
        ["RESET_N", "Suffix N indicates active-LOW"],
        ["nRESET", "Prefix n indicates active-LOW"],
        ["RESET#", "Hash suffix is sometimes used for active-LOW"],
        ["Bubble on a logic-symbol terminal", "The terminal is complemented or active-LOW"],
      ],
      caption: "Common active-LOW naming and symbol conventions.",
    },
    {
      type: "callout",
      variant: "info",
      title: "Read the function and the polarity separately",
      text:
        "RESET_N names the function RESET and states that its active level is LOW. Therefore, RESET_N = 0 means reset is requested, while RESET_N = 1 means reset is released.",
    },
    {
      type: "heading",
      level: 2,
      text: "Bubbles and Complemented Terminals",
    },
    {
      type: "paragraph",
      text:
        "A bubble drawn at a gate input or output indicates logical complementation at that terminal. At an input, it means the gate internally responds to the complement of the externally shown signal. At an output, it means the displayed output is complemented.",
    },
    {
      type: "keyPoints",
      points: [
        "A bubble means inversion or an active-LOW interpretation at that terminal.",
        "An input bubble means the input is considered asserted when its external physical level is LOW.",
        "An output bubble means the gate produces the complement of the unbubbled output function.",
        "A bubble is not a decorative mark; it changes the Boolean interpretation.",
      ],
    },
    {
      type: "callout",
      variant: "warning",
      title: "Bubble does not mean every input is automatically negated in every description",
      text:
        "The exact Boolean expression depends on where the bubble appears. A bubble on one input complements only that input. A bubble on the output complements the complete gate output.",
    },
    {
      type: "heading",
      level: 2,
      text: "Real Hardware Examples",
    },
    {
      type: "table",
      headers: ["Signal", "Common polarity", "Interpretation"],
      rows: [
        [
          "RESET_N",
          "Active-LOW",
          "LOW forces reset; HIGH permits normal operation.",
        ],
        [
          "CS_N or CE_N",
          "Active-LOW",
          "LOW selects or enables the chip; HIGH deselects it.",
        ],
        [
          "ENABLE",
          "Often active-HIGH",
          "HIGH enables the controlled block.",
        ],
        [
          "INT_N",
          "Active-LOW",
          "A peripheral pulls the line LOW to request an interrupt.",
        ],
        [
          "OE_N",
          "Active-LOW",
          "LOW enables an output driver; HIGH places it in the disabled state.",
        ],
      ],
      caption: "Typical active-HIGH and active-LOW control signals.",
    },
    {
      type: "heading",
      level: 3,
      text: "Why Active-LOW Signals Are Common",
    },
    {
      type: "list",
      style: "bullet",
      items: [
        "Some transistor and open-collector or open-drain structures naturally pull a line toward the lower level.",
        "Several devices can sometimes share a wired control line and assert it by pulling it LOW.",
        "Pull-up resistors can keep a control signal safely deasserted when no device actively drives it.",
        "Historical TTL and interface practices made active-LOW controls common in many IC families.",
        "A signal can be designed so that an unpowered or disconnected driver does not accidentally assert the function, depending on the surrounding circuit.",
      ],
    },
    {
      type: "callout",
      variant: "info",
      title: "Engineering perspective",
      text:
        "The choice of active-HIGH or active-LOW is often determined by transistor structure, interface sharing, fail-safe behavior, and system architecture—not by a belief that one convention is universally superior.",
    },
    {
      type: "heading",
      level: 2,
      text: "Worked Example 3: Active-LOW Reset",
    },
    {
      type: "paragraph",
      text:
        "A microcontroller has a pin named RESET_N. Determine the device state when RESET_N is 0 and when it is 1.",
    },
    {
      type: "steps",
      title: "Solution",
      steps: [
        {
          title: "Recognize the notation",
          text:
            "The suffix _N indicates an active-LOW signal.",
        },
        {
          title: "Evaluate RESET_N = 0",
          text:
            "LOW is the asserted state, so reset is active.",
        },
        {
          title: "Evaluate RESET_N = 1",
          text:
            "HIGH is the deasserted state, so the device may operate normally.",
        },
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Worked Example 4: Active-HIGH Enable and Active-LOW Chip Select",
    },
    {
      type: "paragraph",
      text:
        "A memory device operates only when ENABLE = 1 and CS_N = 0. ENABLE is active-HIGH; CS_N is active-LOW. The memory is therefore selected only when the first control is physically HIGH and the second is physically LOW.",
    },
    {
      type: "table",
      headers: ["ENABLE", "CS_N", "Memory selected?"],
      rows: [
        ["0", "0", "No; ENABLE is deasserted"],
        ["0", "1", "No; both controls are deasserted"],
        ["1", "0", "Yes; both required functions are asserted"],
        ["1", "1", "No; CS_N is deasserted"],
      ],
      caption: "Mixed-polarity control conditions.",
    },
    {
      type: "heading",
      level: 2,
      text: "Logic Convention and Gate Interpretation",
    },
    {
      type: "paragraph",
      text:
        "A gate's physical input-output behavior can be described differently under different logic conventions. Because changing the convention complements the logical interpretation of every terminal, a physical circuit described as one gate under positive logic may correspond to a dual gate description under negative logic.",
    },
    {
      type: "callout",
      variant: "info",
      title: "Important exam relationship",
      text:
        "When both inputs and output are reinterpreted from positive logic to negative logic, AND and OR functions exchange roles, and NAND and NOR functions exchange roles. This follows from De Morgan's laws.",
    },
    {
      type: "table",
      headers: ["Physical circuit described in positive logic", "Equivalent description in negative logic"],
      rows: [
        ["AND", "OR"],
        ["OR", "AND"],
        ["NAND", "NOR"],
        ["NOR", "NAND"],
        ["NOT", "NOT"],
      ],
      caption: "Gate duality under a complete change of logic convention.",
    },
    {
      type: "callout",
      variant: "warning",
      title: "Use this table only when the entire interpretation changes",
      text:
        "Do not rename a gate merely because one pin is active-LOW. The AND/OR duality applies when all relevant terminal meanings are consistently translated between positive and negative logic.",
    },
    {
      type: "heading",
      level: 2,
      text: "Worked Example 5: Why AND Becomes OR",
    },
    {
      type: "paragraph",
      text:
        "Consider a physical circuit that produces a HIGH output only when both physical inputs are HIGH. Under positive logic, HIGH means 1, so the logical function is AND. Under negative logic, HIGH means 0 and LOW means 1. The output is logical 0 only when both inputs are logical 0; in all other cases it is logical 1. That is the truth table of OR.",
    },
    {
      type: "heading",
      level: 2,
      text: "Common Misconceptions",
    },
    {
      type: "common-mistakes",
      items: [
        {
          mistake: "Treating HIGH and 1 as exact synonyms",
          correction:
            "They are synonymous only under positive logic. HIGH is physical; 1 is logical.",
        },
        {
          mistake: "Assuming negative logic requires a negative supply voltage",
          correction:
            "Negative logic only reverses the level-to-value assignment. Both physical levels may be non-negative voltages.",
        },
        {
          mistake: "Calling every active-LOW pin a negative-logic system",
          correction:
            "Active-LOW specifies the assertion level of one signal. A circuit may otherwise use standard positive-logic analysis.",
        },
        {
          mistake: "Reading RESET_N = 0 as reset disabled",
          correction:
            "The _N suffix means LOW is active. RESET_N = 0 asserts reset.",
        },
        {
          mistake: "Ignoring bubbles on gate symbols",
          correction:
            "A bubble denotes complementation and changes how the terminal must be interpreted.",
        },
        {
          mistake: "Renaming an AND gate as OR because only one input is bubbled",
          correction:
            "Complete AND/OR duality requires a consistent change of convention at all relevant terminals.",
        },
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "DSSSB and Competitive-Exam Focus",
    },
    {
      type: "exam-pattern",
      exam: "DSSSB and competitive exams",
      note:
        "Questions usually test definitions, voltage-to-logic mapping, active-LOW notation, bubble interpretation, or gate duality. The most frequent trap is confusing a physical level with its assigned logical value.",
    },
    {
      type: "list",
      style: "bullet",
      items: [
        "Given HIGH and LOW levels, identify their values under positive or negative logic.",
        "Determine when RESET_N, CS_N, OE_N, or an overbarred control signal is asserted.",
        "Identify the negative-logic equivalent of an AND, OR, NAND, or NOR description.",
        "Distinguish active-LOW notation from a negative supply or a logic-0 output.",
        "Interpret a bubbled input or output in a logic symbol.",
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "Fast exam method",
      text:
        "First write the convention explicitly: positive logic means HIGH → 1 and LOW → 0; negative logic means HIGH → 0 and LOW → 1. Then translate the question. Never reason from the words HIGH or LOW alone.",
    },
    {
      type: "heading",
      level: 2,
      text: "Conceptual Memory Framework",
    },
    {
      type: "keyPoints",
      points: [
        "What is the physical level? HIGH or LOW.",
        "What logical value does the chosen convention assign? 1 or 0.",
        "Is the control function asserted or deasserted? This depends on whether the signal is active-HIGH or active-LOW.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Quick Revision Sheet",
    },
    {
      type: "table",
      headers: ["Concept", "Essential fact"],
      rows: [
        ["Positive logic", "HIGH = 1 and LOW = 0"],
        ["Negative logic", "HIGH = 0 and LOW = 1"],
        ["Active-HIGH", "Function asserted at HIGH"],
        ["Active-LOW", "Function asserted at LOW"],
        ["Bubble", "Complemented or active-LOW terminal"],
        ["RESET_N = 0", "Reset asserted"],
        ["RESET_N = 1", "Reset deasserted"],
        ["Convention change", "Logical interpretation of every unchanged physical level is complemented"],
        ["Gate duality", "AND ↔ OR and NAND ↔ NOR under complete positive/negative reinterpretation"],
      ],
      caption: "Last-minute revision table.",
    },
    {
      type: "heading",
      level: 2,
      text: "Practice Questions",
    },
    {
      type: "practice-question",
      id: "positive-negative-logic-practice-1",
      questionType: "mcq",
      prompt:
        "A two-level circuit uses 0 V and 3.3 V. Under negative logic, what logical value is represented by 0 V?",
      options: [
        { id: "a", text: "0" },
        { id: "b", text: "1" },
        { id: "c", text: "Undefined because the voltage is not negative" },
        { id: "d", text: "It must alternate between 0 and 1" },
      ],
      correctAnswer: "b",
      explanation:
        "0 V is the lower physical level. Under negative logic, the lower level represents logic 1.",
      difficulty: "beginner",
    },
    {
      type: "practice-question",
      id: "positive-negative-logic-practice-2",
      questionType: "mcq",
      prompt:
        "A pin is named OE_N. At which physical level is its output-enable function asserted?",
      options: [
        { id: "a", text: "HIGH" },
        { id: "b", text: "LOW" },
        { id: "c", text: "At both levels" },
        { id: "d", text: "Only at a negative voltage" },
      ],
      correctAnswer: "b",
      explanation:
        "The suffix _N denotes an active-LOW signal, so output enable is asserted when the pin is LOW.",
      difficulty: "beginner",
    },
    {
      type: "practice-question",
      id: "positive-negative-logic-practice-3",
      questionType: "mcq",
      prompt:
        "Which statement is correct?",
      options: [
        {
          id: "a",
          text: "Every active-LOW signal proves that the complete circuit uses negative logic.",
        },
        {
          id: "b",
          text: "Negative logic always requires a negative voltage supply.",
        },
        {
          id: "c",
          text: "A physical HIGH can represent 1 or 0 depending on the selected logic convention.",
        },
        {
          id: "d",
          text: "A bubble on a terminal has no Boolean significance.",
        },
      ],
      correctAnswer: "c",
      explanation:
        "HIGH is a physical level. Positive logic assigns it 1, while negative logic assigns it 0.",
      difficulty: "intermediate",
    },
    {
      type: "summary",
      title: "Lesson Summary",
      points: [
        "Physical HIGH and LOW levels are not inherently identical to logical 1 and 0.",
        "Positive logic assigns HIGH to 1 and LOW to 0.",
        "Negative logic assigns HIGH to 0 and LOW to 1.",
        "Changing the convention changes the logical interpretation, not the physical waveform.",
        "An active-HIGH signal is asserted at HIGH; an active-LOW signal is asserted at LOW.",
        "Bars, slash prefixes, _N suffixes, and bubbles commonly indicate active-LOW or complemented terminals.",
        "Active-LOW signaling and negative-logic interpretation are related ideas but are not interchangeable descriptions.",
        "Under complete reinterpretation, AND and OR exchange roles, while NAND and NOR exchange roles.",
      ],
    },
  ],
};
