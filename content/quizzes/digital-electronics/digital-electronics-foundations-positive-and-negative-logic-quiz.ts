import type { Quiz } from "../../types";

export const digitalElectronicsFoundationsPositiveAndNegativeLogicQuiz: Quiz = {
  id: "digital-electronics-foundations-positive-and-negative-logic-quiz",
  subjectId: "digital-electronics",
  chapterId: "digital-electronics-foundations",
  topicId: "digital-electronics-foundations-positive-and-negative-logic",
  title: "Positive and Negative Logic Quiz",
  description:
    "Assess your understanding of logic conventions, physical and logical levels, active-HIGH and active-LOW signals, bubble notation, control-pin interpretation, and gate duality.",
  passPercentage: 75,
  timeLimitSeconds: 1200,
  shuffleQuestions: true,
  shuffleOptions: true,
  visibility: "published",
  questions: [
    {
      id: "positive-negative-logic-q1",
      prompt:
        "Under positive logic, which assignment is correct?",
      choices: [
        "HIGH represents 0 and LOW represents 1.",
        "HIGH represents 1 and LOW represents 0.",
        "Both HIGH and LOW represent 1.",
        "The assignment depends only on the gate type.",
      ],
      correctIndex: 1,
      explanation:
        "Positive logic assigns the higher physical level to logic 1 and the lower physical level to logic 0.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["positive-logic", "definition"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "positive-negative-logic-q2",
      prompt:
        "Under negative logic, which assignment is correct?",
      choices: [
        "HIGH represents 1 and LOW represents 0.",
        "HIGH represents 0 and LOW represents 1.",
        "HIGH and LOW both represent 0.",
        "Only negative voltages may represent 1.",
      ],
      correctIndex: 1,
      explanation:
        "Negative logic reverses the usual positive-logic assignment: HIGH represents 0 and LOW represents 1.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["negative-logic", "definition"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "positive-negative-logic-q3",
      prompt:
        "Which statement best distinguishes HIGH from logic 1?",
      choices: [
        "HIGH is a physical signal level, while logic 1 is an assigned logical meaning.",
        "HIGH and logic 1 are universally identical.",
        "HIGH is a Boolean operator, while logic 1 is a voltage.",
        "HIGH is used only in analog circuits.",
      ],
      correctIndex: 0,
      explanation:
        "HIGH describes a physical level. Logic 1 is the abstract value assigned to that level according to the chosen convention.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["physical-level", "logical-value"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "positive-negative-logic-q4",
      prompt:
        "A system uses 0 V as LOW and 5 V as HIGH. What does 5 V represent under negative logic?",
      choices: ["Logic 0", "Logic 1", "An invalid level", "A negative voltage"],
      correctIndex: 0,
      explanation:
        "5 V is the higher physical level. Under negative logic, the higher level represents logic 0.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["negative-logic", "voltage-mapping"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "positive-negative-logic-q5",
      prompt:
        "A system uses 0 V as LOW and 3.3 V as HIGH. What does 0 V represent under negative logic?",
      choices: ["Logic 0", "Logic 1", "Always undefined", "A tri-state output"],
      correctIndex: 1,
      explanation:
        "0 V is the lower physical level. Under negative logic, the lower level represents logic 1.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["negative-logic", "voltage-mapping"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "positive-negative-logic-q6",
      prompt:
        "Which statement about negative logic is correct?",
      choices: [
        "It requires a negative supply voltage.",
        "It reverses the assignment of logical values to the two physical levels.",
        "It permits only logic 0.",
        "It is another name for an inverting amplifier.",
      ],
      correctIndex: 1,
      explanation:
        "Negative logic is a mapping convention. It does not require negative voltage and is not itself a circuit component.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["negative-logic", "misconceptions"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "positive-negative-logic-q7",
      prompt:
        "What does it mean when a control signal is asserted?",
      choices: [
        "Its voltage must be HIGH.",
        "Its voltage must be LOW.",
        "It is in the state that requests or activates its intended function.",
        "It is disconnected from the circuit.",
      ],
      correctIndex: 2,
      explanation:
        "Assertion describes functional activity, not a fixed voltage. An asserted signal may be HIGH or LOW depending on its polarity.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["assertion", "control-signals"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "positive-negative-logic-q8",
      prompt:
        "An active-HIGH ENABLE signal is asserted when it is:",
      choices: ["HIGH", "LOW", "Floating", "At a negative voltage"],
      correctIndex: 0,
      explanation:
        "An active-HIGH signal performs its named function when the physical level is HIGH.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["active-high", "enable"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "positive-negative-logic-q9",
      prompt:
        "An active-LOW RESET signal is asserted when it is:",
      choices: ["HIGH", "LOW", "Alternating", "High impedance only"],
      correctIndex: 1,
      explanation:
        "An active-LOW signal performs its named function when the physical level is LOW.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["active-low", "reset"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "positive-negative-logic-q10",
      prompt:
        "A microcontroller pin is named RESET_N. What is the most likely meaning of RESET_N = 0?",
      choices: [
        "Reset is asserted.",
        "Reset is deasserted.",
        "The supply voltage is negative.",
        "The pin is unused.",
      ],
      correctIndex: 0,
      explanation:
        "The suffix _N indicates active-LOW. Therefore, a physical LOW asserts reset.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["active-low", "notation", "reset"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "positive-negative-logic-q11",
      prompt:
        "Which notation most commonly indicates an active-LOW signal?",
      choices: [
        "ENABLE+",
        "RESET_N",
        "CLOCK_HZ",
        "DATA_OUT",
      ],
      correctIndex: 1,
      explanation:
        "The suffix _N is a widely used convention indicating that the named function is active at LOW.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["notation", "active-low"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "positive-negative-logic-q12",
      prompt:
        "What does a bubble on a logic-symbol terminal normally indicate?",
      choices: [
        "Amplification",
        "Complementation or active-LOW behavior",
        "A disconnected terminal",
        "A clock frequency multiplier",
      ],
      correctIndex: 1,
      explanation:
        "A bubble denotes inversion at that terminal and often marks an active-LOW input or output.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["bubble", "logic-symbols"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "positive-negative-logic-q13",
      prompt:
        "Which statement correctly distinguishes active-LOW signaling from negative logic?",
      choices: [
        "They are always exactly the same.",
        "Active-LOW describes the assertion level of a signal; negative logic describes the mapping between physical levels and logical values.",
        "Negative logic applies only to reset pins.",
        "Active-LOW requires negative voltage, while negative logic does not.",
      ],
      correctIndex: 1,
      explanation:
        "Active-LOW is a property of the functional polarity of a signal. Negative logic is a complete interpretation convention.",
      questionType: "mcq",
      difficulty: "intermediate",
      marks: 1,
      tags: ["active-low", "negative-logic", "comparison"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "positive-negative-logic-q14",
      prompt:
        "The physical sequence HIGH, LOW, HIGH represents 1, 0, 1 under positive logic. What does the same unchanged sequence represent under negative logic?",
      choices: ["1, 0, 1", "0, 1, 0", "1, 1, 1", "0, 0, 0"],
      correctIndex: 1,
      explanation:
        "Changing the convention complements the logical interpretation of each unchanged physical level.",
      questionType: "mcq",
      difficulty: "intermediate",
      marks: 1,
      tags: ["translation", "bit-pattern"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "positive-negative-logic-q15",
      prompt:
        "A device is selected only when CS_N = 0. Which description is correct?",
      choices: [
        "CS_N is active-HIGH.",
        "CS_N is active-LOW.",
        "CS_N must use negative supply voltage.",
        "CS_N is an analog input.",
      ],
      correctIndex: 1,
      explanation:
        "The function is asserted at LOW, so the chip-select signal is active-LOW.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["chip-select", "active-low"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "positive-negative-logic-q16",
      prompt:
        "A memory is enabled only when ENABLE = 1 and CS_N = 0. Which input combination enables it?",
      choices: [
        "ENABLE = 0, CS_N = 0",
        "ENABLE = 0, CS_N = 1",
        "ENABLE = 1, CS_N = 0",
        "ENABLE = 1, CS_N = 1",
      ],
      correctIndex: 2,
      explanation:
        "ENABLE is asserted HIGH, while CS_N is asserted LOW. Both required controls are active only for 1 and 0 respectively.",
      questionType: "mcq",
      difficulty: "intermediate",
      marks: 1,
      tags: ["mixed-polarity", "control-signals"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "positive-negative-logic-q17",
      prompt:
        "When all inputs and outputs are consistently reinterpreted from positive logic to negative logic, an AND description becomes:",
      choices: ["OR", "NOT", "XOR", "Buffer"],
      correctIndex: 0,
      explanation:
        "Under complete convention reversal, AND and OR are dual descriptions. This follows from De Morgan's laws.",
      questionType: "mcq",
      difficulty: "intermediate",
      marks: 1,
      tags: ["gate-duality", "and-or"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "positive-negative-logic-q18",
      prompt:
        "When all inputs and outputs are consistently reinterpreted from positive logic to negative logic, a NAND description becomes:",
      choices: ["AND", "OR", "NOR", "XOR"],
      correctIndex: 2,
      explanation:
        "NAND and NOR exchange roles under a complete positive-to-negative logic reinterpretation.",
      questionType: "mcq",
      difficulty: "intermediate",
      marks: 1,
      tags: ["gate-duality", "nand-nor"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "positive-negative-logic-q19",
      prompt:
        "Which reasoning method is safest in an exam question involving HIGH, LOW, 1, and 0?",
      choices: [
        "Assume HIGH always means 1.",
        "Ignore the stated convention.",
        "Write the physical-to-logical mapping first, then translate each level.",
        "Treat every active-LOW signal as an analog signal.",
      ],
      correctIndex: 2,
      explanation:
        "Writing the mapping explicitly prevents confusion between physical levels and logical values.",
      questionType: "mcq",
      difficulty: "intermediate",
      marks: 1,
      tags: ["exam-strategy", "logic-convention"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "positive-negative-logic-q20",
      prompt:
        "Consider the statements: I. Negative logic requires negative voltage. II. An active-LOW signal is asserted at LOW. III. A bubble usually denotes complementation. Which combination is correct?",
      choices: [
        "I only",
        "II only",
        "II and III only",
        "I, II, and III",
      ],
      correctIndex: 2,
      explanation:
        "Statement I is false because negative logic is a mapping convention. Statements II and III are correct.",
      questionType: "mcq",
      difficulty: "advanced",
      marks: 1,
      tags: ["statement-based", "mastery"],
      verified: true,
      isPreviousYear: false,
    },
  ],
};
