// =============================================================================
// KOMPONEN: ProjectShowcase
// Section "Project Showcase" — menampilkan kartu-kartu project dengan filter tab.
//
// DATA project diambil dari: src/data.ts → field "projects"
// TIPE data project ada di: src/types.ts → interface Project
// =============================================================================

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { 
  ExternalLink, 
  Github, 
  Plus, 
  Trash2, 
  Sparkles, 
  FolderGit2, 
  Briefcase, 
  X, 
  Calendar, 
  CheckCircle2, 
  Layers 
} from 'lucide-react';

interface ProjectShowcaseProps {
  projects: Project[];
}

export default function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'web' | 'mobile' | 'design' | 'ai'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Filter project berdasarkan tab yang aktif
  // Kategori tersedia: "web" | "mobile" | "design" | "ai"
  // Tambah/hapus kategori di src/data.ts → field "category" setiap project
  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  return (
    <section id="project" className="py-24 px-6 md:px-12 max-w-7xl mx-auto scroll-mt-10">
      
      {/* ----------------------------------------------------------------
          HEADER SECTION
          Ubah teks judul dan deskripsi di bawah ini jika perlu
      ---------------------------------------------------------------- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2 text-teal-400 font-mono text-sm uppercase tracking-widest">
            <FolderGit2 className="h-4 w-4 animate-pulse" />
            <span>Showcase Portofolio</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-white">
            Project Showcase
          </h2>
          <p className="text-slate-400 mt-3 max-w-2xl leading-relaxed">
            Menampilkan karya-karya terbaik, produk digital, dan sistem aplikasi yang telah saya kembangkan. Silakan gunakan tab filter untuk melihat berdasarkan bidang keahlian.
          </p>
        </div>
      </div>

      {/* ----------------------------------------------------------------
          TAB FILTER
          Untuk menambah tab baru: tambahkan objek { key, label } di array,
          lalu pastikan ada project dengan category yang sama di src/data.ts
      ---------------------------------------------------------------- */}
      <div className="flex flex-wrap items-center gap-2 border-b border-white/5 pb-4 mb-8">
        {[
          { key: 'all', label: 'Semua Bidang' },
          { key: 'web', label: 'Web Applications' },
          { key: 'mobile', label: 'Mobile UX' },
          { key: 'ai', label: 'AI Models & LLMs' },
          { key: 'design', label: 'Designs & Systems' }
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key as any)}
            className={`relative px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-all duration-300 ${
              activeTab === tab.key 
                ? 'text-slate-950 font-bold bg-teal-400 shadow-[0_0_15px_rgba(45,212,191,0.3)]'
                : 'text-slate-400 hover:text-white bg-slate-900/40 hover:bg-slate-900/90'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ----------------------------------------------------------------
          GRID KARTU PROJECT
          Setiap kartu menampilkan: thumbnail, kategori, timeline,
          judul, deskripsi singkat, tech stack, dan tombol detail.
          Semua data berasal dari src/data.ts → field "projects"
      ---------------------------------------------------------------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.length === 0 ? (
          <div className="col-span-full text-center py-16 bg-slate-900/20 border border-slate-900 rounded-2xl">
            <Layers className="h-12 w-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 font-semibold font-display">No Showcase Projects Found</p>
            <p className="text-xs text-slate-500 mt-1">Try toggling to other parameters or create a new showcase!</p>
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group glass-panel rounded-2xl overflow-hidden flex flex-col h-full hover:scale-[1.02] hover:-translate-y-1 hover:border-teal-500/30 transition-all duration-300 shadow-[0_4px_25px-slate-950]"
              >
                {/* Thumbnail — imageUrl diambil dari src/data.ts */}
                <div className="h-48 w-full overflow-hidden relative">
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  {/* Badge kategori — otomatis dari field "category" */}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-slate-950/80 backdrop-blur text-[10px] font-mono tracking-widest text-teal-400 font-bold uppercase border border-slate-800">
                    {p.category}
                  </span>
                </div>

                {/* Konten kartu */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Timeline — dari field "timeline" di src/data.ts */}
                    <span className="text-[11px] font-mono font-medium text-slate-500 flex items-center gap-1 mb-2">
                      <Calendar className="h-3 w-3" />
                      <span>{p.timeline}</span>
                    </span>
                    <h3 className="font-display font-bold text-white text-lg leading-snug group-hover:text-teal-400 transition-colors mb-2">
                      {p.title}
                    </h3>
                    <p className="text-slate-400 text-xs leading-relaxed line-clamp-3">
                      {p.description}
                    </p>
                  </div>

                  <div className="mt-5 space-y-4">
                    {/* Tech stack — dari field "technologies" di src/data.ts, max 4 tampil */}
                    <div className="flex flex-wrap gap-1.5">
                      {p.technologies.slice(0, 4).map((tech, idx) => (
                        <span key={idx} className="bg-slate-900 border border-slate-800 text-slate-400 text-[10px] px-2 py-0.5 rounded font-mono">
                          {tech}
                        </span>
                      ))}
                      {p.technologies.length > 4 && (
                        <span className="bg-slate-950 border border-slate-900 text-slate-500 text-[9px] px-1.5 py-0.5 rounded font-mono font-bold">
                          +{p.technologies.length - 4} more
                        </span>
                      )}
                    </div>

                    {/* Tombol buka modal detail */}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(p)}
                      className="w-full text-center py-2 rounded-xl text-teal-400 hover:text-white text-xs font-semibold bg-teal-500/5 hover:bg-teal-500/10 border border-teal-500/10 hover:border-teal-500/30 transition-all cursor-pointer block"
                    >
                      Examine Project Details →
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>

      {/* ----------------------------------------------------------------
          MODAL DETAIL PROJECT
          Muncul saat tombol "Examine Project Details" diklik.
          Menampilkan: judul, deskripsi lengkap, gambar, highlights,
          full tech stack, tombol GitHub dan Live URL.
          Semua data dari src/data.ts → field "projects"
      ---------------------------------------------------------------- */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay gelap, klik untuk tutup */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            {/* Panel modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl bg-slate-950 border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-10 p-5 md:p-7 max-h-[90vh] overflow-y-auto no-scrollbar"
            >
              {/* Header modal */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-teal-400 font-bold uppercase py-0.5 px-2 bg-teal-950/50 rounded border border-teal-500/20">
                    {selectedProject.category}
                  </span>
                  <span className="text-xs text-slate-500 font-mono ml-3">{selectedProject.timeline}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="h-8 w-8 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <h3 className="font-display text-2xl md:text-3xl font-black text-white leading-tight mb-3">
                {selectedProject.title}
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              {/* Gambar banner — dari field "imageUrl" */}
              <div className="h-44 md:h-60 rounded-xl overflow-hidden mb-6 border border-white/5">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Highlights — dari field "highlights" di src/data.ts */}
              {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                <div className="space-y-3 mb-6">
                  <h4 className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-teal-400" />
                    <span>Project Achievements & Metrics</span>
                  </h4>
                  <div className="space-y-2 pl-1">
                    {selectedProject.highlights.map((point, index) => (
                      <div key={index} className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed">
                        <span className="h-1.5 w-1.5 rounded-full bg-teal-400 mt-1.5 shrink-0" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Full tech stack */}
              <div className="mb-6">
                <h4 className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase mb-3">
                  Applied Tech Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.technologies.map((t, idx) => (
                    <span key={idx} className="bg-slate-900 border border-slate-800 text-slate-300 font-mono text-xs px-2.5 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tombol aksi — dari field "githubUrl" dan "liveUrl" di src/data.ts */}
              <div className="flex flex-wrap gap-3 pt-5 border-t border-white/5">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Github className="h-4 w-4" />
                    <span>Source Code</span>
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Launch App</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
