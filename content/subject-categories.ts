import type { Subject, SubjectCategory, SubjectStatus } from "./types";

// Single source of truth for the DSSSB TGT CS subject taxonomy.
// 7 categories, 41 subjects. Do not add placeholder subjects here.

type Raw = { id: string; name: string; status: SubjectStatus; icon: string; color: string };

const subjectDescriptions: Record<string, string> = {
  "computer-fundamentals": "Core computer concepts, number systems, classifications, and everyday computing terminology.",
  "digital-electronics": "Boolean algebra, gates, truth tables, simplification, and foundational digital circuits.",
  "mathematics-discrete-foundations": "Discrete mathematics, sets, relations, logic, counting, and graph foundations for CS.",
  "computer-organization": "CPU units, memory hierarchy, instruction flow, buses, and low-level computer organization.",
  "computer-system-architecture": "System architecture, processor design ideas, memory systems, and performance concepts.",
  "programming-fundamentals": "Problem solving, algorithms, flowcharts, pseudocode, and programming building blocks.",
  "c-programming": "C syntax, control flow, arrays, pointers, functions, and file handling for exams.",
  "cpp-programming": "C++ syntax, classes, templates, standard library basics, and object-oriented practice.",
  oop: "Classes, objects, inheritance, polymorphism, abstraction, encapsulation, and design principles.",
  "java-programming": "Java language fundamentals, OOP, exceptions, collections, and platform concepts.",
  "python-programming": "Python syntax, data structures, functions, modules, and practical problem solving.",
  "data-structures": "Arrays, stacks, queues, linked lists, trees, graphs, hashing, and complexity basics.",
  algorithms: "Searching, sorting, recursion, greedy methods, dynamic programming, and algorithm analysis.",
  "operating-systems": "Processes, scheduling, memory management, files, concurrency, and OS services.",
  "linux-environment": "Linux commands, shells, files, permissions, processes, and everyday administration basics.",
  "microprocessors-microcontrollers": "Microprocessor architecture, instruction cycles, interfacing, and controller fundamentals.",
  "compiler-design": "Lexical analysis, parsing, syntax-directed translation, optimization, and code generation basics.",
  "theory-of-computation": "Automata, grammars, languages, Turing machines, and computability foundations.",
  "mobile-computing": "Mobile platforms, wireless access, app concepts, and mobile communication constraints.",
  dbms: "Database models, normalization, transactions, indexing, SQL foundations, and relational design.",
  sql: "Queries, joins, grouping, subqueries, constraints, and data definition/manipulation commands.",
  "software-engineering": "SDLC models, requirements, design, testing, maintenance, and project quality concepts.",
  mis: "Information systems, decision support, enterprise systems, and management reporting concepts.",
  "data-science-handling": "Data handling, cleaning, visualization, statistics basics, and introductory data science ideas.",
  "computer-networks": "Network models, protocols, addressing, routing, switching, transmission media, and services.",
  "data-communication": "Signals, encoding, modulation, multiplexing, transmission modes, and error control.",
  cybersecurity: "Security principles, threats, cryptography basics, authentication, and safe network practices.",
  "internet-protocols": "Internet architecture, web protocols, DNS, email protocols, and client-server communication.",
  "web-technologies": "HTML, CSS, JavaScript foundations, browser behavior, forms, and web application basics.",
  "javascript-frontend": "JavaScript language concepts, DOM work, frontend tooling, and browser-side interactivity.",
  dotnet: ".NET platform fundamentals, managed code concepts, and application development basics.",
  ecommerce: "E-commerce models, payments, security, logistics, and online business workflows.",
  "office-automation": "Productivity software, spreadsheets, documents, presentations, and PC utility concepts.",
  "ai-emerging": "AI fundamentals, machine learning ideas, expert systems, and current computing trends.",
  "cloud-basics": "Cloud service models, deployment models, virtualization, storage, and common cloud tradeoffs.",
  "graphics-multimedia": "Graphics primitives, image and audio basics, animation, compression, and multimedia systems.",
  "business-professional": "Professional communication, workplace computing, entrepreneurship, and business fundamentals.",
  "ict-society-ethics": "Digital citizenship, cyber law, privacy, accessibility, ethics, and social impact of ICT.",
  "cs-pedagogy": "Teaching methods, assessment, lesson planning, classroom technology, and CS learning strategies.",
};

const gradients = [
  "from-sky-500 to-indigo-500",
  "from-emerald-500 to-teal-500",
  "from-amber-500 to-orange-500",
  "from-fuchsia-500 to-pink-500",
  "from-rose-500 to-red-500",
  "from-violet-500 to-purple-500",
  "from-cyan-500 to-blue-500",
];

const categoriesRaw: {
  id: string;
  name: string;
  description: string;
  subjects: Raw[];
}[] = [
  {
    id: "core-foundations",
    name: "Core foundations",
    description: "Computer basics, mathematics, logic, hardware, and architecture.",
    subjects: [
      { id: "computer-fundamentals", name: "Computer Fundamentals", status: "Foundation ready", icon: "Cpu", color: gradients[0] },
      { id: "digital-electronics", name: "Digital Electronics", status: "Active", icon: "CircuitBoard", color: gradients[1] },
      { id: "mathematics-discrete-foundations", name: "Mathematics and Discrete Foundations", status: "Planned", icon: "Sigma", color: gradients[2] },
      { id: "computer-organization", name: "Computer Organization", status: "Foundation ready", icon: "MemoryStick", color: gradients[3] },
      { id: "computer-system-architecture", name: "Computer System Architecture", status: "Content in progress", icon: "Server", color: gradients[4] },
    ],
  },
  {
    id: "programming-problem-solving",
    name: "Programming and problem solving",
    description: "Languages, computational thinking, data structures, and algorithms.",
    subjects: [
      { id: "programming-fundamentals", name: "Programming Fundamentals", status: "Foundation ready", icon: "Code2", color: gradients[1] },
      { id: "c-programming", name: "C Programming", status: "Planned", icon: "Code", color: gradients[2] },
      { id: "cpp-programming", name: "C++ Programming", status: "Planned", icon: "Braces", color: gradients[3] },
      { id: "oop", name: "Object-Oriented Programming", status: "Planned", icon: "Boxes", color: gradients[0] },
      { id: "java-programming", name: "Java Programming", status: "Planned", icon: "Coffee", color: gradients[4] },
      { id: "python-programming", name: "Python Programming", status: "Foundation ready", icon: "Terminal", color: gradients[5] },
      { id: "data-structures", name: "Data Structures", status: "Planned", icon: "ListTree", color: gradients[6] },
      { id: "algorithms", name: "Algorithms", status: "Planned", icon: "Workflow", color: gradients[0] },
    ],
  },
  {
    id: "systems-platforms",
    name: "Systems and platforms",
    description: "Operating systems, Linux, mobile computing, compilers, and machine-level concepts.",
    subjects: [
      { id: "operating-systems", name: "Operating Systems", status: "Foundation ready", icon: "MonitorCog", color: gradients[4] },
      { id: "linux-environment", name: "Linux Environment", status: "Planned", icon: "TerminalSquare", color: gradients[1] },
      { id: "microprocessors-microcontrollers", name: "Microprocessors and Microcontrollers", status: "Planned", icon: "Cpu", color: gradients[2] },
      { id: "compiler-design", name: "Compiler Design", status: "Planned", icon: "FileCode", color: gradients[3] },
      { id: "theory-of-computation", name: "Theory of Computation", status: "Planned", icon: "GitBranch", color: gradients[5] },
      { id: "mobile-computing", name: "Mobile Computing", status: "Planned", icon: "Smartphone", color: gradients[6] },
    ],
  },
  {
    id: "data-software-information",
    name: "Data, software, and information systems",
    description: "Databases, software engineering, information systems, and data foundations.",
    subjects: [
      { id: "dbms", name: "Database Management Systems", status: "Foundation ready", icon: "Database", color: gradients[3] },
      { id: "sql", name: "SQL", status: "Foundation ready", icon: "Table", color: gradients[0] },
      { id: "software-engineering", name: "Software Engineering", status: "Planned", icon: "Hammer", color: gradients[1] },
      { id: "mis", name: "Management Information Systems", status: "Planned", icon: "BarChart3", color: gradients[2] },
      { id: "data-science-handling", name: "Data Science and Data Handling", status: "Planned", icon: "LineChart", color: gradients[4] },
    ],
  },
  {
    id: "networks-security",
    name: "Networks and security",
    description: "Communication, protocols, internet systems, and cyber safety.",
    subjects: [
      { id: "computer-networks", name: "Computer Networks", status: "Content in progress", icon: "Network", color: gradients[5] },
      { id: "data-communication", name: "Data Communication", status: "Planned", icon: "Radio", color: gradients[6] },
      { id: "cybersecurity", name: "Cybersecurity and Network Security", status: "Foundation ready", icon: "ShieldCheck", color: gradients[4] },
      { id: "internet-protocols", name: "Internet Technologies and Protocols", status: "Planned", icon: "Globe2", color: gradients[0] },
    ],
  },
  {
    id: "web-application",
    name: "Web and application technologies",
    description: "Frontend foundations, Java/web development, XML, .NET, and e-commerce.",
    subjects: [
      { id: "web-technologies", name: "Web Technologies", status: "Foundation ready", icon: "Globe", color: gradients[6] },
      { id: "javascript-frontend", name: "JavaScript and Frontend Tools", status: "Planned", icon: "FileCode2", color: gradients[2] },
      { id: "dotnet", name: ".NET Programming", status: "Planned", icon: "Component", color: gradients[3] },
      { id: "ecommerce", name: "E-Commerce", status: "Planned", icon: "ShoppingCart", color: gradients[4] },
      { id: "office-automation", name: "Office Automation and PC Software", status: "Planned", icon: "FileText", color: gradients[1] },
    ],
  },
  {
    id: "emerging-supporting",
    name: "Emerging and supporting topics",
    description: "AI, data science, graphics, multimedia, business foundations, and pedagogy.",
    subjects: [
      { id: "ai-emerging", name: "Artificial Intelligence and Emerging Trends", status: "Planned", icon: "Sparkles", color: gradients[5] },
      { id: "cloud-basics", name: "Cloud Computing Basics", status: "Planned", icon: "Cloud", color: gradients[0] },
      { id: "graphics-multimedia", name: "Computer Graphics and Multimedia", status: "Planned", icon: "Image", color: gradients[3] },
      { id: "business-professional", name: "Business and Professional Foundations", status: "Planned", icon: "Briefcase", color: gradients[2] },
      { id: "ict-society-ethics", name: "ICT, Society, Law and Ethics", status: "Foundation ready", icon: "Scale", color: gradients[4] },
      { id: "cs-pedagogy", name: "Computer Science Pedagogy", status: "Planned", icon: "GraduationCap", color: gradients[6] },
    ],
  },
];

export const subjectCategories: SubjectCategory[] = categoriesRaw.map(
  (cat, ci) => ({
    id: cat.id,
    name: cat.name,
    description: cat.description,
    subjects: cat.subjects.map((s, si) => ({
      id: s.id,
      title: s.name,
      description: subjectDescriptions[s.id] ?? "Key exam concepts and practice material for this subject.",
      icon: s.icon,
      color: s.color,
      order: ci * 100 + si,
      status: s.status,
      categoryId: cat.id,
    })),
  }),
);

export const allSubjects: Subject[] = subjectCategories.flatMap((c) => c.subjects);

export function getCategoryOfSubject(subjectId: string): SubjectCategory | undefined {
  return subjectCategories.find((c) => c.subjects.some((s) => s.id === subjectId));
}

export function isSubjectAccessible(status: SubjectStatus): boolean {
  return status === "Active" || status === "Foundation ready" || status === "Content in progress";
}

export function statusOrder(status: SubjectStatus): number {
  return { "Active": 0, "Foundation ready": 1, "Content in progress": 2, "Planned": 3 }[status];
}
