import type { Quiz } from "../../types";

export const digitalElectronicsFoundationsAnalogAndDigitalSystemsQuiz: Quiz = {
  id: "digital-electronics-foundations-analog-and-digital-systems-quiz",
  subjectId: "digital-electronics",
  chapterId: "digital-electronics-foundations",
  topicId: "digital-electronics-foundations-analog-and-digital-systems",
  title: "Analog and Digital Systems Quiz",
  description:
    "Test your understanding of continuous and discrete representation, analog and digital system characteristics, mixed-signal systems, and ADC/DAC interfaces.",
  passPercentage: 70,
  timeLimitSeconds: 600,
  shuffleQuestions: true,
  shuffleOptions: true,
  visibility: "published",
  questions: [
    {
      id: "analog-digital-q1",
      prompt:
        "Which statement correctly describes an analog system?",
      choices: [
        "It represents information using only the symbols 0 and 1.",
        "It represents information using continuously varying quantities.",
        "It always stores information in hexadecimal form.",
        "It cannot process physical quantities.",
      ],
      correctIndex: 1,
      explanation:
        "An analog system represents information using quantities that can vary continuously over an operating range.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["analog-systems", "continuous-signals"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "analog-digital-q2",
      prompt:
        "What is the defining property of a digital system?",
      choices: [
        "It always operates at 5 V.",
        "It represents information using a finite set of discrete states.",
        "It is completely immune to electrical noise.",
        "It never interacts with analog quantities.",
      ],
      correctIndex: 1,
      explanation:
        "Digital systems use a finite set of permitted states. Binary digital systems use two states, represented as 0 and 1.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["digital-systems", "discrete-states"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "analog-digital-q3",
      prompt:
        "Which of the following is the best example of an analog representation?",
      choices: [
        "The binary contents of a processor register",
        "The continuously varying pointer position of an analog speedometer",
        "The count stored in a digital counter",
        "A sequence of ASCII character codes",
      ],
      correctIndex: 1,
      explanation:
        "The pointer may occupy any position across its scale, so it represents speed continuously.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["classification", "analog-examples"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "analog-digital-q4",
      prompt:
        "Which statement about noise in digital systems is correct?",
      choices: [
        "Digital signals are never affected by noise.",
        "Any amount of noise always changes the stored bit.",
        "Moderate noise may be tolerated if the signal remains inside a valid logic range.",
        "Noise affects analog systems only.",
      ],
      correctIndex: 2,
      explanation:
        "A digital receiver interprets voltage ranges. Noise does not cause a logical error unless it pushes the signal across a decision threshold or otherwise violates timing requirements.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["noise", "logic-levels"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "analog-digital-q5",
      prompt:
        "Which component converts a continuously varying input into a digital code?",
      choices: [
        "Digital-to-analog converter",
        "Analog-to-digital converter",
        "Oscillator",
        "Logic inverter",
      ],
      correctIndex: 1,
      explanation:
        "An analog-to-digital converter, or ADC, samples and quantizes an analog input and produces a digital representation.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["adc", "mixed-signal"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "analog-digital-q6",
      prompt:
        "Which component converts digital data into a corresponding analog output?",
      choices: [
        "ADC",
        "DAC",
        "Flip-flop",
        "Encoder",
      ],
      correctIndex: 1,
      explanation:
        "A digital-to-analog converter, or DAC, produces an analog quantity from a digital input code.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["dac", "mixed-signal"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "analog-digital-q7",
      prompt:
        "A digital thermometer contains a temperature sensor, an ADC, a processor, and a numerical display. How should the complete system be classified?",
      choices: [
        "Purely analog",
        "Purely mechanical",
        "Mixed-signal",
        "Purely digital because the display shows digits",
      ],
      correctIndex: 2,
      explanation:
        "The sensor and its electrical output are analog, while the conversion, processing, and display stages are digital.",
      questionType: "mcq",
      difficulty: "intermediate",
      marks: 1,
      tags: ["mixed-signal", "classification"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "analog-digital-q8",
      prompt:
        "Which is generally an advantage of digital representation?",
      choices: [
        "It represents every possible physical value without quantization.",
        "It can often be copied and regenerated without cumulative degradation.",
        "It eliminates the need for all analog interfaces.",
        "It requires no timing control.",
      ],
      correctIndex: 1,
      explanation:
        "Digital data can be restored to valid logic states during transmission and copying, reducing cumulative degradation compared with direct analog duplication.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["digital-advantages", "storage"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "analog-digital-q9",
      prompt:
        "Which statement correctly distinguishes sampling from digitization?",
      choices: [
        "Sampling alone always produces a binary code.",
        "Sampling makes time discrete; quantization and encoding are also needed for a digital representation.",
        "Quantization makes time continuous.",
        "Encoding converts digital data directly into a physical temperature.",
      ],
      correctIndex: 1,
      explanation:
        "Sampling selects values at discrete times. Quantization maps amplitudes to discrete levels, and encoding represents those levels using digital symbols.",
      questionType: "mcq",
      difficulty: "intermediate",
      marks: 1,
      tags: ["sampling", "quantization", "encoding"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "analog-digital-q10",
      prompt:
        "Which criterion is most useful when classifying a representation as analog or digital?",
      choices: [
        "Whether the device uses electricity",
        "Whether the information may take continuously varying values or only discrete permitted states",
        "Whether the output is displayed on a screen",
        "Whether the circuit contains a battery",
      ],
      correctIndex: 1,
      explanation:
        "The nature of the represented information—continuous or discrete—is the fundamental classification criterion.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["classification", "foundations"],
      verified: true,
      isPreviousYear: false,
    },
  ],
};
