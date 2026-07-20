import type { Quiz } from "../../types";

export const digitalElectronicsFoundationsDigitalICTerminologyAndParametersQuiz: Quiz = {
  id: "digital-electronics-foundations-digital-ic-terminology-and-parameters-quiz",
  subjectId: "digital-electronics",
  chapterId: "digital-electronics-foundations",
  topicId: "digital-electronics-foundations-basic-digital-ic-terminology-and-parameters",
  title: "Digital IC Terminology and Parameters Quiz",
  visibility: "draft",
  passPercentage: 75,
  timeLimitSeconds: 1200,
  shuffleQuestions: true,
  shuffleOptions: true,
  description: "Conceptual quiz covering the major specifications of digital integrated circuits.",
  questions: [
    {
      "id":"q1",
      "prompt":"Propagation delay is the time between:",
      "choices":[
        "Input change and corresponding output change",
        "Power ON and OFF",
        "Clock generation and reset",
        "Rise time and fall time"
      ],
      "correctIndex":0,
      "explanation":"Propagation delay measures input-to-output response time.",
      "questionType":"mcq",
      "difficulty":"beginner",
      "marks":1,
      "tags":["delay"],
      "verified":true,
      "isPreviousYear":false
    },
    {
      "id":"q2",
      "prompt":"Fan-out specifies:",
      "choices":[
        "Maximum outputs on one chip",
        "Maximum standard inputs driven by one output",
        "Number of gates inside an IC",
        "Number of power pins"
      ],
      "correctIndex":1,
      "explanation":"Fan-out measures output driving capability.",
      "questionType":"mcq",
      "difficulty":"beginner",
      "marks":1,
      "tags":["fan-out"],
      "verified":true,
      "isPreviousYear":false
    },
    {
      "id":"q3",
      "prompt":"Fan-in refers to:",
      "choices":[
        "Number of package pins",
        "Number of outputs",
        "Number of gate inputs",
        "Noise margin"
      ],
      "correctIndex":2,
      "explanation":"Fan-in is the number of logic inputs of a gate.",
      "questionType":"mcq",
      "difficulty":"beginner",
      "marks":1,
      "tags":["fan-in"],
      "verified":true,
      "isPreviousYear":false
    },
    {
      "id":"q4",
      "prompt":"Speed-power product is:",
      "choices":[
        "Power × propagation delay",
        "Power ÷ delay",
        "Delay ÷ power",
        "Voltage × current"
      ],
      "correctIndex":0,
      "explanation":"SPP compares speed and power efficiency.",
      "questionType":"mcq",
      "difficulty":"beginner",
      "marks":1,
      "tags":["spp"],
      "verified":true,
      "isPreviousYear":false
    },
    {
      "id":"q5",
      "prompt":"Which parameter mainly indicates loading capability?",
      "choices":[
        "Rise time",
        "Noise margin",
        "Fan-out",
        "Power dissipation"
      ],
      "correctIndex":2,
      "explanation":"Fan-out specifies how many inputs can be driven.",
      "questionType":"mcq",
      "difficulty":"beginner",
      "marks":1,
      "tags":["fan-out"],
      "verified":true,
      "isPreviousYear":false
    }
  ]
};
