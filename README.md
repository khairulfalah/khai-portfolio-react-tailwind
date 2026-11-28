# Khairul Falah — Portfolio & Technical Blog (React + Vite + Tailwind v4)

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # cek build produksi
```

- CV: taruh file di `public/cv/khairul-falah-cv.pdf`
- LinkedIn: buat file `.env` berisi `VITE_LINKEDIN_URL=https://www.linkedin.com/in/...`
- Artikel baru: tambah objek di `src/data/posts.js` (jangan lupa tambah URL-nya di `public/sitemap.xml`)
- Deploy Vercel: `vercel.json` sudah mengatur rewrite agar `/blog/...` tidak 404 saat di-refresh
