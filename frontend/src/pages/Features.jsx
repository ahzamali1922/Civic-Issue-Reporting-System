import React from 'react';
import Navbar from '../components/ui/Navbar';
import { Camera, Cpu, ShieldCheck, AlertTriangle, LayoutDashboard, Activity, Map } from 'lucide-react';

const featuresList = [
  {
    id: 1,
    code: '01',
    title: 'Easy Issue Reporting',
    icon: <Camera className="w-5 h-5 text-frost-accent" />,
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
    icon: <Cpu className="w-5 h-5 text-frost-accent" />,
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
    icon: <ShieldCheck className="w-5 h-5 text-frost-accent" />,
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
    icon: <AlertTriangle className="w-5 h-5 text-frost-accent" />,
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
    icon: <LayoutDashboard className="w-5 h-5 text-frost-accent" />,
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
    icon: <Activity className="w-5 h-5 text-frost-accent" />,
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
    icon: <Map className="w-5 h-5 text-frost-accent" />,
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
    <div className="min-h-screen bg-frost-bg text-frost-ink font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 sm:px-8 pt-28 pb-24">
        <div className="max-w-3xl mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-frost-accent mb-3">
            CAPABILITIES
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-frost-ink tracking-tight leading-[1.08] mb-4">
            Built for fast reporting and structured municipal dispatch.
          </h1>
          <p className="text-lg text-frost-muted leading-relaxed">
            Everything needed to capture, classify, deduplicate, and resolve neighborhood
            infrastructure issues.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuresList.map((feature) => (
            <div
              key={feature.id}
              className="ts-card rounded-2xl p-7 flex flex-col h-full"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-10 h-10 rounded-xl bg-frost-surface flex items-center justify-center">
                  {feature.icon}
                </div>
                <span className="font-mono text-xs text-frost-muted">{feature.code}</span>
              </div>

              <h3 className="text-lg font-bold text-frost-ink mb-2">{feature.title}</h3>
              <p className="text-sm text-frost-muted leading-relaxed mb-5 flex-grow">
                {feature.description}
              </p>

              <div className="bg-frost-bg border border-frost-border rounded-xl p-4 mb-5">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-frost-muted mb-2.5">
                  {feature.pointsTitle}
                </h4>
                <ul className="space-y-1.5">
                  {feature.points.map((point, index) => (
                    <li key={index} className="text-xs text-frost-ink flex items-start gap-2">
                      <span className="text-frost-accent font-bold">·</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs font-medium text-frost-accent border-t border-frost-border pt-3.5 mt-auto">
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
