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
    desc: "Nico Operations & Virtual Assistant — internal AI assistant using MCP tools, WhatsApp conversation analysis, and role-based AI processing with Codex CLI.",
    stack: ["Node.js", "PostgreSQL", "Next.js", "Socket.io", "MCP"],
    year: "2026",
  },
  {
    id: "isems-vision",
    href: "/work/isems-vision",
    name: "ISEMS Vision",
    desc: "AC automation using CCTV — real-time people counting and visitor analytics (gender & age) published over MQTT to a monitoring dashboard.",
    stack: ["Python", "OpenCV", "YOLO", "RTSP", "MQTT", "Express.js", "React.js"],
    year: "2026",
  },
  {
    // Deskripsi dari penjelasan langsung. Stack dari template awal (tidak ada di CV) — sesuaikan jika perlu.
    id: "netra",
    href: "/work/netra",
    name: "Netra",
    desc: "Office network management platform — create and manage FreeRADIUS accounts, captive portal login, and access rights (who can access what) across the whole company network.",
    stack: ["Next.js", "Node.js", "MySQL", "FreeRADIUS"],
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
  },
  {
    id: "flower-care",
    name: "Flower Care",
    desc: "A simple guide for flower care enthusiasts.",
    stack: ["Next.js", "Tailwind"],
  },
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
      "Develop ISEMS Vision, a CCTV-based people counting and visitor analytics solution using Python, OpenCV, YOLO, RTSP, MQTT, and a web monitoring dashboard.",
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
      "Company knowledge lives in many places: WhatsApp conversations, internal systems, attendance data, and reports. Getting an answer usually means asking a colleague and waiting.",
    solution:
      "NOVA is an assistant that prioritizes company data over generic answers. People mention it in WhatsApp and it pulls the answer, report, or file through MCP tools connected to the internal sources, then replies in the same chat.",
    flow: [
      { title: "WhatsApp", text: "Conversations are collected; staff @mention NOVA with a question." },
      { title: "Node.js backend", text: "Stores conversations in PostgreSQL, routes questions, runs background workers and scheduled jobs." },
      { title: "AI processing", text: "Role-based processing with Codex CLI and ChatGPT Web automation." },
      { title: "MCP tools", text: "Controlled access to internal systems, attendance data, reports, and files." },
      { title: "Reply + dashboard", text: "Answer sent back to WhatsApp; Next.js app with Socket.io for real-time updates." },
    ],
    decisions: [
      {
        title: "MCP as the only door to data",
        text: "The AI doesn't guess — it calls explicit tools. That keeps answers grounded in company data and makes it clear what the assistant can and can't access.",
      },
      {
        title: "Role-based AI processing",
        text: "What the assistant is allowed to do depends on who is asking, so sensitive data isn't exposed to everyone.",
      },
      {
        title: "Background jobs for analysis",
        text: "Daily conversation analysis runs as scheduled workers, separate from the live question-answering path.",
      },
    ],
    outcome: [
      "Staff can get answers, reports, and files straight from WhatsApp instead of asking around.",
      "Daily automated analysis of conversations.",
      "Internal systems and attendance data usable by the AI through one consistent tool layer.",
    ],
  },

  "isems-vision": {
    tagline: "People counting from CCTV that drives AC automation.",
    role: "Developer — detection pipeline, MQTT integration, backend, monitoring dashboard",
    problem:
      "Air conditioning that ignores how many people are in a room wastes energy. To automate it, the system needs a reliable, real-time headcount — using the CCTV cameras that are already installed.",
    solution:
      "ISEMS Vision reads CCTV streams, counts people in real time, and publishes the result over MQTT so the AC automation can react. A web dashboard shows camera status and visitor analytics.",
    flow: [
      { title: "CCTV (RTSP)", text: "Live video streams from existing cameras." },
      { title: "Python + OpenCV + YOLO", text: "Frames are read and people are detected and counted in real time." },
      { title: "MQTT", text: "Detection results are published as lightweight messages." },
      { title: "Express.js backend", text: "Subscribes, stores, and serves the data; connects to IoT / AC automation." },
      { title: "React dashboard", text: "Camera status, daily visitor totals, and analytics by gender and age category." },
    ],
    decisions: [
      {
        title: "Detection separated from the web app",
        text: "The heavy computer-vision work runs as its own Python service, so the dashboard and backend stay responsive.",
      },
      {
        title: "MQTT between components",
        text: "Publishing results over MQTT decouples detection from consumers — the dashboard and AC automation both use the same data without knowing about each other.",
      },
      {
        title: "Reuse existing cameras",
        text: "Using RTSP from CCTV already in place avoids extra sensor hardware.",
      },
    ],
    outcome: [
      "Real-time people counting from live CCTV streams.",
      "Monitoring dashboard with camera status, daily totals, and gender/age analytics.",
      "Counts available to IoT / AC automation workflows through MQTT.",
    ],
  },

  netra: {
    tagline: "One place to manage who can use the office network, and how.",
    role: "Developer — end to end (portal, admin, RADIUS integration)",
    problem:
      "Running an office network by hand means creating accounts on the server, handling guest access ad hoc, and having no clear view of who is allowed to access what.",
    solution:
      "Netra manages the whole company network from one platform: creating and managing FreeRADIUS accounts, a captive portal for login, and access rights that define what each user or group can do.",
    flow: [
      { title: "Device joins Wi-Fi", text: "Users are redirected to the captive portal before getting access." },
      { title: "Captive portal", text: "Login screen for staff and guests (OTP-based guest authentication)." },
      { title: "FreeRADIUS", text: "Authenticates the user and applies the access policy." },
      { title: "Database", text: "Stores accounts, groups, and access rights." },
      { title: "Admin dashboard", text: "Create accounts, assign access rights, and manage the network in one place." },
    ],
    decisions: [
      {
        title: "FreeRADIUS as the authority",
        text: "Authentication and authorization go through a standard RADIUS server, so network equipment keeps working with a well-known protocol.",
      },
      {
        title: "Access rights, not just accounts",
        text: "Each account is tied to what it may access, so permissions are managed centrally instead of device by device.",
      },
      {
        title: "Separate guest and staff flows",
        text: "Guests log in through the captive portal; managed accounts are created by admins.",
      },
    ],
    outcome: [
      "Network accounts created and managed from a single dashboard.",
      "Captive portal login for staff and guests.",
      "Clear, centrally managed access rights across the office network.",
    ],
  },
};
