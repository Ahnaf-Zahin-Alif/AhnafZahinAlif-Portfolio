/**
 * Single-source editable content for Md. Ahnaf Zahin Alif's Studio & Portfolio.
 */
export const STUDIO_DATA = {
  brand: {
    monogram: "AZ",
    name: "Md. Ahnaf Zahin Alif",
    shortName: "MD. AHNAF",
    roleTag: "01 // FULLSTACK SWE • BUP ICT",
    statusTag: "DHAKA GMT+6 • AVAILABLE FOR ENGINEERING",
    headlineLines: ["SYSTEMS.", "ALGORITHMS.", "ARCHITECTURE."],
    summary:
      "Fullstack Software Engineer & B.Sc. ICT student at Bangladesh University of Professionals specializing in ACID relational storage, low-level algorithms, and production Next.js applications.",
    email: "ahnafzahinalif@gmail.com",
  },

  stages: [
    { id: "stage-hero", index: "01", label: "IDENTITY", subtitle: "Studio Overview" },
    { id: "stage-systems", index: "02", label: "SYSTEMS", subtitle: "Core Disciplines" },
    { id: "stage-workbench", index: "03", label: "WORKBENCH", subtitle: "Selected Builds" },
    { id: "stage-ledger", index: "04", label: "LEDGER", subtitle: "Dates & Regions" },
    { id: "booking", index: "05", label: "BOOKING", subtitle: "Scope Estimator" },
    { id: "stage-faq", index: "06", label: "FAQ", subtitle: "Specifications" },
  ],

  pillars: [
    {
      index: "01",
      title: "ACID Relational Storage",
      copy: "MariaDB & PostgreSQL schemas engineered with repeatable-read isolation, row-level mutex locking, and 3NF normalization.",
      metricLabel: "QUERY LATENCY",
      metricValue: "~38ms",
    },
    {
      index: "02",
      title: "Low-Level Algorithms",
      copy: "C & C++ systems foundations paired with 500+ competitive programming verifications across graph theory and dynamic programming.",
      metricLabel: "VERIFIED SOLVES",
      metricValue: "500+ CP",
    },
    {
      index: "03",
      title: "Full-Stack Delivery",
      copy: "Type-safe Next.js, React, Node.js, and FastAPI architectures deployed with clean caching, payment gateways, and automated checks.",
      metricLabel: "ACADEMIC STANDING",
      metricValue: "3.92 CGPA",
    },
  ],

  techStack: [
    "C",
    "C++",
    "Java OOP",
    "Python",
    "SQL / MariaDB",
    "PostgreSQL",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js / Express",
    "FastAPI",
    "Django",
    "Docker",
    "Cisco Packet Tracer",
  ],

  projects: [
    {
      index: "01",
      badge: "FLAGSHIP DBMS",
      title: "CineFilm: Cinema Ticketing & DBMS Engine",
      caption: "High-concurrency movie ticketing platform enforcing ACID transactions and row-level seat mutexes.",
      metrics: "SQL Latency: ~38ms • REPEATABLE READ",
      tags: ["SQL", "MariaDB", "ACID", "Row Locking"],
      url: "https://github.com/Ahnaf-Zahin-Alif/Dbms-Project",
    },
    {
      index: "02",
      badge: "FULL-STACK COMMERCE",
      title: "Toy Shop: E-Commerce & Courier Pipeline",
      caption: "Full-stack storefront for a social commerce business with admin inventory controls, SSLCommerz checkout, and Steadfast courier sync.",
      metrics: "React • Express • PostgreSQL • SSLCommerz",
      tags: ["React", "Node.js", "PostgreSQL", "Steadfast API"],
      url: "https://github.com/Ahnaf-Zahin-Alif",
    },
    {
      index: "03",
      badge: "JAVA OOP",
      title: "MediCare: Hospital Management System",
      caption: "Object-oriented administration suite managing inpatient admissions, ward occupancy telemetry, and doctor shift scheduling.",
      metrics: "94.2% Ward Occupancy • 142 Active Beds",
      tags: ["Java", "OOP", "Swing", "Relational DB"],
      url: "https://github.com/Ahnaf-Zahin-Alif/Hospital-Management-System",
    },
    {
      index: "04",
      badge: "DISTRIBUTED MESH",
      title: "Orion Sentinel: Swarm SOS Mesh",
      caption: "Decentralized UAV emergency coordinate broadcaster combining a low-latency C++ socket engine with Python telemetry.",
      metrics: "98.4% Link Fidelity • 12ms Ping",
      tags: ["C++", "Python", "Gossip Routing", "Telemetry"],
      url: "https://github.com/Ahnaf-Zahin-Alif",
    },
    {
      index: "05",
      badge: "ACADEMIC PORTAL",
      title: "BICE '25 Portal & CGPA Engine",
      caption: "BUP ICT academic dashboard supporting weighted CGPA target simulation, credit audits, and syllabus indexing.",
      metrics: "68 / 148 Credits Audited • Next.js SSR",
      tags: ["Next.js", "TypeScript", "PostgreSQL"],
      url: "https://github.com/Ahnaf-Zahin-Alif",
    },
    {
      index: "06",
      badge: "LAB INFRASTRUCTURE",
      title: "Gaming Center Network Topology",
      caption: "Segmented multi-VLAN enterprise network built in Cisco Packet Tracer with DHCP pooling, NAT translation, and packet ACLs.",
      metrics: "Multi-VLAN • NAT • ACL Verified",
      tags: ["Cisco Packet Tracer", "Routing", "DHCP", "ACL"],
      url: "https://github.com/Ahnaf-Zahin-Alif",
    },
    {
      index: "07",
      badge: "ALGORITHMS & ANALYTICS",
      title: "ProjectTracker & 30DaysOfPython",
      caption: "Milestone velocity tracker with lead-time forecasting paired with a 30-module PyTest-verified algorithmic suite.",
      metrics: "92% Velocity • 30 / 30 PyTest Passed",
      tags: ["JavaScript", "Python", "PyTest", "Algorithms"],
      url: "https://github.com/Ahnaf-Zahin-Alif/ProjectTracker",
    },
  ],

  ledger: [
    {
      period: "2023 – 2027",
      badge: "BUP ICT",
      title: "B.Sc. in Information & Communication Technology",
      detail: "Bangladesh University of Professionals — 3.92 / 4.00 CGPA across Data Structures, DBMS, OS & Networks.",
    },
    {
      period: "2024 – ACTIVE",
      badge: "DATABASE ENGINEERING",
      title: "Relational Concurrency & Schema Design",
      detail: "Transaction isolation testing, deadlock mitigation, and index optimization under simulated lock contention.",
    },
    {
      period: "2023 – PRESENT",
      badge: "COMPETITIVE PROGRAMMING",
      title: "Codeforces & CodeChef Division Contests",
      detail: "500+ algorithmic solutions in C++ covering graph shortest paths, segment trees, and bitmask DP.",
    },
    {
      period: "2024 – PRESENT",
      badge: "FULL-STACK DELIVERY",
      title: "Client Web & Payment Integrations",
      detail: "Production commerce, academic portals, and REST APIs with local payment and courier webhooks.",
    },
  ],

  locations: [
    {
      city: "Dhaka, Bangladesh",
      zone: "UTC+6 (GMT+6)",
      mode: "On-site Meetings & BUP Campus",
      status: "PRIMARY BASE",
    },
    {
      city: "Global Remote",
      zone: "Async + EU/APAC Overlap",
      mode: "GitHub PRs, Linear & Video Sync",
      status: "WORLDWIDE REMOTE",
    },
  ],

  booking: {
    tiers: [
      {
        id: "backend-dbms",
        title: "Backend & DBMS Core",
        priceUsd: 450,
        weeks: 2,
        summary: "3NF PostgreSQL/MariaDB schema, ACID endpoints & automated tests.",
      },
      {
        id: "fullstack-mvp",
        title: "Full-Stack Product MVP",
        priceUsd: 950,
        weeks: 4,
        summary: "Next.js/React frontend, auth, REST API & production database.",
      },
      {
        id: "systems-audit",
        title: "Architecture & Query Audit",
        priceUsd: 300,
        weeks: 1,
        summary: "Bottleneck profiling, SQL indexing & concurrency lock review.",
      },
    ],
    addons: [
      { id: "payment-courier", title: "SSLCommerz / Courier API Integration", priceUsd: 220, weeks: 1 },
      { id: "scroll-ui", title: "Scroll-Driven Interactive UI Layer", priceUsd: 260, weeks: 1 },
      { id: "docker-ci", title: "Docker Multi-Stage & CI Pipeline", priceUsd: 160, weeks: 1 },
      { id: "load-bench", title: "Concurrency & Load Benchmark Suite", priceUsd: 180, weeks: 0 },
    ],
    startDates: [
      { id: "dec-2026", label: "December 2026 — Next Available Slot", status: "OPEN" },
      { id: "jan-2027", label: "January 2027 — Q1 Sprint Window", status: "OPEN" },
      { id: "feb-2027", label: "February 2027 — Scheduled Retainer", status: "RESERVE" },
    ],
    regions: [
      { id: "dhaka", label: "Dhaka, Bangladesh (GMT+6 Hybrid)", multiplier: 1.0 },
      { id: "apac-eu", label: "APAC / EU Remote Overlap", multiplier: 1.05 },
      { id: "us-async", label: "North America Async Sprint", multiplier: 1.1 },
    ],
  },

  faq: [
    {
      index: "01",
      question: "Why plain HTML, CSS, and vanilla JS for this architecture?",
      answer:
        "Zero runtime framework overhead keeps the sticky scroll loop deterministic at 60fps, isolates editable data cleanly in js/data.js, and ensures critical content renders before any optional scene scripts load.",
    },
    {
      index: "02",
      question: "How are WebGL scenes and fallbacks handled?",
      answer:
        "Heavy canvas/WebGL scene scripts are dynamically imported via IntersectionObserver only when a user approaches a stage. Behind every canvas sits a crisp SVG architectural plate so disabling WebGL or JavaScript motion leaves zero blank screens.",
    },
    {
      index: "03",
      question: "What databases and backend stacks do you build with?",
      answer:
        "PostgreSQL and MariaDB with strict ACID transaction isolation for relational workloads, paired with Node.js/Express, Python FastAPI, Django, Next.js App Router, and C/C++ for latency-sensitive tooling.",
    },
    {
      index: "04",
      question: "How do booking estimates translate into actual project scope?",
      answer:
        "Selecting an engineering track, technical modules, start window, and timezone outputs an immediate baseline quote in USD and week count. Dispatching the brief sends the exact specification directly to ahnafzahinalif@gmail.com.",
    },
  ],

  socials: [
    { label: "GITHUB", url: "https://github.com/Ahnaf-Zahin-Alif" },
    { label: "CODEFORCES", url: "https://codeforces.com/profile/AhnafZahin" },
    { label: "CODECHEF", url: "https://www.codechef.com/users/AhnafZahin" },
    { label: "EMAIL", url: "mailto:ahnafzahinalif@gmail.com" },
  ],
};
