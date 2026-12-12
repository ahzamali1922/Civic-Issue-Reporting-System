import React from 'react';
import Navbar from '../components/ui/Navbar';
import { Camera, Cpu, ShieldCheck, AlertTriangle, LayoutDashboard, Activity, Map } from 'lucide-react';

const featuresList = [
  {
    id: 1,
    code: '01',
    title: 'Easy Issue Reporting',
    icon: <Camera className="w-5 h-5 text-blue-400" />,
    description:
      'Citizens can report potholes, garbage dumps, drainage blockages, water leaks, and faulty streetlights in seconds.',
    pointsTitle: 'Capabilities',
    points: [
      'Upload issue photos directly from desktop or mobile',
      'Add a short description',
      'Capture or pin exact coordinates on the map',
      'Submit reports without multi-page forms',
    ],
    summary: 'Built for fast field reporting by any resident.',
  },
  {
    id: 2,
    code: '02',
    title: 'AI-Powered Classification',
    icon: <Cpu className="w-5 h-5 text-emerald-400" />,
    description:
      'Automatically identifies the issue category using a hybrid image and text Machine Learning pipeline.',
    pointsTitle: 'Model Stack',
    points: [
      'MobileNetV2 CNN for image classification',
      'TF-IDF + Logistic Regression for text analysis',
      'Weighted fusion of image and text confidence',
      'Detects Potholes, Garbage, Water Leakage, Drainage, Streetlights',
    ],
    summary: 'Eliminates manual triage for incoming reports.',
  },
  {
    id: 3,
    code: '03',
    title: 'Smart Duplicate Detection',
    icon: <ShieldCheck className="w-5 h-5 text-blue-400" />,
    description:
      'Prevents duplicate tickets by comparing visual similarity and geographic proximity against open reports.',
    pointsTitle: 'How It Works',
    points: [
      'Compares uploaded photos against existing issues',
      'Checks geolocation radius around the reported pin',
      'Prompts residents to upvote existing nearby reports',
    ],
    summary: 'Keeps municipal queues clean and consolidated.',
  },
  {
    id: 4,
    code: '04',
    title: 'AI Priority Assessment',
    icon: <AlertTriangle className="w-5 h-5 text-emerald-400" />,
    description:
      'Assigns urgency scores automatically based on issue category, severity, and public safety impact.',
    pointsTitle: 'Scoring Factors',
    points: [
      'Category risk & visual severity',
      'Location context & public safety exposure',
      'Water leakage & drainage prioritized above routine upkeep',
    ],
    summary: 'Ensures critical hazards surface first.',
  },
  {
    id: 5,
    code: '05',
    title: 'Authority Management Panel',
    icon: <LayoutDashboard className="w-5 h-5 text-blue-400" />,
    description:
      'A dedicated workspace for municipal administrators to filter, assign, and resolve civic tickets.',
    pointsTitle: 'Admin Tools',
    points: [
      'Inspect all active and historical reports',
      'Assign tickets to responsible departments',
      'Update resolution stages & monitor metrics',
    ],
    summary: 'Structured dispatch across city departments.',
  },
  {
    id: 6,
    code: '06',
    title: 'Live Status Tracking',
    icon: <Activity className="w-5 h-5 text-emerald-400" />,
    description:
      'Every report moves through clear, auditable resolution stages from submission to completion.',
    pointsTitle: 'Status Lifecycle',
    points: [
      'Submitted & Under Review',
      'Assigned to Authority',
      'In Progress & Resolved',
    ],
    summary: 'Keeps citizens informed at every step.',
  },
  {
    id: 7,
    code: '07',
    title: 'Transparent Issue Map',
    icon: <Map className="w-5 h-5 text-blue-400" />,
    description:
      'Interactive map view of reported issues across neighborhoods so anyone can inspect local progress.',
    pointsTitle: 'Benefits',
    points: [
      'Public visibility into neighborhood maintenance',
      'Community upvoting on high-impact issues',
      'Clearer hotspot identification for planners',
    ],
    summary: 'Shared visibility between residents and authorities.',
  },
];

const Features = () => {
  return (
    <div className="min-h-screen glass-bg text-slate-100 font-sans overflow-x-hidden">
      <Navbar />

      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute inset-0 bg-grid-overlay" />
        <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-blue-600/20 blur-[110px] animate-aurora" />
        <div className="absolute top-20 -right-24 w-[26rem] h-[26rem] rounded-full bg-emerald-500/15 blur-[110px] animate-aurora-alt" />
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 pt-28 pb-24">
        <div className="max-w-3xl mb-14 animate-reveal">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-blue-400 mb-3">
            CAPABILITIES
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-[1.08] mb-4">
            Built for fast reporting and structured municipal dispatch.
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed">
            Everything needed to capture, classify, deduplicate, and resolve neighborhood
            infrastructure issues.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuresList.map((feature) => (
            <div
              key={feature.id}
              className="glass-card rounded-2xl p-7 flex flex-col h-full"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  {feature.icon}
                </div>
                <span className="font-mono text-xs text-slate-400">{feature.code}</span>
              </div>

              <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-5 flex-grow">
                {feature.description}
              </p>

              <div className="bg-black/30 border border-white/10 rounded-xl p-4 mb-5">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2.5">
                  {feature.pointsTitle}
                </h4>
                <ul className="space-y-1.5">
                  {feature.points.map((point, index) => (
                    <li key={index} className="text-xs text-slate-200 flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">·</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs font-medium text-emerald-400 border-t border-white/10 pt-3.5 mt-auto">
                {feature.summary}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Features;
