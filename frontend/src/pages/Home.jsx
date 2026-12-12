import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Shield, CheckCircle2, MapPin, Camera, Cpu } from 'lucide-react';
import Navbar from '../components/ui/Navbar';

const Home = () => {
  return (
    <div className="min-h-screen glass-bg text-slate-100 font-sans overflow-x-hidden">
      <Navbar />

      {/* Subtle Ambient Aurora & Architectural Grid */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute inset-0 bg-grid-overlay" />
        <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-blue-600/20 blur-[110px] animate-aurora" />
        <div className="absolute top-20 -right-24 w-[26rem] h-[26rem] rounded-full bg-emerald-500/15 blur-[110px] animate-aurora-alt" />
      </div>

      {/* Screen 1: Hero */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 pt-28 pb-20 lg:pt-32 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column */}
          <div className="lg:col-span-6 animate-reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-blue-300">
                CIVORA · MUNICIPAL TRIAGE
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.06] tracking-[-0.03em] mb-6">
              Report civic issues. Route them to the right crew.
            </h1>

            <p className="text-slate-300 text-lg leading-relaxed max-w-xl mb-8">
              Snap a pothole, garbage dump, water leak, or broken streetlight. Civora classifies the
              report from photo and text, checks for nearby duplicates, and dispatches it to the
              responsible department.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-10">
              <Link
                to="/signup"
                className="btn-blue-primary px-6 py-3 rounded-lg font-semibold text-sm inline-flex items-center gap-2 group"
              >
                Report an issue
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                to="/features"
                className="btn-glass-secondary px-6 py-3 rounded-lg font-semibold text-sm inline-flex items-center gap-2"
              >
                See how it works
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10 max-w-lg">
              <div>
                <p className="font-mono text-xs text-slate-400 uppercase">Categories</p>
                <p className="text-lg font-bold text-white mt-1 tabular-nums">5 AI classes</p>
              </div>
              <div>
                <p className="font-mono text-xs text-slate-400 uppercase">Detection</p>
                <p className="text-lg font-bold text-blue-400 mt-1 tabular-nums">Image + Text</p>
              </div>
              <div>
                <p className="font-mono text-xs text-slate-400 uppercase">Updates</p>
                <p className="text-lg font-bold text-emerald-400 mt-1 tabular-nums">Live status</p>
              </div>
            </div>
          </div>

          {/* Right column: Glass-framed city photo + live triage UI */}
          <div className="lg:col-span-6 animate-reveal-delay-1">
            <div className="glass-panel rounded-2xl overflow-hidden">
              <div className="group overflow-hidden bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80"
                  alt="Urban street intersection"
                  className="w-full h-[300px] sm:h-[340px] object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              {/* Live software triage strip */}
              <div className="p-5 sm:p-6 border-t border-white/10">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-mono text-xs text-slate-400">REPORT #CV-2048</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
                    DISPATCHED
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-sm">
                  <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                    <p className="font-mono text-[11px] text-slate-400 uppercase">Detected</p>
                    <p className="font-semibold text-white mt-1">Pothole</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                    <p className="font-mono text-[11px] text-slate-400 uppercase">Priority</p>
                    <p className="font-semibold text-blue-300 mt-1">High</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                    <p className="font-mono text-[11px] text-slate-400 uppercase">Assigned</p>
                    <p className="font-semibold text-emerald-300 mt-1">Roads Dept.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Screen 2: Access Your Portal */}
      <section className="relative z-10 border-t border-white/10 bg-[#070c14]/70 backdrop-blur-md py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-blue-400 mb-2">
                PORTAL ACCESS
              </p>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Choose your workspace
              </h2>
            </div>
            <p className="text-slate-400 text-sm max-w-md">
              Separate views for residents submitting reports and municipal teams resolving them.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Link
              to="/login"
              className="glass-card rounded-2xl p-8 flex flex-col justify-between group"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center mb-6">
                  <Users size={22} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Citizen Portal</h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  Submit photo reports with GPS location, upvote existing neighborhood issues, and
                  follow status changes until resolution.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400">
                Sign in as citizen
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>

            <Link
              to="/login?type=admin"
              className="glass-card rounded-2xl p-8 flex flex-col justify-between group"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-6">
                  <Shield size={22} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Authority Portal</h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  Review prioritized queues, assign reports to municipal departments, and update
                  resolution statuses in real time.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400">
                Sign in as authority
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          </div>

          {/* Workflow strip */}
          <div className="grid md:grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/10">
            <div className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-blue-500/15 border border-blue-500/25 text-blue-400 flex items-center justify-center shrink-0">
                <Camera size={18} />
              </div>
              <div>
                <p className="font-mono text-xs text-slate-400">01 · CAPTURE</p>
                <h4 className="font-semibold text-white mt-0.5">Photo &amp; coordinates</h4>
                <p className="text-sm text-slate-400 mt-1">
                  Attach an image and pin the exact street location in seconds.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-blue-500/15 border border-blue-500/25 text-blue-400 flex items-center justify-center shrink-0">
                <Cpu size={18} />
              </div>
              <div>
                <p className="font-mono text-xs text-slate-400">02 · CLASSIFY</p>
                <h4 className="font-semibold text-white mt-0.5">Hybrid ML triage</h4>
                <p className="text-sm text-slate-400 mt-1">
                  MobileNetV2 and TF-IDF score category, severity, and duplicates.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 flex items-center justify-center shrink-0">
                <CheckCircle2 size={18} />
              </div>
              <div>
                <p className="font-mono text-xs text-slate-400">03 · RESOLVE</p>
                <h4 className="font-semibold text-white mt-0.5">Tracked to closure</h4>
                <p className="text-sm text-slate-400 mt-1">
                  Departments update progress from review through completion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 bg-[#05080d] py-8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-emerald-400" />
            <span className="font-semibold text-white">Civora</span>
            <span>(Developed by Ahzam)</span>
          </div>
          <p className="font-mono">Civic Issue Reporting &amp; Dispatch</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
