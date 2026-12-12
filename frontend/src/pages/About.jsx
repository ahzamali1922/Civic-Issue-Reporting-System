import React from 'react';
import Navbar from '../components/ui/Navbar';
import { MapPin, Camera, Activity, CheckCircle, Star, Mail, MessageSquare, Phone } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Rahul Sharma',
    role: 'Local Resident',
    review:
      'This app completely changed how our neighborhood handles issues. The pothole on my street was fixed within 48 hours of reporting.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Priya Patel',
    role: 'Community Leader',
    review:
      'The AI classification is remarkably accurate. Being able to track the live status of submitted complaints makes all the difference.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Amit Kumar',
    role: 'Daily Commuter',
    review:
      'Very easy to use. I just snap a photo of garbage dumps or broken streetlights on my commute and authorities actually take action.',
    rating: 4,
  },
];

const steps = [
  {
    id: '01',
    title: 'Spot an Issue',
    desc: 'Find a civic problem like a pothole, water leak, or garbage accumulation.',
    icon: <MapPin className="w-5 h-5 text-blue-400" />,
  },
  {
    id: '02',
    title: 'Snap & Report',
    desc: 'Take a photo and add a short note. Civora auto-categorizes it.',
    icon: <Camera className="w-5 h-5 text-blue-400" />,
  },
  {
    id: '03',
    title: 'Authorities Assigned',
    desc: 'Priority is scored and the ticket is routed to the right department.',
    icon: <Activity className="w-5 h-5 text-emerald-400" />,
  },
  {
    id: '04',
    title: 'Issue Resolved',
    desc: 'Track live updates until the problem is marked as resolved.',
    icon: <CheckCircle className="w-5 h-5 text-emerald-400" />,
  },
];

const About = () => {
  return (
    <div className="min-h-screen glass-bg text-slate-100 font-sans overflow-x-hidden">
      <Navbar />

      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute inset-0 bg-grid-overlay" />
        <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-blue-600/20 blur-[110px] animate-aurora" />
        <div className="absolute top-20 -right-24 w-[26rem] h-[26rem] rounded-full bg-emerald-500/15 blur-[110px] animate-aurora-alt" />
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 pt-28 pb-24 space-y-20">
        {/* 1. About Us */}
        <section className="max-w-3xl animate-reveal">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-blue-400 mb-3">
            ABOUT CIVORA
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-[1.08] mb-5">
            Bridging residents and municipal teams with clear, accountable triage.
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed">
            Civora (Developed by Ahzam) is an AI-driven civic issue reporting platform built to
            help residents report infrastructure problems effortlessly while giving local authorities
            an organized, prioritized queue to resolve them faster.
          </p>
        </section>

        {/* 2. How It Works */}
        <section>
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-emerald-400 mb-2">
              WORKFLOW
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              How it works
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step) => (
              <div
                key={step.id}
                className="glass-card rounded-2xl p-6 flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center">
                    {step.icon}
                  </div>
                  <span className="font-mono text-xs text-slate-400">{step.id}</span>
                </div>
                <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Community Feedback */}
        <section className="glass-panel rounded-2xl p-8 sm:p-10">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-blue-400 mb-2">
              COMMUNITY
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              What residents say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-black/35 border border-white/10 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-emerald-400 text-emerald-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed mb-6">
                    &ldquo;{review.review}&rdquo;
                  </p>
                </div>
                <div className="border-t border-white/10 pt-3">
                  <h4 className="font-bold text-sm text-white">{review.name}</h4>
                  <p className="text-xs text-slate-400">{review.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Contact */}
        <section className="glass-panel rounded-2xl p-8 sm:p-10 border border-blue-500/20">
          <div className="max-w-2xl mb-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-emerald-400 mb-2">
              SUPPORT
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
              Need help or have feedback?
            </h2>
            <p className="text-sm text-slate-300">
              Reach out to our support team for technical assistance or municipal onboarding.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-white/5 border border-white/10 rounded-xl p-5">
              <Mail className="w-5 h-5 mb-3 text-blue-400" />
              <h4 className="font-semibold text-sm text-white mb-1">Email Support</h4>
              <p className="font-mono text-xs text-slate-300">support@civora.example</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-5">
              <Phone className="w-5 h-5 mb-3 text-emerald-400" />
              <h4 className="font-semibold text-sm text-white mb-1">Helpline</h4>
              <p className="font-mono text-xs text-slate-300">Mon–Fri · 9 AM – 6 PM</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-5">
              <MessageSquare className="w-5 h-5 mb-3 text-blue-400" />
              <h4 className="font-semibold text-sm text-white mb-1">Live Triage Desk</h4>
              <p className="font-mono text-xs text-slate-300">Available in Citizen Portal</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default About;
