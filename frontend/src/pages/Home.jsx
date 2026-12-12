import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Shield, CheckCircle2, MapPin, Camera, Cpu } from 'lucide-react';
import Navbar from '../components/ui/Navbar';

const Home = () => {
  return (
    <div className="min-h-screen bg-frost-bg text-frost-ink font-sans">
      <Navbar />

      {/* Screen 1: Hero */}
      <main className="max-w-7xl mx-auto px-6 sm:px-8 pt-28 pb-20 lg:pt-32 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-frost-accent mb-5">
              CIVORA · MUNICIPAL TRIAGE
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-frost-ink leading-[1.06] tracking-[-0.03em] mb-6">
              Report civic issues. Route them to the right crew.
            </h1>

            <p className="text-frost-muted text-lg leading-relaxed max-w-xl mb-8">
              Snap a pothole, garbage dump, water leak, or broken streetlight. Civora classifies the
              report from photo and text, checks for nearby duplicates, and dispatches it to the
              responsible department.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-10">
              <Link
                to="/signup"
                className="ts-btn-primary px-6 py-3 rounded-lg font-semibold text-sm inline-flex items-center gap-2 group"
              >
                Report an issue
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                to="/features"
                className="ts-btn-secondary px-6 py-3 rounded-lg font-semibold text-sm inline-flex items-center gap-2"
              >
                See how it works
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-frost-border max-w-lg">
              <div>
                <p className="font-mono text-xs text-frost-muted uppercase">Categories</p>
                <p className="text-lg font-bold text-frost-ink mt-1 tabular-nums">5 AI classes</p>
              </div>
              <div>
                <p className="font-mono text-xs text-frost-muted uppercase">Detection</p>
                <p className="text-lg font-bold text-frost-ink mt-1 tabular-nums">Image + Text</p>
              </div>
              <div>
                <p className="font-mono text-xs text-frost-muted uppercase">Updates</p>
                <p className="text-lg font-bold text-frost-ink mt-1 tabular-nums">Live status</p>
              </div>
            </div>
          </div>

          {/* Right column: Real photo + live triage UI frame */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-frost-border rounded-2xl overflow-hidden shadow-sm">
              <div className="group overflow-hidden bg-frost-surface">
                <img
                  src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80"
                  alt="Urban street intersection"
                  className="w-full h-[300px] sm:h-[340px] object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              {/* Live software triage strip */}
              <div className="p-5 sm:p-6 border-t border-frost-border bg-white">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-mono text-xs text-frost-muted">REPORT #CV-2048</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-frost-accent bg-frost-surface px-2.5 py-1 rounded-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-frost-accent" />
                    DISPATCHED
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-sm">
                  <div className="bg-frost-bg border border-frost-border rounded-lg p-3">
                    <p className="font-mono text-[11px] text-frost-muted uppercase">Detected</p>
                    <p className="font-semibold text-frost-ink mt-1">Pothole</p>
                  </div>
                  <div className="bg-frost-bg border border-frost-border rounded-lg p-3">
                    <p className="font-mono text-[11px] text-frost-muted uppercase">Priority</p>
                    <p className="font-semibold text-frost-ink mt-1">High</p>
                  </div>
                  <div className="bg-frost-bg border border-frost-border rounded-lg p-3">
                    <p className="font-mono text-[11px] text-frost-muted uppercase">Assigned</p>
                    <p className="font-semibold text-frost-ink mt-1">Roads Dept.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Screen 2: Access Your Portal */}
      <section className="bg-white border-t border-frost-border py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-frost-accent mb-2">
                PORTAL ACCESS
              </p>
              <h2 className="text-3xl font-bold text-frost-ink tracking-tight">
                Choose your workspace
              </h2>
            </div>
            <p className="text-frost-muted text-sm max-w-md">
              Separate views for residents submitting reports and municipal teams resolving them.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Link
              to="/login"
              className="ts-card rounded-2xl p-8 flex flex-col justify-between group"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-frost-surface text-frost-accent flex items-center justify-center mb-6">
                  <Users size={22} />
                </div>
                <h3 className="text-xl font-bold text-frost-ink mb-2">Citizen Portal</h3>
                <p className="text-frost-muted text-sm leading-relaxed mb-6">
                  Submit photo reports with GPS location, upvote existing neighborhood issues, and
                  follow status changes until resolution.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-frost-accent">
                Sign in as citizen
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>

            <Link
              to="/login?type=admin"
              className="ts-card rounded-2xl p-8 flex flex-col justify-between group"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-frost-surface text-frost-ink flex items-center justify-center mb-6">
                  <Shield size={22} />
                </div>
                <h3 className="text-xl font-bold text-frost-ink mb-2">Authority Portal</h3>
                <p className="text-frost-muted text-sm leading-relaxed mb-6">
                  Review prioritized queues, assign reports to municipal departments, and update
                  resolution statuses in real time.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-frost-ink">
                Sign in as authority
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          </div>

          {/* Workflow strip */}
          <div className="grid md:grid-cols-3 gap-6 mt-12 pt-12 border-t border-frost-border">
            <div className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-frost-surface text-frost-accent flex items-center justify-center shrink-0">
                <Camera size={18} />
              </div>
              <div>
                <p className="font-mono text-xs text-frost-muted">01 · CAPTURE</p>
                <h4 className="font-semibold text-frost-ink mt-0.5">Photo &amp; coordinates</h4>
                <p className="text-sm text-frost-muted mt-1">
                  Attach an image and pin the exact street location in seconds.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-frost-surface text-frost-accent flex items-center justify-center shrink-0">
                <Cpu size={18} />
              </div>
              <div>
                <p className="font-mono text-xs text-frost-muted">02 · CLASSIFY</p>
                <h4 className="font-semibold text-frost-ink mt-0.5">Hybrid ML triage</h4>
                <p className="text-sm text-frost-muted mt-1">
                  MobileNetV2 and TF-IDF score category, severity, and duplicates.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-frost-surface text-frost-accent flex items-center justify-center shrink-0">
                <CheckCircle2 size={18} />
              </div>
              <div>
                <p className="font-mono text-xs text-frost-muted">03 · RESOLVE</p>
                <h4 className="font-semibold text-frost-ink mt-0.5">Tracked to closure</h4>
                <p className="text-sm text-frost-muted mt-1">
                  Departments update progress from review through completion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-frost-bg border-t border-frost-border py-8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-frost-muted">
          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-frost-accent" />
            <span className="font-semibold text-frost-ink">Civora</span>
            <span>(Developed by Ahzam)</span>
          </div>
          <p className="font-mono">Civic Issue Reporting &amp; Dispatch</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
