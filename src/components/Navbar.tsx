// =============================================================================
// KOMPONEN: Navbar
// Navigasi fixed di bagian atas halaman.
//
// Untuk mengubah item menu: edit array di bagian "Links" di bawah.
// Setiap tombol melakukan scroll ke section berdasarkan id elemen HTML-nya.
// ID section yang tersedia: "home" | "about" | "project" | "contact"
// =============================================================================

import { motion } from 'motion/react';
import { Settings, Sparkles, MessageSquareCode } from 'lucide-react';

export default function Navbar() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 py-4 px-6 md:px-12 bg-slate-950/70 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* ----------------------------------------------------------------
            LOGO / BRAND
            Huruf "H" dan teks "Portofolio" — klik untuk scroll ke atas.
            Untuk ganti huruf/nama: ubah teks di dalam dua elemen di bawah.
        ---------------------------------------------------------------- */}
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="h-12 w-12 rounded-lg bg-teal-500 flex items-center justify-center font-display font-bold text-slate-950 shadow-[0_0_15px_rgba(20,184,166,0.5)] transition-all duration-300 group-hover:scale-105">
            Haifa
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-white group-hover:text-teal-400 transition-colors">
            Portofolio
          </span>
        </div>

        {/* ----------------------------------------------------------------
            MENU NAVIGASI (hanya tampil di layar md ke atas)
            Untuk menambah/hapus item menu: tambah/hapus blok <button> di sini.
            Pastikan id yang ditulis di scrollToSection('...') sesuai dengan
            id section di App.tsx, contoh: <section id="about">
        ---------------------------------------------------------------- */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <button 
            type="button"
            onClick={() => scrollToSection('home')} 
            className="hover:text-teal-400 transition-colors cursor-pointer text-left"
          >
            Home
          </button>
          <button 
            type="button"
            onClick={() => scrollToSection('about')} 
            className="hover:text-teal-400 transition-colors cursor-pointer text-left"
          >
            About
          </button>
          <button 
            type="button"
            onClick={() => scrollToSection('project')} 
            className="hover:text-teal-400 transition-colors cursor-pointer text-left"
          >
            Project
          </button>
          <button 
            type="button"
            onClick={() => scrollToSection('contact')} 
            className="hover:text-teal-400 transition-colors cursor-pointer text-left"
          >
            Contact
          </button>
        </div>

        {/* ----------------------------------------------------------------
            TOMBOL CTA KANAN ATAS
            Untuk ganti teks tombol: ubah teks "Hubungi Saya" di bawah.
            Saat diklik akan scroll ke section Contact.
        ---------------------------------------------------------------- */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="px-4 py-2 rounded-full text-xs font-semibold bg-teal-500 hover:bg-teal-400 text-slate-950 flex items-center gap-2 cursor-pointer transition-all shadow-[0_0_10px_rgba(20,184,166,0.3)] animate-pulse-slow"
          >
            <span>Hubungi Saya</span>
          </button>
        </div>

      </div>
    </nav>
  );
}
