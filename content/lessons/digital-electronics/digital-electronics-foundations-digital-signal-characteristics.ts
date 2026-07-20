import type { Lesson } from "../../types";

export const digitalElectronicsFoundationsDigitalSignalCharacteristicsLesson: Lesson = {
  id: "digital-electronics-foundations-digital-signal-characteristics",
  subjectId: "digital-electronics",
  chapterId: "digital-electronics-foundations",
  topicId: "digital-electronics-foundations-digital-signal-characteristics",
  title: "Digital Signal Characteristics",
  summary:
    "Learn the electrical and timing characteristics of digital signals, including logic states, voltage levels, pulses, transitions, duty cycle, rise time, fall time, and the effect of noise.",
  difficulty: "beginner",
  estimatedMinutes: 30,
  order: 3,
  tags: [
    "digital-electronics",
    "foundations",
    "digital-signals",
    "logic-levels",
    "timing",
    "waveforms",
    "dsssb",
  ],
  visibility: "published",
  learningObjectives: [
    "Explain how binary logic states are represented by electrical signal levels.",
    "Identify the important amplitude and timing properties of a digital waveform.",
    "Calculate time period, frequency, pulse width, and duty cycle in basic problems.",
    "Distinguish ideal digital waveforms from practical waveforms affected by finite transition time and noise.",
  ],
  blocks: [
    {
      type: "paragraph",
      text:
        "A digital signal carries information using a finite number of permitted states. In a binary system, the two logical states are 0 and 1. These states are represented physically by measurable quantities such as voltage, current, light intensity, or magnetic orientation.",
    },
    {
      type: "definition",
      term: "Digital signal",
      definition:
        "A signal whose information is represented by discrete states rather than by every possible value in a continuous range.",
    },
    {
      type: "callout",
      variant: "info",
      title: "Logical state versus physical level",
      text:
        "Logic 0 and logic 1 are abstract information states. LOW and HIGH are their physical electrical representations. A HIGH level does not universally correspond to one fixed voltage; the accepted range depends on the logic family and supply voltage.",
    },
    {
      type: "heading",
      level: 2,
      text: "Logic States and Voltage Levels",
    },
    {
      type: "paragraph",
      text:
        "A receiving digital circuit classifies its input voltage into logic regions. One range is interpreted as logic LOW, another as logic HIGH, and an intermediate region may be undefined. Correct operation requires the applied input to remain within a valid region.",
    },
    {
      type: "table",
      headers: ["Concept", "Meaning"],
      rows: [
        [
          "Logic 0",
          "The binary state representing LOW, false, inactive, or reset depending on circuit convention.",
        ],
        [
          "Logic 1",
          "The binary state representing HIGH, true, active, or set depending on circuit convention.",
        ],
        [
          "LOW voltage range",
          "The range of input voltages guaranteed to be interpreted as logic 0.",
        ],
        [
          "HIGH voltage range",
          "The range of input voltages guaranteed to be interpreted as logic 1.",
        ],
        [
          "Undefined region",
          "A voltage range in which the receiving circuit is not guaranteed to interpret the input consistently.",
        ],
      ],
      caption: "Logical and electrical terminology used with digital signals.",
    },
    {
      type: "callout",
      variant: "warning",
      title: "Avoid the undefined region",
      text:
        "A signal that remains between the guaranteed LOW and HIGH input limits can produce unpredictable behavior, excessive current, oscillation, or different interpretations in different devices.",
    },
    {
      type: "heading",
      level: 2,
      text: "Ideal and Practical Digital Waveforms",
    },
    {
      type: "paragraph",
      text:
        "An ideal binary waveform changes instantaneously between LOW and HIGH and remains perfectly constant at each level. A practical waveform cannot change instantaneously because real circuits have capacitance, resistance, finite device switching speed, and transmission effects.",
    },
    {
      type: "comparison",
      title: "Ideal versus practical digital signal",
      columns: ["Property", "Ideal waveform", "Practical waveform"],
      rows: [
        [
          "Transition time",
          "Zero",
          "Finite rise time and fall time",
        ],
        [
          "Logic levels",
          "Perfectly constant",
          "May contain ripple, droop, overshoot, or undershoot",
        ],
        [
          "Noise",
          "Absent",
          "Always present to some degree",
        ],
        [
          "Edges",
          "Perfectly vertical",
          "Rounded or sloped",
        ],
        [
          "Timing",
          "Exact",
          "Affected by propagation delay, jitter, and skew",
        ],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Important Waveform Parameters",
    },
    {
      type: "definition",
      term: "Amplitude",
      definition:
        "The magnitude of the signal level. For a voltage waveform, amplitude is described using the LOW level, HIGH level, peak value, or peak-to-peak value as appropriate.",
    },
    {
      type: "definition",
      term: "Time period",
      definition:
        "The time required for one complete repetition of a periodic waveform. It is represented by T and measured in seconds.",
    },
    {
      type: "definition",
      term: "Frequency",
      definition:
        "The number of complete cycles produced per second. It is represented by f and measured in hertz.",
    },
    {
      type: "formula",
      name: "Frequency-period relationship",
      latex: "f = \\frac{1}{T}",
      description:
        "Frequency is the reciprocal of time period. If period is measured in seconds, frequency is obtained in hertz.",
    },
    {
      type: "definition",
      term: "Pulse width",
      definition:
        "The duration for which a pulse remains in its active state. For a positive pulse, this is commonly the time spent at HIGH.",
    },
    {
      type: "definition",
      term: "Duty cycle",
      definition:
        "The percentage of one complete period for which a periodic pulse waveform remains in its active state.",
    },
    {
      type: "formula",
      name: "Duty cycle",
      latex: "\\text{Duty cycle} = \\frac{t_{\\text{ON}}}{T} \\times 100\\%",
      description:
        "For a positive pulse train, the active duration is normally the HIGH time.",
    },
    {
      type: "definition",
      term: "Rise time",
      definition:
        "The time taken by a signal to transition from a specified lower percentage to a specified upper percentage of its final HIGH value, commonly measured from 10% to 90%.",
    },
    {
      type: "definition",
      term: "Fall time",
      definition:
        "The time taken by a signal to transition from a specified upper percentage to a specified lower percentage of its initial HIGH value, commonly measured from 90% to 10%.",
    },
    {
      type: "definition",
      term: "Propagation delay",
      definition:
        "The time interval between a change at a circuit input and the corresponding change at its output.",
    },
    {
      type: "table",
      headers: ["Parameter", "Symbol or unit", "What it describes"],
      rows: [
        [
          "Time period",
          "T, seconds",
          "Duration of one complete cycle",
        ],
        [
          "Frequency",
          "f, hertz",
          "Cycles per second",
        ],
        [
          "Pulse width",
          "Seconds",
          "Duration of the active pulse",
        ],
        [
          "Duty cycle",
          "Percentage",
          "Fraction of each period spent active",
        ],
        [
          "Rise time",
          "Seconds",
          "LOW-to-HIGH transition speed",
        ],
        [
          "Fall time",
          "Seconds",
          "HIGH-to-LOW transition speed",
        ],
        [
          "Propagation delay",
          "Seconds",
          "Input-to-output response delay",
        ],
      ],
      caption: "Core timing characteristics of digital waveforms.",
    },
    {
      type: "heading",
      level: 2,
      text: "Pulse Terminology",
    },
    {
      type: "list",
      style: "bullet",
      items: [
        "A positive pulse changes from LOW to HIGH, remains HIGH temporarily, and then returns to LOW.",
        "A negative pulse changes from HIGH to LOW, remains LOW temporarily, and then returns to HIGH.",
        "The leading edge is the first transition of a pulse.",
        "The trailing edge is the second transition that returns the signal to its previous level.",
        "A periodic pulse train repeats at regular intervals.",
        "A non-periodic signal does not repeat with a fixed period.",
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "Edge names depend on direction",
      text:
        "A rising edge is a LOW-to-HIGH transition. A falling edge is a HIGH-to-LOW transition. For a negative pulse, the leading edge is falling and the trailing edge is rising.",
    },
    {
      type: "heading",
      level: 2,
      text: "Worked Timing Examples",
    },
    {
      type: "worked-example",
      title: "Finding frequency from time period",
      problem:
        "A periodic digital waveform has a time period of 20 microseconds. Determine its frequency.",
      steps: [
        {
          title: "Convert the period to seconds",
          text: "20 microseconds = 20 × 10⁻⁶ seconds.",
        },
        {
          title: "Apply the reciprocal relationship",
          text: "Use $f = 1/T$.",
        },
        {
          title: "Calculate",
          text: "$f = 1/(20 \\times 10^{-6}) = 50,000$ hertz.",
        },
      ],
      finalAnswer: "The frequency is 50 kHz.",
    },
    {
      type: "worked-example",
      title: "Finding duty cycle",
      problem:
        "A periodic positive pulse remains HIGH for 3 milliseconds during a total period of 8 milliseconds. Determine the duty cycle.",
      steps: [
        {
          title: "Identify the active time",
          text: "The HIGH time is 3 milliseconds.",
        },
        {
          title: "Identify the total period",
          text: "The period is 8 milliseconds.",
        },
        {
          title: "Apply the duty-cycle formula",
          text:
            "$\\text{Duty cycle} = (3/8) \\times 100\\% = 37.5\\%$.",
        },
      ],
      finalAnswer: "The duty cycle is 37.5%.",
    },
    {
      type: "heading",
      level: 2,
      text: "Noise and Signal Integrity",
    },
    {
      type: "paragraph",
      text:
        "Noise is an unwanted electrical disturbance added to a signal. A digital receiver continues to interpret the signal correctly as long as the disturbed voltage remains inside the guaranteed LOW or HIGH region. This tolerance is one reason digital systems are robust.",
    },
    {
      type: "keyPoints",
      points: [
        "Noise can shift a voltage level, distort an edge, or alter the timing of a transition.",
        "A disturbance becomes a logical error when it causes the receiver to interpret the wrong state.",
        "Slow edges increase the time spent near the switching threshold and can make a signal more sensitive to noise.",
        "Overshoot and undershoot are temporary excursions beyond the expected HIGH or LOW level.",
        "Signal integrity refers to the ability of a waveform to preserve valid voltage levels and correct timing as it travels through a circuit.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Clock Signals",
    },
    {
      type: "paragraph",
      text:
        "A clock is a periodic digital signal used to coordinate operations in synchronous circuits. Flip-flops, registers, counters, and processors commonly respond to a selected clock edge.",
    },
    {
      type: "table",
      headers: ["Clock property", "Meaning"],
      rows: [
        [
          "Clock frequency",
          "The number of clock cycles produced each second.",
        ],
        [
          "Clock period",
          "The duration of one complete clock cycle.",
        ],
        [
          "Active edge",
          "The rising or falling transition on which a circuit performs an operation.",
        ],
        [
          "Duty cycle",
          "The percentage of the period for which the clock remains HIGH or active.",
        ],
      ],
      caption: "Basic properties of a periodic digital clock.",
    },
    {
      type: "common-mistakes",
      items: [
        {
          mistake:
            "Treating logic HIGH as one universal voltage.",
          correction:
            "The guaranteed HIGH range depends on the logic family, supply voltage, and device specifications.",
        },
        {
          mistake:
            "Assuming digital transitions are instantaneous.",
          correction:
            "Real signals have finite rise time and fall time due to physical circuit limitations.",
        },
        {
          mistake:
            "Confusing frequency with time period.",
          correction:
            "Frequency is cycles per second, while period is seconds per cycle. They are reciprocals.",
        },
        {
          mistake:
            "Using pulse width as though it were the complete period.",
          correction:
            "Pulse width measures only the active duration. Period includes both active and inactive intervals.",
        },
        {
          mistake:
            "Believing that a digital signal cannot take intermediate voltages.",
          correction:
            "During transitions and disturbances, intermediate voltages physically occur. They are simply not valid steady logical states.",
        },
      ],
    },
    {
      type: "exam-pattern",
      exam: "DSSSB TGT Computer Science",
      frequency: "very-frequent",
      note:
        "Expect direct and numerical questions involving logic states, pulse width, period, frequency, duty cycle, rising and falling edges, rise time, fall time, and the difference between ideal and practical digital waveforms.",
    },
    {
      type: "practice-question",
      id: "digital-signal-characteristics-practice-1",
      questionType: "mcq",
      prompt:
        "A periodic digital waveform has a frequency of 2 MHz. What is its time period?",
      options: [
        {
          id: "a",
          text: "0.5 microseconds",
        },
        {
          id: "b",
          text: "2 microseconds",
        },
        {
          id: "c",
          text: "5 microseconds",
        },
        {
          id: "d",
          text: "500 microseconds",
        },
      ],
      correctAnswer: "a",
      explanation:
        "Using $T = 1/f$, $T = 1/(2 \\times 10^6)$ seconds = $0.5 \\times 10^{-6}$ seconds = 0.5 microseconds.",
      difficulty: "beginner",
    },
    {
      type: "practice-question",
      id: "digital-signal-characteristics-practice-2",
      questionType: "mcq",
      prompt:
        "Which parameter describes the time required for a practical signal to move from LOW toward HIGH?",
      options: [
        {
          id: "a",
          text: "Duty cycle",
        },
        {
          id: "b",
          text: "Rise time",
        },
        {
          id: "c",
          text: "Pulse repetition frequency",
        },
        {
          id: "d",
          text: "Noise margin",
        },
      ],
      correctAnswer: "b",
      explanation:
        "Rise time measures the duration of a LOW-to-HIGH transition, commonly between specified percentages such as 10% and 90% of the final value.",
      difficulty: "beginner",
    },
    {
      type: "practice-question",
      id: "digital-signal-characteristics-practice-3",
      questionType: "mcq",
      prompt:
        "A positive pulse is HIGH for 4 ms and LOW for 6 ms in every cycle. What is its duty cycle?",
      options: [
        {
          id: "a",
          text: "25%",
        },
        {
          id: "b",
          text: "40%",
        },
        {
          id: "c",
          text: "60%",
        },
        {
          id: "d",
          text: "66.7%",
        },
      ],
      correctAnswer: "b",
      explanation:
        "The total period is 4 ms + 6 ms = 10 ms. Duty cycle = (4/10) × 100% = 40%.",
      difficulty: "beginner",
    },
    {
      type: "summary",
      title: "Lesson Summary",
      points: [
        "A digital signal represents information using discrete logical states implemented by physical signal ranges.",
        "Logic LOW and logic HIGH are valid voltage ranges, not universal exact voltages.",
        "Important waveform parameters include amplitude, period, frequency, pulse width, duty cycle, rise time, fall time, and propagation delay.",
        "Frequency and period are reciprocals: $f = 1/T$.",
        "Practical digital waveforms contain finite transition times, noise, delay, and other non-ideal effects.",
        "Reliable digital operation depends on both correct voltage levels and correct timing.",
      ],
    },
  ],
};
