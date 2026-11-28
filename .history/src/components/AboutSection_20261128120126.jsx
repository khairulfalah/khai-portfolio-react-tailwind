import { SectionTitle } from "./SectionTitle";

const focus = [
  "IT Support & IT Infrastructure", "System Administration", "Network Engineering", "Cloud Engineering & Operations",
  "DevOps & Infrastructure Automation", "Containerization & Orchestration",
];

export const AboutSection = () => (
  <section id="about" className="mx-auto max-w-6xl px-5 py-14">
    <SectionTitle>About</SectionTitle>
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-4 leading-7 text-muted-foreground">
        <p>Sejak 2018 saya bekerja langsung dengan perangkat, jaringan, dan server: IT support dan hardware, konfigurasi router dan switch, deployment VPS, serta hosting aplikasi. Saya lulusan Bachelor of Information Technology dari Universitas Bina Sarana Informatika (IPK 3.77 / 4.00, lulus 2025).</p>
        <p>Dari troubleshooting perangkat dan jaringan, saya melangkah ke Cloud Operations dan DevOps Tools didalam proyek yang saya sering gunakan: AWS, Linux, Docker, Kubernetes, CI/CD, dan Infrastructure as Code.</p>
        <p>Yang saya bawa ke tim: pola pikir troubleshooting, fokus pada keandalan infrastruktur, dokumentasi teknis yang rapi, kerja sama tim, dan kebiasaan belajar terus-menerus.</p>
      </div>
      <div className="rounded-2xl border border-border bg-card p-5">
        <h3 className="font-semibold">Fokus profesional</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {focus.map((x) => <li key={x} className="rounded-md bg-background px-2 py-1 font-mono text-xs text-muted-foreground">{x}</li>)}
        </ul>
        <h3 className="mt-6 font-semibold">Pendidikan</h3>
        <p className="mt-1 text-sm text-muted-foreground">Bachelor of Information Technology, Universitas Bina Sarana Informatika · IPK 3.77 / 4.00 · 2025</p>
      </div>
    </div>
  </section>
);
