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
  "Cloud Engineering": [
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
  "DevOps & Containerization": [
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
      "Managed daily store operations end to end",
      "Coordinated staff and scheduling across shifts",
      "Controlled inventory and stock accuracy",
      "Resolved operational device issues to keep services running",
      "Maintained system and equipment availability",
      "Improved operational efficiency through structured problem solving",
    ],
  },
  {
    title: "IT Support / Hardware Technician",
    org: "PT Platinum Computer",
    period: "Nov 2019 – Feb 2021",
    points: [
      "Diagnosed and resolved PC and laptop hardware faults",
      "Installed and configured Windows, drivers, and software",
      "Performed hardware repair and preventive maintenance",
      "Managed hardware stock and spare parts",
      "Verified and distributed devices to users",
      "Wrote technical documentation for repeatable fixes",
    ],
  },
  {
    title: "Freelance Network Engineer & System Administrator",
    org: "Freelance",
    period: "2018 – 2021",
    points: [
      "Configured routers and switches",
      "Maintained LAN infrastructure",
      "Troubleshot network issues",
      "Deployed VPS and configured cloud servers",
      "Hosted applications",
      "Monitored performance and availability",
    ],
  },
];

// Isi "repo" dengan URL GitHub setiap proyek, contoh: "https://github.com/khairulfalah/nama-repo".
// Tombol Repository otomatis muncul jika "repo" terisi.
export const projects = [
  {
    title: "Network Infrastructure Lab",
    desc: "Simulasi infrastruktur jaringan virtual menggunakan VirtualBox.",
    repo: "",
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
    repo: "",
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
    desc: "cloud engineering di AWS dan Linux: virtual machine, storage, IAM, dan jaringan.",
    repo: "",
    tech: ["Linux", "AWS", "Virtual Machines", "Cloud Storage", "IAM", "Networking"],
  },
  {
    title: "Containerization & Deployment Lab",
    desc: "Docker, Kubernetes, dan deployment aplikasi, lengkap dengan dokumentasi langkahnya.",
    repo: "",
    tech: ["Docker", "Kubernetes", "Git", "CI/CD"],
  },
  {
    title: "Cloud Monitoring & Operations",
    desc: "monitoring, logging, backup, keamanan, dan pemeliharaan infrastruktur.",
    repo: "",
    tech: ["Monitoring", "Logging", "Backup", "Security"],
  },
];

export const certs = [
  { title: "CCNAv7: Introduction to Networks", org: "Cisco Networking Academy", year: "2023" },
  { title: "Network Security", org: "Cisco Networking Academy", year: "2024" },
  { title: "Belajar Dasar Cloud dan Gen AI di AWS", org: "Dicoding Indonesia", year: "2025" },
  { title: "Sertifikat Kompetensi Analis Program", org: "BNSP", year: "2024" },
];
