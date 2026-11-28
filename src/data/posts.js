// Tipe blok: h2, p, code (lang, code), note. Tambah artikel baru cukup dengan menambah objek di sini.
export const posts = [
  {
    slug: "memulai-gitops-argocd",
    title: "Memulai GitOps: Memasang ArgoCD di Kubernetes",
    description: "Panduan memasang ArgoCD, membuka UI, dan membuat Application pertama dari repositori Git.",
    date: "2026-11-28", category: "DevOps", tags: ["kubernetes", "gitops", "argocd"],
    content: [
      { t: "p", text: "ArgoCD menjaga isi cluster Kubernetes tetap sama dengan manifest di Git. Anda butuh cluster yang berjalan dan kubectl yang sudah terhubung." },
      { t: "h2", text: "Memasang ArgoCD" },
      { t: "p", text: "Buat namespace, lalu terapkan manifest instalasi resmi." },
      { t: "code", lang: "bash", code: "kubectl create namespace argocd\nkubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml\nkubectl get pods -n argocd" },
      { t: "h2", text: "Membuka UI" },
      { t: "p", text: "Untuk belajar, port-forward sudah cukup. Untuk akses permanen gunakan Ingress." },
      { t: "code", lang: "bash", code: "kubectl port-forward svc/argocd-server -n argocd 8080:443" },
      { t: "note", text: "Sertifikat bawaan tidak tepercaya, jadi browser akan memberi peringatan." },
      { t: "h2", text: "Password awal" },
      { t: "code", lang: "bash", code: "kubectl -n argocd get secret argocd-initial-admin-secret -o jsonpath=\"{.data.password}\" | base64 -d" },
      { t: "p", text: "Ganti password setelah login pertama, lalu hapus Secret tersebut." },
      { t: "h2", text: "Application pertama" },
      { t: "p", text: "Ganti repoURL dan path dengan repositori milik Anda." },
      { t: "code", lang: "yaml", code: "apiVersion: argoproj.io/v1alpha1\nkind: Application\nmetadata:\n  name: contoh-app\n  namespace: argocd\nspec:\n  project: default\n  source:\n    repoURL: https://github.com/USERNAME/REPO.git\n    targetRevision: HEAD\n    path: manifests\n  destination:\n    server: https://kubernetes.default.svc\n    namespace: default\n  syncPolicy:\n    automated:\n      prune: true\n      selfHeal: true" },
      { t: "h2", text: "Referensi" },
      { t: "p", text: "Dokumentasi ArgoCD: https://argo-cd.readthedocs.io/en/stable/" },
    ],
  },
  {
    slug: "dasar-linux-untuk-cloud-engineer",
    title: "Dasar Linux untuk Cloud Engineer",
    description: "Perintah dasar Linux untuk mengelola server cloud: SSH, izin file, proses, dan log.",
    date: "2026-11-27", category: "Linux", tags: ["linux", "cli", "cloud"],
    content: [
      { t: "p", text: "Hampir semua server cloud berjalan di Linux. Berikut perintah dasar untuk masuk, memeriksa, dan memelihara server." },
      { t: "h2", text: "Masuk lewat SSH" },
      { t: "code", lang: "bash", code: "ssh -i ~/.ssh/id_ed25519 user@203.0.113.10" },
      { t: "note", text: "Alamat 203.0.113.10 adalah alamat contoh dokumentasi, bukan server nyata." },
      { t: "h2", text: "Izin file" },
      { t: "code", lang: "bash", code: "chmod 640 config.env\nchown deploy:deploy config.env" },
      { t: "h2", text: "Proses dan log" },
      { t: "code", lang: "bash", code: "systemctl status nginx\njournalctl -u nginx --since \"1 hour ago\"" },
    ],
  },
];
export const sortedPosts = () => [...posts].sort((a, b) => new Date(b.date) - new Date(a.date));
export const categories = () =>
  Object.entries(posts.reduce((a, p) => ({ ...a, [p.category]: (a[p.category] || 0) + 1 }), {}));
export const allTags = () => [...new Set(posts.flatMap((p) => p.tags))].sort();
export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
export const readingTime = (p) =>
  Math.max(1, Math.round(p.content.map((b) => b.text || b.code).join(" ").split(/\s+/).length / 200));
