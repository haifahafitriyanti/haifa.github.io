import { PortfolioData } from './types';

// =============================================================================
// FILE INI ADALAH PUSAT DATA PORTFOLIO
// Semua konten yang tampil di website diatur dari sini.
// Tidak perlu menyentuh file lain untuk mengubah teks, link, atau data.
// =============================================================================

export const INITIAL_PORTFOLIO_DATA: PortfolioData = {

  // ---------------------------------------------------------------------------
  // IDENTITAS UTAMA
  // Nama, judul profesi, dan subjudul yang tampil di hero card kanan
  // ---------------------------------------------------------------------------
  name: "Haifa Hafitriyanti",
  title: "Full Stack Web Developer & UI/UX Designer",
  subTitle: "Web Developer",

  // ---------------------------------------------------------------------------
  // BIO & QUOTE
  // bio    → paragraf deskripsi diri di hero section dan CV modal
  // aboutQuote → kutipan kecil yang tampil di badge atas hero
  // ---------------------------------------------------------------------------
  bio: "A passionate application and web developer dedicated to crafting modern, high-performance digital experiences through innovative and user-friendly solutions. Expert in building responsive frontend architectures and solid backends.",
  aboutQuote: "Avoid or just undertake it",

  // ---------------------------------------------------------------------------
  // FOTO PROFIL
  // Letakkan file gambar di folder /public, lalu tulis nama filenya di sini.
  // Contoh: avatarUrl: "/foto-baru.jpg"
  // ---------------------------------------------------------------------------
  avatarUrl: "/haifa-hafitriyanti.png",

  // ---------------------------------------------------------------------------
  // STATUS ONLINE
  // Pilihan: "Online" | "Busy" | "Away" | "Offline"
  // Ditampilkan sebagai indikator warna di hero card
  // ---------------------------------------------------------------------------
  status: "Online",

  // ---------------------------------------------------------------------------
  // LINK SOSIAL MEDIA
  // Ganti URL sesuai akun yang benar
  // ---------------------------------------------------------------------------
  socials: {
    github: "https://github.com/haifahafitriyanti",
    linkedin: "https://linkedin.com/in/haifahafitriyanti",
    instagram: "https://instagram.com/haifahafitriyanti",
    email: "haifa.hafitriyanti@example.com",
    telegram: "https://t.me/haifahafitriyanti"
  },

  // ---------------------------------------------------------------------------
  // KEAHLIAN / SKILLS
  // Dibagi per kategori. Setiap skill punya "name" dan "level" (0–100).
  // Level menentukan panjang progress bar yang ditampilkan di section About.
  // Untuk menambah kategori baru: tambahkan objek { name, skills: [...] }
  // ---------------------------------------------------------------------------
  skills: [
    {
      name: "Frontend Development",
      skills: [
        { name: "React / React Native", level: 90 },
        { name: "TypeScript", level: 85 },
        { name: "Tailwind CSS", level: 95 },
        { name: "Next.js", level: 80 }
      ]
    },
    {
      name: "Backend & Database",
      skills: [
        { name: "Node.js (Express)", level: 85 },
        { name: "PostgreSQL & Prisma", level: 78 },
        { name: "MongoDB", level: 80 },
        { name: "RESTful APIs", level: 90 }
      ]
    },
    {
      name: "Design & Tools",
      skills: [
        { name: "Figma (UI/UX Case)", level: 88 },
        { name: "Git & GitHub", level: 85 },
        { name: "Rive Animations", level: 70 },
        { name: "Vercel / Cloudflare", level: 80 }
      ]
    }
  ],

  // ---------------------------------------------------------------------------
  // DAFTAR PROJECT
  // Setiap project akan tampil sebagai kartu di section "Project Showcase".
  //
  // Field yang tersedia:
  //   id          → ID unik, bebas diisi string apapun (tidak tampil di UI)
  //   title       → Nama project
  //   description → Deskripsi singkat project
  //   category    → Salah satu dari: "web" | "mobile" | "design" | "ai"
  //   imageUrl    → URL gambar thumbnail (bisa Unsplash, atau file di /public)
  //   technologies→ Array teknologi yang dipakai
  //   liveUrl     → Link demo/live app (opsional)
  //   githubUrl   → Link repo GitHub (opsional)
  //   featured    → true = project utama, false = project biasa
  //   timeline    → Periode pengerjaan, contoh: "Q1 2026"
  //   highlights  → Array poin pencapaian, tampil di modal detail project
  //
  // Untuk menambah project baru: copy salah satu blok di bawah,
  // tempel setelah koma terakhir, dan ganti semua isinya.
  // ---------------------------------------------------------------------------
  projects: [
    // --- PROJECT 1 ---
    {
      id: "proj-1",
      title: "NusaGrow - Smart Agriculture Dashboard",
      description: "An innovative IoT dashboard built for Indonesian farmers to monitor soil moisture, temperature, and automated fertilizer systems in real time. Features sleek charting and remote relays control.",
      category: "web",
      imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=600&auto=format&fit=crop",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Recharts", "Node.js", "MQTT"],
      liveUrl: "https://nusagrow.haifahafitriyanti.dev",
      githubUrl: "https://github.com/haifahafitriyanti/nusagrow-dashboard",
      featured: true,
      timeline: "Q1 2026",
      highlights: [
        "Reduced water consumption for test crop trials by 34% using predictive irrigation scheduler.",
        "Engineered live data pipelines via MQTT WebSocket brokers with minimal latency (<120ms).",
        "Configured custom dark-mode analytical charts styled with glowing gradient indicators."
      ]
    },

    // --- PROJECT 2 ---
    {
      id: "proj-2",
      title: "BatikMart - Cultural E-Commerce Hub",
      description: "A specialized native-like mobile marketplace targeting authentic Indonesian Batik small-to-medium enterprises. Supports secure digital payment integrations, localized shipping rates API, and virtual try-on filters.",
      category: "mobile",
      imageUrl: "https://images.unsplash.com/photo-1524295928322-374325f98b6a?q=80&w=600&auto=format&fit=crop",
      technologies: ["React Native", "Expo", "Redux Toolkit", "Prisma", "Express", "Midtrans Payment"],
      liveUrl: "https://batikmart.dev",
      githubUrl: "https://github.com/haifahafitriyanti/batikmart-mobile",
      featured: true,
      timeline: "Q3 2025",
      highlights: [
        "Successfully integrated Midtrans Snap API supporting e-wallets, virtual accounts, and QRIS payments.",
        "Implemented secure offline local shopping cart cache synchronized instantly upon user logins.",
        "Added real-time shipping rate calculator querying Indonesian state-owned logistics providers."
      ]
    },

    // --- PROJECT 3 ---
    {
      id: "proj-3",
      title: "AuraMind - AI-Powered Journaling Companion",
      description: "A mental wellness logging workspace integrating Gemini LLMs to offer constructive sentiment feedback, weekly emotion analytics, and custom-drafted stress relief activities.",
      category: "ai",
      imageUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop",
      technologies: ["Next.js", "Gemini API", "Tailwind CSS", "MongoDB", "Framer Motion"],
      liveUrl: "https://auramind.haifahafitriyanti.tech",
      githubUrl: "https://github.com/haifahafitriyanti/auramind-ai",
      featured: true,
      timeline: "Q4 2025",
      highlights: [
        "Prompt-engineered dynamic conversation trees maintaining strict guidelines on user safety boundaries.",
        "Utilized vector embeddings to group historical moods and correlate with external parameters (weather, productivity).",
        "Featured a micro-animating breath guide adjusting seamlessly based on generated emotional scores."
      ]
    },

    // --- PROJECT 4 ---
    {
      id: "proj-4",
      title: "Zenith - Sleek Neumorphic Iconography System",
      description: "A curated digital asset pack with custom-designed vector assets and neumorphic component guidelines for modern full-stack creative web templates.",
      category: "design",
      imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop",
      technologies: ["Figma", "Illustrator", "SVG", "Tailwind styling", "React Components"],
      liveUrl: "https://figma.com/@haifahafitriyanti/zenith",
      githubUrl: "https://github.com/haifahafitriyanti/zenith-design-system",
      featured: false,
      timeline: "Q2 2025",
      highlights: [
        "Downloaded over 4,500+ times across global Figma community forums.",
        "Contains 150+ robust handcrafted vectors perfect for minimalist dark portfolios.",
        "Coded ready-to-copy JSX vector react-icons with inline gradient controls."
      ]
    }
  ],

  // ---------------------------------------------------------------------------
  // PENGALAMAN KERJA / WORK EXPERIENCE
  // Ditampilkan sebagai timeline di section About.
  //
  // Field:
  //   role        → Nama posisi/jabatan
  //   company     → Nama perusahaan
  //   period      → Rentang waktu, contoh: "2025 - Present"
  //   description → Deskripsi singkat tanggung jawab dan pencapaian
  //
  // Urutan tampil dari atas ke bawah sesuai urutan array di sini.
  // ---------------------------------------------------------------------------
  workExperiences: [
    {
      role: "Lead Frontend Engineer",
      company: "RuangDigital Nusantara",
      period: "2025 - Present",
      description: "Driving the development of premium high-traffic Indonesian e-commerce platforms and modern dashboards. Redesigned core system interfaces raising customer satisfaction indices by 28% while leading visual component libraries standardizations."
    },
    {
      role: "Full Stack Developer Developer Intern",
      company: "Semesta Tech Labs",
      period: "2024 (6 Months)",
      description: "Collaborated with agile design and backend leads to deliver reliable stateful microservices using Node.js and Next.js. Authored clean automated test suites maintaining unit test code coverage consistently over 85%."
    }
  ]
};
