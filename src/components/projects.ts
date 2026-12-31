export interface Project {
  name: string;
  category: string;
  description: string;
  highlights: string[];
  tools: string[];
  accent: string;
  /** The first image is shown first; several images get a switcher. */
  images: { label: string; src: string }[];
  /** Plays inside the frame. A .webp poster with the same name sits next to it. */
  video?: string;
  code?: string;
  live?: string;
}

export const projects: Project[] = [
  {
    name: "E-Optimizer",
    category: "Energy optimization for ethanol plants",
    description:
      "A dashboard that estimates energy use and CO₂e emissions, then compares distillation settings to find a more efficient way to run the plant.",
    highlights: [
      "Neural network: test R² of 0.69 for electricity use, on synthetic data",
      "Checks purity and recovery limits before suggesting a setting",
      "LLM recommendations, with voice questions and spoken answers",
      "220+ automated tests",
    ],
    tools: ["React", "TypeScript", "Python", "scikit-learn", "Supabase"],
    accent: "var(--green)",
    images: [
      { label: "Home", src: "/images/eoptimizer-home.webp" },
      { label: "Overview", src: "/images/eoptimizer-overview.webp" },
      { label: "Models", src: "/images/eoptimizer-models.webp" },
    ],
    video: "/videos/e-optimizer.mp4",
    code: "https://github.com/lavanyath15-crypto/e-optimizer",
    live: "https://e-optimizer-lava.netlify.app",
  },
  {
    name: "CivicConnect",
    category: "Civic issue reporting platform",
    description:
      "Citizens report local problems, government reviews them, and invited universities turn them into student projects. Every report moves through clear stages until the fix is verified.",
    highlights: [
      "7 roles, each with its own permissions",
      "Maps, photo evidence and anonymous reporting",
      "Stage tracker, notifications and dark mode",
      "60 automated server tests",
    ],
    tools: ["React", "Node.js", "Express", "MongoDB", "JWT", "Leaflet"],
    accent: "var(--yellow)",
    images: [
      { label: "Home", src: "/images/civicconnect-home.webp" },
      { label: "How it works", src: "/images/civicconnect-how.webp" },
      { label: "Roles", src: "/images/civicconnect-roles.webp" },
      { label: "Dark mode", src: "/images/civicconnect-dark.webp" },
    ],
    video: "/videos/civicconnect.mp4",
    code: "https://github.com/lavanyath15-crypto/Civic_connect",
    live: "https://civicconnect-three.vercel.app",
  },
  {
    name: "Project Vayu",
    category: "Smart air quality monitoring and purification",
    description:
      "An IoT system that watches the air in real time and controls a purifier by itself, with an Android app to follow the readings.",
    highlights: [
      "ESP32 hardware sending live readings",
      "Purifier controlled automatically by AQI level",
      "AI-powered air quality analysis in the app",
    ],
    tools: ["ESP32", "Java", "Android", "Firebase"],
    accent: "var(--blue)",
    images: [{ label: "Illustration", src: "/images/project-vayu.svg" }],
  },
  {
    name: "ART-AI",
    category: "Autonomous Red Teaming AI",
    description:
      "A security assessment demo platform that scans a target, rates the risk of each open service and explains the results.",
    highlights: [
      "Concurrent TCP scan of up to 22 common ports",
      "Q-learning attack simulation in 4 modelled environments",
      "Built-in AI security assistant",
      "JWT sign-in with protected user profiles",
    ],
    tools: ["React", "FastAPI", "SQLAlchemy", "JWT"],
    accent: "var(--pink)",
    images: [{ label: "Illustration", src: "/images/project-redteam.svg" }],
    code: "https://github.com/lavanyath15-crypto/ART-AI",
  },
  {
    name: "Digit Classifier",
    category: "Handwritten digit recognition",
    description:
      "A convolutional neural network (CNN) that reads handwritten digits.",
    highlights: ["98.4% test accuracy", "Built on the MNIST dataset of handwritten digits"],
    tools: ["Python", "TensorFlow"],
    accent: "var(--lilac)",
    images: [{ label: "Illustration", src: "/images/project-digits.svg" }],
  },
];
