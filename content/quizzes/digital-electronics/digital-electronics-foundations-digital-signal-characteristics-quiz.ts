import type { Quiz } from "../../types";

export const digitalElectronicsFoundationsDigitalSignalCharacteristicsQuiz: Quiz = {
  id: "digital-electronics-foundations-digital-signal-characteristics-quiz",
  subjectId: "digital-electronics",
  chapterId: "digital-electronics-foundations",
  topicId: "digital-electronics-foundations-digital-signal-characteristics",
  title: "Digital Signal Characteristics Quiz",
  description:
    "Test your understanding of logic levels, waveform timing, frequency, period, pulse width, duty cycle, rise time, fall time, propagation delay, and signal integrity.",
  passPercentage: 70,
  timeLimitSeconds: 720,
  shuffleQuestions: true,
  shuffleOptions: true,
  visibility: "published",
  questions: [
    {
      id: "digital-signal-q1",
      prompt:
        "What do logic 0 and logic 1 represent in a digital system?",
      choices: [
        "Two universal exact voltages used by every circuit",
        "Two abstract logical states implemented by physical signal ranges",
        "Two analog frequencies only",
        "The minimum and maximum possible current in every device",
      ],
      correctIndex: 1,
      explanation:
        "Logic 0 and logic 1 are abstract information states. Their physical voltage ranges depend on the logic family and supply conditions.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["logic-states", "logic-levels"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "digital-signal-q2",
      prompt:
        "A periodic waveform has a period of 20 microseconds. What is its frequency?",
      choices: [
        "5 kHz",
        "20 kHz",
        "50 kHz",
        "200 kHz",
      ],
      correctIndex: 2,
      explanation:
        "Using $f = 1/T$, $f = 1/(20 \\times 10^{-6}) = 50,000$ Hz = 50 kHz.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["frequency", "period"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "digital-signal-q3",
      prompt:
        "A waveform has a frequency of 2 MHz. What is its period?",
      choices: [
        "0.5 microseconds",
        "2 microseconds",
        "5 microseconds",
        "500 microseconds",
      ],
      correctIndex: 0,
      explanation:
        "Using $T = 1/f$, $T = 1/(2 \\times 10^6)$ seconds = 0.5 microseconds.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["frequency", "period"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "digital-signal-q4",
      prompt:
        "A positive pulse is HIGH for 3 ms during a total period of 8 ms. What is its duty cycle?",
      choices: [
        "25%",
        "37.5%",
        "62.5%",
        "80%",
      ],
      correctIndex: 1,
      explanation:
        "Duty cycle = $(3/8) \\times 100\\% = 37.5\\%$.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["duty-cycle", "pulse-width"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "digital-signal-q5",
      prompt:
        "Which parameter measures the duration of a LOW-to-HIGH transition?",
      choices: [
        "Fall time",
        "Rise time",
        "Duty cycle",
        "Clock period",
      ],
      correctIndex: 1,
      explanation:
        "Rise time describes how long a practical signal takes to transition from a specified lower level to a specified upper level.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["rise-time", "transitions"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "digital-signal-q6",
      prompt:
        "Which parameter measures the delay between an input transition and the corresponding output transition of a circuit?",
      choices: [
        "Pulse width",
        "Propagation delay",
        "Noise margin",
        "Amplitude",
      ],
      correctIndex: 1,
      explanation:
        "Propagation delay is the time interval between a change at a circuit input and the corresponding output response.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["propagation-delay", "timing"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "digital-signal-q7",
      prompt:
        "For a negative pulse, what is the direction of the leading edge?",
      choices: [
        "LOW to HIGH",
        "HIGH to LOW",
        "No voltage transition occurs",
        "It depends only on the duty cycle",
      ],
      correctIndex: 1,
      explanation:
        "A negative pulse begins by moving from HIGH to LOW, so its leading edge is a falling edge.",
      questionType: "mcq",
      difficulty: "intermediate",
      marks: 1,
      tags: ["negative-pulse", "edges"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "digital-signal-q8",
      prompt:
        "Why is an intermediate voltage region often considered undefined in a digital input specification?",
      choices: [
        "The voltage is guaranteed to represent both 0 and 1 simultaneously.",
        "The receiving circuit is not guaranteed to interpret it consistently as LOW or HIGH.",
        "All current flow stops permanently in that region.",
        "The input becomes an analog-to-digital converter.",
      ],
      correctIndex: 1,
      explanation:
        "Between the guaranteed LOW and HIGH input ranges, circuit behavior may be unpredictable or device-dependent.",
      questionType: "mcq",
      difficulty: "intermediate",
      marks: 1,
      tags: ["undefined-region", "logic-thresholds"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "digital-signal-q9",
      prompt:
        "Which statement about an ideal digital waveform is correct?",
      choices: [
        "It has finite rise and fall times.",
        "It changes instantaneously between valid levels.",
        "It always contains overshoot and undershoot.",
        "It has propagation delay by definition.",
      ],
      correctIndex: 1,
      explanation:
        "The ideal model assumes instantaneous transitions and perfectly stable logic levels. Real waveforms have nonzero transition times and other imperfections.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["ideal-waveform", "practical-waveform"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "digital-signal-q10",
      prompt:
        "A positive pulse is HIGH for 4 ms and LOW for 6 ms in every cycle. What are its period and duty cycle?",
      choices: [
        "Period 4 ms, duty cycle 40%",
        "Period 6 ms, duty cycle 60%",
        "Period 10 ms, duty cycle 40%",
        "Period 10 ms, duty cycle 60%",
      ],
      correctIndex: 2,
      explanation:
        "The period is the complete cycle: 4 ms + 6 ms = 10 ms. Duty cycle = $(4/10) \\times 100\\% = 40\\%$.",
      questionType: "mcq",
      difficulty: "intermediate",
      marks: 1,
      tags: ["period", "duty-cycle"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "digital-signal-q11",
      prompt:
        "Which statement best describes signal integrity?",
      choices: [
        "The ability of a waveform to preserve valid voltage levels and timing through a circuit",
        "The number of programming instructions executed per cycle",
        "The conversion of decimal numbers into binary",
        "The replacement of a clock by a constant voltage",
      ],
      correctIndex: 0,
      explanation:
        "Signal integrity concerns whether a waveform maintains usable amplitude, timing, and edge quality while propagating through interconnections and circuits.",
      questionType: "mcq",
      difficulty: "intermediate",
      marks: 1,
      tags: ["signal-integrity", "noise"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "digital-signal-q12",
      prompt:
        "Which statement about a clock signal is correct?",
      choices: [
        "It is normally a periodic digital signal used to coordinate synchronous operations.",
        "It is always an analog audio signal.",
        "It cannot have a duty cycle.",
        "It changes state only when data becomes invalid.",
      ],
      correctIndex: 0,
      explanation:
        "A clock is a periodic timing reference. Synchronous circuits commonly respond to a selected rising or falling edge.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["clock", "synchronous-circuits"],
      verified: true,
      isPreviousYear: false,
    },
  ],
};
