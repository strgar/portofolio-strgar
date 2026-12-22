export const profile = {
  name: "Tegar Putu Satria",
  role: "Fullstack Developer | AI Enthusiast",
  location: "Indonesia",
  headline: "reliable web systems & AI automation.",
  summary: "Fullstack Developer building business web apps, backend services, computer vision, and internal AI tools.",
  email: "tegarputus@gmail.com",
  phone: "+62 821-1371-2688",
  links: {
    github: "https://github.com/strgar",
    linkedin: "https://www.linkedin.com/in/tgarputustr/",
    email: "mailto:tegarputus@gmail.com",
    phone: "tel:+6282113712688",
    resume: "#",
  },
};

export const nav = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const band = ["Fullstack", "Backend & API", "Computer Vision", "AI Automation"];

export const about = {
  lead: "Informatics Engineering graduate and Fullstack Developer building [[business web applications,]] [[computer vision systems,]] and internal [[AI automation.]]",
  body: "Experienced in RESTful API development, database integration, real-time communication, IoT/CCTV monitoring, and AI-assisted workflow integration. Currently contributing to enterprise systems at PT. Nico Urban Indonesia — ISEMS, ISEMS Vision, and NOVA — with a focus on reliable, maintainable, and scalable solutions.",
  facts: [
    {
      label: "Education",
      value: "Bachelor of Informatics Engineering, Universitas Jenderal Achmad Yani",
    },
    { label: "GPA", value: "3.80 / 4.00 (2022 – 2025)" },
    { label: "Role", value: "Fullstack Developer" },
    { label: "Focus", value: "Backend, AI, Computer Vision, IoT" },
  ],
};

export const workProjects = [
  {
    id: "nova",
    href: "/work/nova",
    name: "NOVA",
    desc: "Nico Operations & Virtual Assistant — internal AI assistant on WhatsApp and web that answers from company data through MCP tools, with per-division access and automated conversation analysis.",
    stack: ["Node.js", "Next.js", "PostgreSQL", "MCP", "Codex CLI", "Playwright"],
    year: "2026",
  },
  {
    id: "isems-vision",
    href: "/work/isems-vision",
    name: "ISEMS Vision",
    desc: "Occupancy-based AC automation — counts people from CCTV in real time and switches AC by room rules, with a monitoring dashboard and after-hours detection.",
    stack: ["Python", "YOLO", "OpenCV", "MQTT", "Express.js", "React.js", "MySQL"],
    year: "2026",
  },
  {
    id: "netra",
    href: "/work/netra",
    name: "Netra",
    desc: "Nico Entry & Traffic Rules Admin — web panel on top of OPNsense to manage office network accounts, WiFi login, connected devices, and which sites each account can open.",
    stack: ["Next.js", "MySQL", "OPNsense API", "FreeRADIUS", "Squid"],
    year: "2026",
  },
];

export const personalProjects = [
  {
    id: "eeg-sagt",
    name: "EEG Motor Imagery (SAGT)",
    desc: "Research project: EEG motor imagery classification with a Self-Adaptive Graph Transformer — wavelet preprocessing, PLV graph representation, adaptive graph learning.",
    stack: ["Machine Learning", "Brain-Computer Interface"],
    year: "2025",
  }
];

export const projectGroups = [
  { title: "Work Projects", note: "Built at PT. Nico Urban Indonesia", items: workProjects },
  { title: "Personal Projects", note: "Research & side projects", items: personalProjects },
];

export const experience = [
  {
    company: "PT. Nico Urban Indonesia",
    role: "Fullstack Developer · Contract",
    period: "Mar 2026 – Present",
    points: [
      "Develop and maintain internal business applications — ISEMS, POM, and supporting operational systems — covering frontend, backend services, database changes, and production bug fixes.",
      "Design and integrate RESTful APIs between internal platforms and operational data sources: NOS, attendance, monitoring, maintenance, and WhatsApp-related services.",
      "Develop ISEMS Vision, a CCTV-based people counting system that drives AC automation, using Python, OpenCV, YOLO, RTSP, MQTT, and a web monitoring dashboard.",
      "Contribute to NOVA, an internal AI assistant integrating WhatsApp conversations, company data, MCP tools, Codex/AI processing, file access, reports, and automated conversation analysis.",
      "Implement background workers, scheduled jobs, real-time communication, and system integrations to automate operational workflows.",
    ],
  },
  {
    company: "Universitas Jenderal Achmad Yani",
    role: "Fullstack Developer · Internship",
    period: "Jul 2025 – Jan 2026",
    points: [
      "Collaborated on a web-based digital logbook system for activity recording and management.",
      "Contributed to frontend and backend development: feature implementation, interface development, and system integration.",
      "Developed modules to improve data entry, record management, and user accessibility.",
      "Performed testing, bug fixing, and system improvements to ensure functionality and usability.",
    ],
  },
];

export const skills = [
  {
    group: "Frontend",
    items: [
      { name: "React.js" },
      { name: "JavaScript" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "Tailwind CSS" },
      { name: "Bootstrap" },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "Java Spring Boot" },
      { name: "PHP" },
      { name: "Python", accent: true },
      { name: "CodeIgniter" },
      { name: "Express.js" },
      { name: "Node.js" },
    ],
  },
  {
    group: "Database",
    items: [{ name: "MySQL" }, { name: "PostgreSQL" }],
  },
  {
    group: "AI / Automation",
    items: [
      { name: "OpenCV" },
      { name: "YOLO", accent: true },
      { name: "MQTT" },
      { name: "Playwright" },
      { name: "Codex CLI" },
      { name: "MCP" },
    ],
  },
  {
    group: "Tools",
    items: [{ name: "Git" }, { name: "GitHub" }, { name: "Docker" }, { name: "VS Code" }],
  },
  {
    group: "Other",
    items: [
      { name: "RESTful API" },
      { name: "Responsive Web Design" },
      { name: "OOP" },
      { name: "MVC" },
      { name: "Clean Code" },
      { name: "Git Workflow" },
    ],
  },
];

export const contact = {
  text: "Open to new opportunities. Have a project in mind or just want to say hi? Feel free to reach out.",
};

export const caseStudyNote =
  "Internal company project. Architecture is simplified and all sensitive details (data, hosts, credentials, screenshots) are intentionally left out.";

export const caseStudies = {
  nova: {
    tagline: "An internal AI assistant that answers from real company data.",
    role: "Developer — assistant architecture, WhatsApp workflows, MCP tools, integrations",
    problem:
      "Company knowledge lives in many places: WhatsApp conversations, operational and maintenance systems, attendance data, and reports. Getting an answer usually means asking a colleague and waiting.",
    solution:
      "NOVA is an assistant that prioritizes company data over generic answers. Staff ask it from WhatsApp or the web app, and it pulls the answer, report, or file through MCP tools connected to the internal sources.",
    flow: [
      { title: "WhatsApp / web chat", text: "Staff mention NOVA in WhatsApp or chat with it in the web app." },
      { title: "Node.js services", text: "A WhatsApp service stores messages, and background workers pick up requests from the queue." },
      { title: "AI processing", text: "Requests are processed with Codex CLI and Playwright browser automation." },
      { title: "MCP tools", text: "Controlled access to attendance, maintenance, operations, project tasks, reports, and files." },
      { title: "Reply + web app", text: "The answer goes back to the chat; the Next.js app manages users, divisions, contacts, and groups." },
    ],
    decisions: [
      {
        title: "MCP as the door to company data",
        text: "Instead of guessing, the AI calls explicit tools. That keeps answers grounded in company data and makes it clear what the assistant can and can't access.",
      },
      {
        title: "Access by division",
        text: "Each division only gets the tool groups it needs, so data isn't exposed to everyone.",
      },
      {
        title: "Background workers",
        text: "Requests, complaints, and daily conversation collection run as separate scheduled jobs, outside the web app.",
      },
    ],
    outcome: [
      "Staff can get answers, reports, and files straight from WhatsApp instead of asking around.",
      "Conversations are collected and analyzed automatically.",
      "Internal systems are usable by the AI through one consistent tool layer.",
    ],
  },

  "isems-vision": {
    tagline: "People counting from CCTV that drives AC automation.",
    role: "Developer — detection pipeline, MQTT integration, backend, monitoring dashboard",
    problem:
      "Air conditioning that ignores how many people are in a room wastes energy. To automate it, the system needs a reliable, real-time headcount — using CCTV cameras.",
    solution:
      "ISEMS Vision reads CCTV streams, counts people inside each camera's region of interest, and turns room occupancy into AC commands. A web dashboard manages stores, rooms, cameras, and AC rules.",
    flow: [
      { title: "CCTV (RTSP)", text: "Live video streams from the cameras in each room." },
      { title: "Python + OpenCV + YOLO", text: "People are detected inside the region of interest and the count is stabilized across frames." },
      { title: "MQTT", text: "Counts, camera status, and alerts are published as lightweight messages." },
      { title: "Express.js backend", text: "Combines cameras into room occupancy, applies AC rules and operating hours, and sends AC commands." },
      { title: "React dashboard", text: "Live monitoring of cameras, rooms, and AC, plus configuration." },
    ],
    decisions: [
      {
        title: "Detection runs at the edge",
        text: "The computer-vision work is its own Python service, with health monitoring and over-the-air updates.",
      },
      {
        title: "Stable counts before acting",
        text: "Counts are smoothed and an empty room is confirmed first, so AC doesn't react to a single missed detection.",
      },
      {
        title: "Region of interest per camera",
        text: "Only people inside the marked area are counted, so passers-by outside the room are ignored.",
      },
    ],
    outcome: [
      "Real-time people counting from live CCTV streams.",
      "AC controlled by actual room occupancy and per-room rules.",
      "After-hours detection with snapshots.",
    ],
  },

  netra: {
    tagline: "One place to manage who can use the office network, and how.",
    role: "Developer - end to end (admin panel, guest access, OPNsense integration)",
    problem:
      "Managing office internet access directly on the firewall means technical steps for every new account, guest, or blocked site, and little visibility for non-network staff.",
    solution:
      "Netra is a separate admin panel on top of OPNsense: it manages FreeRADIUS network users, captive portal zones and sessions, guest codes and vouchers, bandwidth, and per-account website allowlists.",
    flow: [
      { title: "Device joins Wi-Fi", text: "Users are redirected to the captive portal before getting access." },
      { title: "Captive portal", text: "Staff log in with their account; guests use a guest code or voucher." },
      { title: "OPNsense", text: "FreeRADIUS authenticates, and the proxy applies the sites allowed for that account." },
      { title: "Netra server", text: "Next.js calls the OPNsense REST API; the browser never talks to the firewall directly." },
      { title: "Admin panel", text: "Manage users, sessions, allowed sites, and bandwidth in one place." },
    ],
    decisions: [
      {
        title: "A panel, not a firewall plugin UI",
        text: "Netra lives outside OPNsense and uses its API, with API credentials kept on the server only.",
      },
      {
        title: "Two kinds of users",
        text: "Panel logins and roles are stored in MySQL; network accounts live only in OPNsense and are never copied.",
      },
      {
        title: "Audit log",
        text: "OPNsense only sees one API key, so Netra records which admin changed what.",
      },
    ],
    outcome: [
      "Network accounts, guests, and sessions managed from a single panel.",
      "Per-account control over which sites can be opened.",
      "Admin actions are role-based and traceable.",
    ],
  },
};
