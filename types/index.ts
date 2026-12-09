export type Experience = {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string; // isi "Sekarang" kalau masih berjalan
  bullets: string[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  tags: string[];
  image: string; // contoh: "/projects/kos-dashboard.png"
  links: { label: string; url: string }[];
};