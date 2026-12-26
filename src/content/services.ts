export type ServiceDiagram =
  | "structure"
  | "lattice"
  | "rings"
  | "layers";

export type Service = {
  index: string;
  slug: string;
  title: string;
  shortTitle: string;
  label: string;
  summary: string;
  description: string;
  problems: string[];
  delivers: string[];
  technologies: string[];
  diagram: ServiceDiagram;
};

export const services: Service[] = [
  {
    index: "01",
    slug: "software-web-development",
    title: "Software & Web Development",
    shortTitle: "Software & Web",
    label: "Engineering",
    summary:
      "Custom software, websites, web applications, business platforms and digital products.",
    description:
      "We build software around the way people and organizations actually work. From clear, fast websites to complex web applications and internal platforms, each system is designed to be maintainable, secure and useful over time.",
    problems: [
      "Manual processes that slow teams down or introduce errors",
      "Off-the-shelf tools that do not fit how the business operates",
      "Fragmented systems that do not share information cleanly",
      "An online presence that fails to communicate credibility",
    ],
    delivers: [
      "Websites and web applications",
      "Custom business software and internal tools",
      "API design and system integration",
      "Architecture, testing and deployment",
    ],
    technologies: [
      "TypeScript",
      "Next.js",
      "React",
      "Node.js",
      "PostgreSQL",
      "REST & GraphQL",
    ],
    diagram: "structure",
  },
  {
    index: "02",
    slug: "ai-automation",
    title: "Artificial Intelligence & Automation",
    shortTitle: "AI & Automation",
    label: "Intelligence",
    summary:
      "AI integration, machine learning, intelligent automation and data-driven solutions.",
    description:
      "We apply artificial intelligence where it creates practical value: reducing repetitive work, making information easier to interpret and enabling systems that respond intelligently to real conditions.",
    problems: [
      "High-volume repetitive tasks consuming skilled time",
      "Information trapped in documents and unstructured data",
      "Decisions made without timely, reliable insight",
      "Manual workflows that do not scale with demand",
    ],
    delivers: [
      "AI-assisted workflows and intelligent agents",
      "Document processing and information extraction",
      "Predictive and data-driven tooling",
      "Automation integrated with existing systems",
    ],
    technologies: [
      "Python",
      "Machine Learning",
      "LLM Integration",
      "Data Pipelines",
      "Workflow Automation",
    ],
    diagram: "lattice",
  },
  {
    index: "03",
    slug: "iot-embedded-systems",
    title: "IoT & Embedded Systems",
    shortTitle: "IoT & Embedded",
    label: "Systems",
    summary:
      "Connected devices, embedded engineering, smart systems and hardware-software integration.",
    description:
      "We connect the physical and digital worlds through dependable embedded software, device connectivity and clear interfaces for monitoring and control — built with attention to constraints, reliability and real environments.",
    problems: [
      "Equipment and environments with limited visibility",
      "Device data that is collected but never put to use",
      "Hardware and software that are difficult to integrate",
      "Manual inspection and maintenance schedules",
    ],
    delivers: [
      "Device firmware and embedded application logic",
      "Sensor networks and telemetry pipelines",
      "Connected dashboards and control interfaces",
      "Hardware-software prototyping and integration",
    ],
    technologies: [
      "C / C++",
      "Microcontrollers",
      "MQTT",
      "Edge Computing",
      "Time-series Data",
    ],
    diagram: "rings",
  },
  {
    index: "04",
    slug: "digital-transformation",
    title: "Digital Transformation & Consulting",
    shortTitle: "Transformation",
    label: "Strategy",
    summary:
      "Technology consulting, business process improvement, digital strategy and system modernization.",
    description:
      "Good technology starts with a clear understanding of the problem. We work alongside organizations to map processes, identify practical opportunities and plan a path from legacy systems to simpler, more capable digital foundations.",
    problems: [
      "Unclear priorities across competing technology needs",
      "Legacy systems that are costly to maintain and hard to change",
      "Processes shaped around tools rather than objectives",
      "Digital initiatives without a realistic delivery plan",
    ],
    delivers: [
      "Technology assessment and roadmap development",
      "Process analysis and workflow redesign",
      "System modernization planning",
      "Technical advisory and delivery oversight",
    ],
    technologies: [
      "Systems Architecture",
      "Cloud Platforms",
      "Process Mapping",
      "Data Modelling",
      "Security Practices",
    ],
    diagram: "layers",
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
