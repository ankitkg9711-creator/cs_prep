import type { Quiz } from "../../types";

export const digitalElectronicsFoundationsLogicLevelsQuiz: Quiz = {
  id: "digital-electronics-foundations-logic-levels-quiz",
  subjectId: "digital-electronics",
  chapterId: "digital-electronics-foundations",
  topicId: "digital-electronics-foundations-logic-levels",
  title: "Logic Levels Quiz",
  description:
    "Test your understanding of voltage ranges, VIL, VIH, VOL, VOH, undefined regions, TTL and CMOS thresholds, floating inputs, and logic-level interfacing.",
  passPercentage: 75,
  timeLimitSeconds: 1200,
  shuffleQuestions: true,
  shuffleOptions: true,
  visibility: "draft",
  questions: [
    {
      id: "logic-levels-q1",
      prompt:
        "Why are logic 0 and logic 1 normally represented by voltage ranges rather than exact voltages?",
      choices: [
        "Because exact voltages cannot exist in any circuit",
        "Because ranges provide tolerance for noise, loading, supply variation, and device variation",
        "Because binary systems use infinitely many states",
        "Because a logic input ignores voltage completely",
      ],
      correctIndex: 1,
      explanation:
        "Voltage ranges let a digital receiver tolerate realistic electrical variation while preserving the intended binary state.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["logic-levels", "fundamentals"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "logic-levels-q2",
      prompt:
        "What does VIL(max) specify?",
      choices: [
        "The maximum input voltage guaranteed as LOW",
        "The minimum input voltage guaranteed as HIGH",
        "The maximum output voltage guaranteed as HIGH",
        "The minimum output voltage guaranteed as LOW",
      ],
      correctIndex: 0,
      explanation:
        "VIL(max) is the highest input voltage that the receiver must still recognise as LOW.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["vil", "input-threshold"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "logic-levels-q3",
      prompt:
        "What does VIH(min) specify?",
      choices: [
        "The maximum input voltage accepted as LOW",
        "The minimum input voltage guaranteed as HIGH",
        "The minimum output voltage guaranteed as LOW",
        "The maximum supply voltage",
      ],
      correctIndex: 1,
      explanation:
        "VIH(min) is the lowest input voltage guaranteed to be interpreted as HIGH.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["vih", "input-threshold"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "logic-levels-q4",
      prompt:
        "What does VOL(max) specify?",
      choices: [
        "The highest guaranteed LOW output voltage",
        "The lowest guaranteed HIGH output voltage",
        "The highest acceptable HIGH input voltage",
        "The undefined-region midpoint",
      ],
      correctIndex: 0,
      explanation:
        "VOL(max) is the maximum voltage the output may produce while still guaranteeing a LOW state.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["vol", "output-level"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "logic-levels-q5",
      prompt:
        "What does VOH(min) specify?",
      choices: [
        "The minimum guaranteed HIGH output voltage",
        "The maximum guaranteed LOW input voltage",
        "The maximum possible supply voltage",
        "The minimum guaranteed LOW output voltage",
      ],
      correctIndex: 0,
      explanation:
        "VOH(min) is the weakest HIGH voltage that the driver guarantees under the stated conditions.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["voh", "output-level"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "logic-levels-q6",
      prompt:
        "A receiver has VIL(max) = 0.8 V and VIH(min) = 2.0 V. How is 0.7 V classified?",
      choices: [
        "Guaranteed LOW",
        "Undefined",
        "Guaranteed HIGH",
        "High impedance",
      ],
      correctIndex: 0,
      explanation:
        "0.7 V is at or below VIL(max), so the receiver must recognise it as LOW.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["classification", "vil"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "logic-levels-q7",
      prompt:
        "A receiver has VIL(max) = 0.8 V and VIH(min) = 2.0 V. How is 1.5 V classified?",
      choices: [
        "Guaranteed LOW",
        "Undefined",
        "Guaranteed HIGH",
        "Always logic 0",
      ],
      correctIndex: 1,
      explanation:
        "1.5 V lies between the guaranteed LOW and HIGH limits, so its interpretation is not guaranteed.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["undefined-region", "classification"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "logic-levels-q8",
      prompt:
        "A receiver has VIL(max) = 0.8 V and VIH(min) = 2.0 V. How is 2.3 V classified?",
      choices: [
        "Guaranteed LOW",
        "Undefined",
        "Guaranteed HIGH",
        "Invalid because it is below 5 V",
      ],
      correctIndex: 2,
      explanation:
        "2.3 V is at or above VIH(min), so it is guaranteed HIGH.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["classification", "vih"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "logic-levels-q9",
      prompt:
        "Which condition is necessary for reliable HIGH-level interfacing?",
      choices: [
        "$V_{OH(min,driver)} \\ge V_{IH(min,receiver)}$",
        "$V_{OH(min,driver)} < V_{IL(max,receiver)}$",
        "$V_{OL(max,driver)} \\ge V_{IH(min,receiver)}$",
        "$V_{IL(max,receiver)} > V_{DD}$",
      ],
      correctIndex: 0,
      explanation:
        "The driver's minimum guaranteed HIGH must meet or exceed the receiver's minimum accepted HIGH.",
      questionType: "mcq",
      difficulty: "intermediate",
      marks: 1,
      tags: ["interfacing", "high-level"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "logic-levels-q10",
      prompt:
        "Which condition is necessary for reliable LOW-level interfacing?",
      choices: [
        "$V_{OL(max,driver)} \\le V_{IL(max,receiver)}$",
        "$V_{OL(max,driver)} \\ge V_{IH(min,receiver)}$",
        "$V_{OH(min,driver)} \\le V_{IL(max,receiver)}$",
        "$V_{IH(min,receiver)} = 0$",
      ],
      correctIndex: 0,
      explanation:
        "The driver's worst guaranteed LOW must remain at or below the receiver's maximum accepted LOW.",
      questionType: "mcq",
      difficulty: "intermediate",
      marks: 1,
      tags: ["interfacing", "low-level"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "logic-levels-q11",
      prompt:
        "A driver has VOH(min) = 2.4 V. A receiver has VIH(min) = 2.0 V. Is the HIGH level compatible?",
      choices: [
        "Yes, because 2.4 V is at least 2.0 V",
        "No, because every HIGH must equal 5 V",
        "No, because VOH must be less than VIH",
        "Compatibility cannot be checked using these parameters",
      ],
      correctIndex: 0,
      explanation:
        "The required condition VOH(min) >= VIH(min) is satisfied.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["compatibility", "voh", "vih"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "logic-levels-q12",
      prompt:
        "A driver has VOH(min) = 2.4 V. A receiver requires VIH(min) = 3.0 V. What is the correct conclusion?",
      choices: [
        "HIGH recognition is guaranteed",
        "HIGH recognition is not guaranteed",
        "LOW recognition is automatically impossible",
        "The receiver will certainly be damaged",
      ],
      correctIndex: 1,
      explanation:
        "The driver may output only 2.4 V while the receiver requires at least 3.0 V for a guaranteed HIGH.",
      questionType: "mcq",
      difficulty: "intermediate",
      marks: 1,
      tags: ["incompatibility", "interfacing"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "logic-levels-q13",
      prompt:
        "Which set gives common textbook reference values for classic 5 V TTL inputs?",
      choices: [
        "VIL(max) = 0.8 V and VIH(min) = 2.0 V",
        "VIL(max) = 2.0 V and VIH(min) = 0.8 V",
        "VIL(max) = 2.5 V and VIH(min) = 2.5 V",
        "VIL(max) = 0 V and VIH(min) = 5 V only",
      ],
      correctIndex: 0,
      explanation:
        "Classic TTL is commonly taught with 0.8 V as the maximum LOW input and 2.0 V as the minimum HIGH input.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["ttl", "thresholds"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "logic-levels-q14",
      prompt:
        "For a 5 V CMOS device using the common approximations VIL(max) = 0.3VDD and VIH(min) = 0.7VDD, what is VIH(min)?",
      choices: [
        "0.5 V",
        "1.5 V",
        "3.5 V",
        "5.7 V",
      ],
      correctIndex: 2,
      explanation:
        "0.7 × 5 V = 3.5 V.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["cmos", "calculation"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "logic-levels-q15",
      prompt:
        "For a 3.3 V CMOS device using VIL(max) = 0.3VDD, what is the approximate VIL(max)?",
      choices: [
        "0.33 V",
        "0.99 V",
        "2.31 V",
        "3.3 V",
      ],
      correctIndex: 1,
      explanation:
        "0.3 × 3.3 V = 0.99 V.",
      questionType: "mcq",
      difficulty: "intermediate",
      marks: 1,
      tags: ["cmos", "calculation"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "logic-levels-q16",
      prompt:
        "Which statement about the undefined input region is correct?",
      choices: [
        "It is a guaranteed third logic state",
        "The device manufacturer guarantees it as LOW",
        "The device manufacturer guarantees it as HIGH",
        "No stable binary interpretation is guaranteed there",
      ],
      correctIndex: 3,
      explanation:
        "The undefined region is not a third state. It is a voltage interval where the input interpretation is not guaranteed.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["undefined-region", "misconceptions"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "logic-levels-q17",
      prompt:
        "What is a floating digital input?",
      choices: [
        "An input permanently connected to ground",
        "An input not driven to a defined HIGH or LOW level",
        "An output in the guaranteed HIGH range",
        "A logic input operating under water",
      ],
      correctIndex: 1,
      explanation:
        "A floating input lacks a defined drive level and can respond unpredictably to leakage or interference.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["floating-input", "hardware"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "logic-levels-q18",
      prompt:
        "What is a common purpose of a pull-up resistor on a digital input?",
      choices: [
        "To establish a default HIGH level when no active driver pulls the line LOW",
        "To force the supply voltage to zero",
        "To convert every HIGH into an analog waveform",
        "To remove the need for all input thresholds",
      ],
      correctIndex: 0,
      explanation:
        "A pull-up resistor biases the line toward HIGH while allowing another device to pull it LOW when required.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["pull-up", "floating-input"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "logic-levels-q19",
      prompt:
        "A 5 V output is connected to a 3.3 V input. Which statement is safest?",
      choices: [
        "It is always safe because both are digital",
        "It is safe whenever the input reads logic HIGH",
        "Both logic compatibility and the input's maximum voltage tolerance must be checked",
        "A resistor can never be required",
      ],
      correctIndex: 2,
      explanation:
        "A receiver may recognise the signal logically but still be damaged if its absolute maximum input voltage is exceeded.",
      questionType: "mcq",
      difficulty: "intermediate",
      marks: 1,
      tags: ["voltage-tolerance", "interfacing"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "logic-levels-q20",
      prompt:
        "Consider the statements: I. VIH and VIL are input specifications. II. VOH and VOL are output specifications. III. Any voltage above VIL(max) is guaranteed HIGH. Which option is correct?",
      choices: [
        "I only",
        "I and II only",
        "II and III only",
        "I, II, and III",
      ],
      correctIndex: 1,
      explanation:
        "Statements I and II are correct. Statement III is false because voltages between VIL(max) and VIH(min) are undefined.",
      questionType: "mcq",
      difficulty: "advanced",
      marks: 1,
      tags: ["statement-based", "mastery"],
      verified: true,
      isPreviousYear: false,
    },
  ],
};
