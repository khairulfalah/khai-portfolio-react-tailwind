export const cn = (...c) => c.filter(Boolean).join(" ");
export const fmt = (d) =>
  new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
