export const profile = {
  name: "Khairul Falah",
  email: "khairultm13@gmail.com",
  github: "https://github.com/khairulfalah",
  linkedin: import.meta.env.VITE_LINKEDIN_URL || "", // isi di file .env, contoh: VITE_LINKEDIN_URL=https://linkedin.com/in/...
  site: "https://khai-portofolio-react-tailwind.vercel.app",
  location: "Indonesia",
  cv: "/cv/khairul-falah-cv.pdf",
  tagline: "IT Support | Cloud Operations | DevOps",
};

export const skills = {
  "IT Support & Infrastructure": [
    "Hardware Troubleshooting",
    "PC & Laptop Maintenance",
    "Windows Installation",
    "Linux Administration",
    "Software Installation",
    "IT Helpdesk",
    "IT Asset Management",
    "Technical Documentation",
  ],
  Networking: [
    "TCP/IP",
    "Subnetting",
    "IP Addressing",
    "Routing & Switching",
    "LAN/WAN",
    "DHCP",
    "Basic Firewall",
    "Network Monitoring",
  ],
  "Cloud Engineering (learning)": [
    "Cloud Computing Fundamentals",
    "AWS Fundamentals",
    "Virtual Machines",
    "Cloud Storage",
    "Cloud Databases",
    "IAM",
    "IaC Concepts",
    "Serverless",
    "Cloud Deployment",
    "Cloud Security Fundamentals",
    "Disaster Recovery",
    "Backup Strategy",
    "Cloud Cost Optimization",
  ],
  "DevOps & Containers (learning)": [
    "Linux CLI",
    "Git",
    "Docker",
    "Kubernetes Fundamentals",
    "CI/CD Fundamentals",
    "Automation Concepts",
    "Monitoring & Logging",
    "Deployment Strategies",
    "Application Scaling",
  ],
  "Development Tools": [
    "GitHub",
    "VS Code",
    "Postman",
    "React Native",
    "Firebase",
    "SQL Fundamentals",
  ],
};

export const jobs = [
  {
    title: "Assistant Chief Store",
    org: "PT Midi Utama Tbk",
    period: "2021 – 2026",
    points: [
      "Managing daily store operations",
      "Staff coordination and scheduling",
      "Inventory and stock management",
      "Coordinating operational device issues",
      "Supporting system and equipment availability",
      "Problem solving and operational efficiency",
    ],
  },
  {
    title: "IT Support / Hardware Technician",
    org: "PT Platinum Computer",
    period: "Nov 2019 – Feb 2021",
    points: [
      "Troubleshooting PC and laptop hardware",
      "Windows, driver, and software installation",
      "Hardware repair and maintenance",
      "Hardware stock and sparepart management",
      "Device verification and distribution",
      "Technical documentation",
    ],
  },
  {
    title: "Freelance Network Engineer & System Administrator",
    org: "Freelance",
    period: "2018 – 2021",
    points: [
      "Router and switch configuration",
      "LAN infrastructure maintenance",
      "Network troubleshooting",
      "VPS deployment and cloud server configuration",
      "Application hosting",
      "Performance and availability monitoring",
    ],
  },
];

export const projects = [
  {
    title: "Network Infrastructure Lab",
    desc: "Simulasi infrastruktur jaringan virtual menggunakan VirtualBox.",
    tech: [
      "VirtualBox",
      "Networking",
      "Subnetting",
      "Routing",
      "DHCP",
      "Firewall",
      "Network Monitoring",
    ],
  },
  {
    title: "Sportlink Mobile Application",
    desc: "Aplikasi mobile full-stack untuk penyewaan dan manajemen lapangan olahraga, dibuat sebagai skripsi S1.",
    tech: [
      "React Native",
      "Firebase Authentication",
      "Cloud Firestore",
      "Midtrans",
      "VPS",
      "Postman",
    ],
  },
  {
    title: "Cloud Infrastructure Lab",
    desc: "Ruang latihan cloud engineering. Implementasi ditampilkan setelah selesai dan terdokumentasi.",
    tech: ["Linux", "AWS", "Virtual Machines", "Cloud Storage", "IAM", "Networking"],
  },
  {
    title: "Containerization & Deployment Lab",
    desc: "Dokumentasi eksperimen Docker, Kubernetes, dan deployment aplikasi.",
    tech: ["Docker", "Kubernetes", "Git", "CI/CD"],
  },
  {
    title: "Cloud Monitoring & Operations",
    desc: "Dokumentasi eksperimen monitoring, logging, backup, keamanan, dan pemeliharaan infrastruktur.",
    tech: ["Monitoring", "Logging", "Backup", "Security"],
  },
];

export const certs = [
  { title: "CCNAv7: Introduction to Networks", org: "Cisco Networking Academy", year: "2023" },
  { title: "Network Security", org: "Cisco Networking Academy", year: "2024" },
  { title: "Belajar Dasar Cloud dan Gen AI di AWS", org: "Dicoding Indonesia", year: "2025" },
  { title: "Sertifikat Kompetensi Analis Program", org: "BNSP", year: "2024" },
];

export const bootcamp = [
  {
    title: "Module 1: Cloud Fundamentals",
    items: [
      "Introduction to Cloud Computing",
      "Introduction to Cloud Engineering",
      "Virtual Machines & Compute Services",
      "Storage in the Cloud",
      "Databases in Cloud",
    ],
  },
  {
    title: "Module 2: Linux & Networking",
    items: [
      "Linux for Cloud Engineers",
      "Networking Basics in Cloud",
      "Identity & Access Management",
    ],
  },
  {
    title: "Module 3: Cloud Infrastructure",
    items: [
      "Infrastructure as Code (IaC)",
      "Serverless Computing",
      "Hybrid & Multi-Cloud Strategy",
      "Cloud Deployment & Scaling Strategies",
    ],
  },
  {
    title: "Module 4: Container & DevOps",
    items: [
      "Containers & Docker",
      "Kubernetes Fundamentals",
      "CI/CD in Cloud",
      "DevOps & Cloud Engineering",
    ],
  },
  {
    title: "Module 5: Cloud Security & Operations",
    items: [
      "Cloud Security Best Practices",
      "Monitoring & Logging",
      "Cost Optimization in Cloud",
      "Disaster Recovery & Backup Strategy",
    ],
  },
  {
    title: "Module 6: Advanced Cloud Concepts",
    items: ["Cloud AI & Machine Learning", "Edge Computing & IoT in Cloud"],
  },
  { title: "Module 7: Final Project", items: ["Capstone Project & Deployment Review"] },
];
