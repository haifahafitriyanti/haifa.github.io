// =============================================================================
// FILE INI ADALAH KOMPONEN UTAMA APLIKASI (App.tsx)
// Berisi seluruh layout halaman: Hero, About, Project, Contact, Footer, dan Modal CV.
//
// Untuk mengubah KONTEN (teks, link, skill, project, pengalaman kerja):
//   → Edit file: src/data.ts
//
// Untuk mengubah TAMPILAN section tertentu:
//   → Cari comment "SECTION:" di bawah ini dan edit bagian yang sesuai
//
// Untuk mengubah NAVIGASI:
//   → Edit file: src/components/Navbar.tsx
//
// Untuk mengubah KARTU PROJECT dan filter:
//   → Edit file: src/components/ProjectShowcase.tsx
// =============================================================================

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Instagram, 
  Mail, 
  FileText, 
  Sparkles, 
  CheckCircle2, 
  Calendar, 
  ChevronRight, 
  MessageSquare, 
  Send, 
  ArrowRight,
  Terminal,
  Settings,
  Briefcase,
  X,
  Languages,
  Check,
  SendHorizontal
} from 'lucide-react';
import { PortfolioData, Project } from './types';
import { INITIAL_PORTFOLIO_DATA } from './data';
import Navbar from './components/Navbar';
import ProjectShowcase from './components/ProjectShowcase';

interface InboxMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

export default function App() {
  // Local Portfolio State
  const [portfolio, setPortfolio] = useState<PortfolioData>(() => {
    const saved = localStorage.getItem('haifa_portfolio_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Make sure there are default images or fallback
        if (!parsed.avatarUrl) {
          parsed.avatarUrl = '/haifa-hafitriyanti.png';
        }
        return parsed;
      } catch (e) {
        console.error("Failed to load layout specs", e);
      }
    }
    return {
      ...INITIAL_PORTFOLIO_DATA,
      avatarUrl: '/haifa-hafitriyanti.png'
    };
  });

  // Client messages tray
  const [messages, setMessages] = useState<InboxMessage[]>(() => {
    const saved = localStorage.getItem('haifa_client_messages');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to load message history", e);
      }
    }
    return [];
  });

  // UI state controllers
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);

  // Contact form input
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  // Persists changes
  useEffect(() => {
    localStorage.setItem('haifa_portfolio_data', JSON.stringify(portfolio));
  }, [portfolio]);

  useEffect(() => {
    localStorage.setItem('haifa_client_messages', JSON.stringify(messages));
  }, [messages]);

  // Profile Image URL helper, fallback if avatar is blank
  const getAvatarSource = () => {
    if (portfolio.avatarUrl && portfolio.avatarUrl.trim() !== '') {
      return portfolio.avatarUrl;
    }
    return 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop';
  };

  // Pulse color status
  const getStatusColor = () => {
    switch (portfolio.status) {
      case 'Online': return 'bg-emerald-400';
      case 'Busy': return 'bg-amber-500';
      case 'Away': return 'bg-yellow-400';
      case 'Offline': return 'bg-rose-500';
    }
  };

  // Submit dynamic message
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) return;

    const newMsg: InboxMessage = {
      id: `msg-${Date.now()}`,
      name: contactName,
      email: contactEmail,
      subject: contactSubject || "General Collaboration",
      message: contactMessage,
      timestamp: new Date().toLocaleString('id-ID', { hour12: false })
    };

    setMessages(prev => [newMsg, ...prev]);
    setContactSuccess(true);

    // Reset fields
    setContactName('');
    setContactEmail('');
    setContactSubject('');
    setContactMessage('');

    setTimeout(() => setContactSuccess(false), 5000);
  };

  const deleteMessage = (id: string) => {
    setMessages(prev => prev.filter(m => m.id !== id));
  };

  const clearAllMessages = () => {
    if (window.confirm('Delete all messages in inbox?')) {
      setMessages([]);
    }
  };

  const unreadCount = messages.length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col relative selection:bg-teal-500 selection:text-slate-950">
      
      {/* GLOWING AMBIENT SPOTS (matches aesthetic reference) */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[450px] h-[450px] bg-emerald-500/5 rounded-full blur-[130px] pointer-events-none" />

      {/* FIXED NAVIGATION — edit teks menu di: src/components/Navbar.tsx */}
      <Navbar />

      {/* ====================================================================
          SECTION: HERO / HOME  (id="home")
          Konten: nama, bio, quote, status, foto profil, tombol CTA
          Untuk edit teks → src/data.ts (name, bio, aboutQuote, status)
          Untuk ganti foto → src/data.ts (avatarUrl) + letakkan file di /public
          Untuk edit tombol "Available for..." → cari teks di bawah ini
      ==================================================================== */}
      <section id="home" className="pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full min-h-[90vh]">
        
        {/* Left Side Content Info */}
        <div className="lg:col-span-7 space-y-8 z-10">
          
          {/* Quote Badge Card */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4.5 py-2.5 rounded-2xl glass-panel text-slate-200 border border-white/5 shadow-xl hover:border-teal-500/20 transition-all group"
          >
            <span className="text-xs shrink-0 flex items-center justify-center h-5 w-5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400">
              ✒️
            </span>
            <span className="text-xs font-mono font-medium tracking-wide group-hover:text-teal-300 transition-colors italic">
              "{portfolio.aboutQuote}"
            </span>
          </motion.div>

          <div className="space-y-4">
            <motion.h4
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-teal-400 font-mono font-bold tracking-widest text-sm uppercase flex items-center gap-2"
            >
              <Sparkles className="h-4 w-4 animate-spin-slow" />
              <span>Available for Freelance & Remote Work</span>
            </motion.h4>

            {/* Giant Title */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl sm:text-6xl font-display font-black tracking-tight text-white leading-[1.1]"
            >
              Hi I'm{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-400 to-indigo-400 drop-shadow-[0_0_15px_rgba(20,184,166,0.2)]">
                {portfolio.name}
              </span>
            </motion.h1>

            {/* Sub description */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed"
            >
              {portfolio.bio}
            </motion.p>
          </div>

          {/* Call to Actions (CTAs) */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              onClick={() => setIsCVModalOpen(true)}
              className="px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 font-bold hover:text-white hover:border-slate-700 hover:bg-slate-950 shadow-xl flex items-center gap-2.5 cursor-pointer transition-all active:scale-95"
            >
              <FileText className="h-4 w-4 text-teal-400" />
              <span>Download CV</span>
            </button>

            <button
              onClick={() => {
                const el = document.getElementById('project');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3.5 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-extrabold text-sm tracking-wide rounded-xl shadow-[0_4px_20px_rgba(20,184,166,0.3)] hover:shadow-[0_4px_25px_rgba(20,184,166,0.5)] transition-all flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <span>Explore My Projects</span>
              <ArrowRight className="h-4 w-4 text-slate-950 stroke-[3px]" />
            </button>
          </motion.div>

        </div>

        {/* Right Side Poster Photo Box (matches visual theme exactly) */}
        <div className="lg:col-span-5 flex justify-center z-10 w-full relative">
          
          {/* Neon Ring Background Aura */}
          <div className="absolute -inset-1.5 bg-gradient-to-r from-teal-500 to-indigo-500 rounded-[2rem] blur-2xl opacity-30 animate-pulse-slow" />

          {/* Master Glass Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative w-full max-w-[370px] glass-panel border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col gap-6"
          >
            {/* Header labels inside card */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display font-black text-white text-2xl tracking-tight uppercase">
                  {portfolio.name.split(' ')[0]} {portfolio.name.split(' ')[1] || ''}
                </h3>
                <p className="font-mono text-zinc-400 text-[11px] uppercase tracking-widest mt-0.5">
                  {portfolio.subTitle}
                </p>
              </div>
            </div>

            {/* Dynamic Portrait Image Container */}
            <div className="relative h-[320px] rounded-2xl overflow-hidden group border border-slate-800">
              <img
                src={getAvatarSource()}
                alt={portfolio.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 transition-all duration-700 ease-out"
              />
              
              {/* Subtle Blue/Cyan Color Filter tint */}
              <div className="absolute inset-0 bg-teal-950/20 mix-blend-color-dodge pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

              {/* Status Pill Box on top of image */}
              <div className="absolute bottom-4 left-4 p-3.5 glass-panel rounded-xl border border-white/10 flex items-center justify-between w-[calc(100%-2rem)] shadow-lg.">
                <div className="min-w-0">
                  <span className="text-[10px] font-mono font-medium text-slate-400 block tracking-tight">Active Handle</span>
                  <span className="text-[12px] font-semibold text-white truncate block">
                    @{portfolio.name.toLowerCase().replace(/\s+/g, '')}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 bg-slate-950/60 py-1.5 px-3 rounded-lg border border-white/5">
                  <span className={`h-2.5 w-2.5 rounded-full shrink-0 animate-ping relative ${getStatusColor()}`}>
                    <span className={`absolute inset-0 rounded-full h-full w-full ${getStatusColor()}`} />
                  </span>
                  <span className="text-[10px] font-mono font-bold tracking-wider text-slate-200">
                    {portfolio.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Custom Contact Link trigger */}
            <button
              onClick={() => {
                const el = document.getElementById('contact');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-black text-xs uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(20,184,166,0.2)] hover:shadow-[0_0_20px_rgba(20,184,166,0.4)]"
            >
              <MessageSquare className="h-4 w-4 fill-slate-950 text-slate-950" />
              <span>Contact Me</span>
            </button>
            
          </motion.div>

        </div>

      </section>

      {/* ====================================================================
          SECTION: ABOUT & SKILLS  (id="about")
          Konten: timeline pengalaman kerja + progress bar skill
          Untuk edit pengalaman → src/data.ts (workExperiences)
          Untuk edit skill & level → src/data.ts (skills)
      ==================================================================== */}
      <section id="about" className="py-24 px-6 md:px-12 bg-slate-950/50 border-y border-white/5 relative scroll-mt-10">
        <div className="absolute top-10 left-1/4 w-[350px] h-[350px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-16">
          
          {/* Header */}
          <div>
            <span className="text-teal-400 font-mono text-xs font-bold tracking-widest uppercase">
              01 // Professional Assets
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-white mt-2">
              About & Technical Competencies
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left side: Timeline Experience */}
            <div className="lg:col-span-6 space-y-8">
              <h3 className="font-display font-bold text-xl text-white flex items-center gap-2.5">
                <Briefcase className="h-5 w-5 text-teal-400" />
                <span>Working History</span>
              </h3>

              <div className="space-y-6 relative border-l border-slate-800 ml-4 pl-6 pt-2">
                {portfolio.workExperiences.map((exp, index) => (
                  <div key={index} className="relative group">
                    {/* Ring dot marker */}
                    <div className="absolute -left-[31px] top-1.5 h-4 w-4 rounded-full bg-slate-950 border-2 border-teal-400 group-hover:bg-teal-400 transition-colors" />
                    
                    <span className="text-[11px] font-mono font-semibold text-teal-400">
                      {exp.period}
                    </span>
                    <h4 className="font-display font-bold text-white text-base group-hover:text-teal-300 transition-colors">
                      {exp.role}
                    </h4>
                    <span className="text-xs text-slate-400 font-medium block">
                      {exp.company}
                    </span>
                    <p className="text-slate-400 text-xs mt-2 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side: Interactive Skills progress */}
            <div className="lg:col-span-6 space-y-8">
              <h3 className="font-display font-bold text-xl text-white flex items-center gap-2.5">
                <Terminal className="h-5 w-5 text-teal-400" />
                <span>Technical DNA</span>
              </h3>

              <div className="space-y-6">
                {portfolio.skills.map((category, idx) => (
                  <div key={idx} className="space-y-3.5 bg-slate-900/10 border border-slate-900 p-4.5 rounded-2xl">
                    <span className="text-xs font-mono font-bold tracking-wider text-slate-400 block uppercase">
                      {category.name}
                    </span>

                    <div className="space-y-3">
                      {category.skills.map((sk, sidx) => (
                        <div key={sidx} className="space-y-1">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-semibold text-slate-300">{sk.name}</span>
                            <span className="font-mono text-teal-400 text-[11px] font-bold">{sk.level}%</span>
                          </div>
                          
                          {/* Progress slider base */}
                          <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-white/5">
                            <motion.div 
                              initial={{ width: 0 }}
                              whileInView={{ width: `${sk.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full shadow-[0_0_10px_rgba(20,184,166,0.3)]"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ====================================================================
          SECTION: PROJECT SHOWCASE  (id="project")
          Konten: kartu project dengan filter tab per kategori
          Untuk tambah/edit/hapus project → src/data.ts (projects)
          Untuk edit tampilan kartu & modal → src/components/ProjectShowcase.tsx
      ==================================================================== */}
      <ProjectShowcase 
        projects={portfolio.projects}
      />

      {/* ====================================================================
          SECTION: CONTACT FORM  (id="contact")
          Konten: form pengiriman pesan — pesan tersimpan di localStorage
          Untuk edit teks header/deskripsi → ubah langsung di bawah ini
          Untuk edit placeholder input → cari atribut placeholder di bawah
      ==================================================================== */}
      <section id="contact" className="py-24 px-6 md:px-12 bg-slate-950/80 border-t border-white/5 scroll-mt-10 relative">
        <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-teal-500/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Header */}
          <div className="text-center space-y-3">
            <span className="text-teal-400 font-mono text-xs font-bold tracking-widest uppercase">
              Get in Touch
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-white">
              Let's Discuss Solutions
            </h2>
            <p className="text-slate-400 text-sm max-w-xl mx-auto leading-relaxed">
              Have any thoughts, professional roles, or engineering queries? Fill out this inquiry form, and it will be visible instantly in Haifa's Live Customizer inbox!
            </p>
          </div>

          <div className="glass-panel p-6 md:p-10 rounded-3xl border border-white/10 shadow-2xl relative">
            <form onSubmit={handleContactSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-300 font-semibold block">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Faris Prayoga"
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-all placeholder-slate-700 font-medium"
                    value={contactName}
                    onChange={e => setContactName(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-slate-300 font-semibold block">Your Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. buyer@example.com"
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-all placeholder-slate-700 font-medium"
                    value={contactEmail}
                    onChange={e => setContactEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-300 font-semibold block">Message Subject</label>
                <input
                  type="text"
                  placeholder="e.g. Hiring Full Stack Mobile & Web Developer Contract"
                  className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-all placeholder-slate-700 font-medium"
                  value={contactSubject}
                  onChange={e => setContactSubject(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-300 font-semibold block">Detailed Message *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell me more about your requirements..."
                  className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-all placeholder-slate-700 font-medium leading-relaxed"
                  value={contactMessage}
                  onChange={e => setContactMessage(e.target.value)}
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-3">
                <div className="text-[11px] text-zinc-500 italic flex items-center gap-1.5">
                  🛡️ SSL Secure client transport protocol. Saved immediately in Client Message Tab.
                </div>

                <button
                  type="submit"
                  className="px-6 py-3.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl shadow-[0_4px_20px_rgba(20,184,166,0.2)] hover:shadow-[0_4px_25px_rgba(20,184,166,0.4)] cursor-pointer flex items-center justify-center gap-2.5 transition-all self-end sm:self-auto active:scale-95"
                >
                  <span>Submit Message</span>
                  <SendHorizontal className="h-4.5 w-4.5 text-slate-950 stroke-[3.5px]" />
                </button>
              </div>

            </form>

            {/* Success Prompt notification */}
            <AnimatePresence>
              {contactSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="absolute inset-x-6 bottom-6 p-4 rounded-xl bg-teal-950 border border-teal-500 text-teal-300 flex items-center gap-3 shadow-xl"
                >
                  <CheckCircle2 className="h-5 w-5 text-teal-400 shrink-0" />
                  <div className="text-xs">
                    <span className="font-bold block">Pesan Terkirim dengan Sukses!</span>
                    <span>Pesan Anda telah berhasil tercatat dalam sistem transit kami. Haifa akan segera meninjau detail penawaran kerja sama Anda.</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* ====================================================================
          SECTION: FOOTER
          Konten: logo, ikon sosmed, copyright
          Link sosmed diambil otomatis dari src/data.ts (socials)
          Untuk edit teks copyright → ubah langsung di bawah ini
      ==================================================================== */}
      <footer className="py-12 px-6 border-t border-white/5 bg-slate-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-teal-500 flex items-center justify-center font-display font-bold text-slate-950">
              H
            </div>
            <span className="font-display font-extrabold text-white text-base">
              {portfolio.name}
            </span>
          </div>

          <div className="flex items-center gap-5 text-sm text-slate-500">
            <a href={portfolio.socials.github} target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">
              <Github className="h-4.5 w-4.5" />
            </a>
            <a href={portfolio.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">
              <Linkedin className="h-4.5 w-4.5" />
            </a>
            <a href={portfolio.socials.instagram} target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">
              <Instagram className="h-4.5 w-4.5" />
            </a>
            <a href={`mailto:${portfolio.socials.email}`} className="hover:text-teal-400 transition-colors">
              <Mail className="h-4.5 w-4.5" />
            </a>
          </div>

          <p className="text-slate-600 text-xs text-center md:text-right">
            © {new Date().getFullYear()} {portfolio.name}. All Rights Reservable. Crafted with premium design guidelines.
          </p>
        </div>
      </footer>

      {/* ====================================================================
          MODAL: CV / RESUME
          Muncul saat tombol "Download CV" di hero diklik.
          Konten CV diambil otomatis dari src/data.ts
          (name, title, bio, workExperiences, skills, projects, socials)
          Untuk edit tampilan CV → cari "cv-print-area" di bawah ini
      ==================================================================== */}
      <AnimatePresence>
        {isCVModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Dark back overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCVModalOpen(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            {/* Resume Sheet */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl bg-white text-slate-900 rounded-2xl overflow-hidden shadow-2xl z-10 p-6 md:p-10 max-h-[90vh] overflow-y-auto no-scrollbar"
            >
              <button
                type="button"
                onClick={() => setIsCVModalOpen(false)}
                className="absolute top-4 right-4 h-8 w-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer transition-colors"
                title="Tutup Modal"
              >
                <X className="h-4 w-4" />
              </button>

              <div id="cv-print-area" className="space-y-6">
                
                {/* Header sheet */}
                <div className="border-b-2 border-slate-900 pb-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h2 className="font-display font-black text-3xl tracking-tight text-slate-900 uppercase">
                      {portfolio.name}
                    </h2>
                    <p className="font-mono text-teal-600 text-xs font-bold tracking-widest uppercase mt-0.5">
                      {portfolio.title}
                    </p>
                  </div>
                  <div className="text-right text-xs text-slate-500 space-y-0.5 font-medium">
                    <p>Email: {portfolio.socials.email}</p>
                    <p>Hub: {portfolio.socials.github}</p>
                    <p>LinkedIn: {portfolio.socials.linkedin}</p>
                  </div>
                </div>

                {/* Profile short sentence */}
                <div className="space-y-1.5">
                  <h3 className="text-xs font-bold font-mono tracking-widest text-slate-400 uppercase">
                    Professional Summary
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-700">
                    {portfolio.bio}
                  </p>
                </div>

                {/* Work Experiences */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold font-mono tracking-widest text-slate-400 uppercase border-b border-slate-200 pb-1">
                    Employment History
                  </h3>
                  <div className="space-y-4">
                    {portfolio.workExperiences.map((xp, index) => (
                      <div key={index} className="text-xs">
                        <div className="flex justify-between font-bold text-slate-900">
                          <span>{xp.role}</span>
                          <span className="font-mono text-zinc-500">{xp.period}</span>
                        </div>
                        <div className="text-slate-500 italic font-medium">{xp.company}</div>
                        <p className="text-slate-600 mt-1 leading-relaxed">{xp.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Core Skills Summary */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold font-mono tracking-widest text-slate-400 uppercase border-b border-slate-200 pb-1">
                    Core Technical Assets
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {portfolio.skills.map((cat, idx) => (
                      <div key={idx} className="text-xs">
                        <span className="font-bold text-slate-900 block mb-1">{cat.name}</span>
                        <div className="flex flex-wrap gap-1">
                          {cat.skills.map((sk, sidx) => (
                            <span key={sidx} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 font-mono">
                              {sk.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Highlighted Project Achievements */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold font-mono tracking-widest text-slate-400 uppercase border-b border-slate-200 pb-1">
                    Highlighted Projects
                  </h3>
                  <div className="space-y-3">
                    {portfolio.projects.slice(0, 2).map((p) => (
                      <div key={p.id} className="text-xs">
                        <div className="font-bold text-slate-900 flex justify-between">
                          <span>{p.title}</span>
                          <span className="font-mono text-zinc-500 font-medium">{p.timeline}</span>
                        </div>
                        <p className="text-slate-600 leading-relaxed mt-0.5">{p.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Printing Controls */}
              <div className="flex justify-end gap-3 pt-5 mt-6 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsCVModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold cursor-pointer"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-5 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold cursor-pointer transition-all flex items-center gap-1.5"
                >
                  Print CV Document
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
