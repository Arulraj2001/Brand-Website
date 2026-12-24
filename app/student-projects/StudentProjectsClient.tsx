'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  GraduationCap,
  Award,
  CheckCircle2,
  Play,
  Code2,
  Brain,
  Cpu,
  Globe,
  FileText,
  Presentation,
  ShieldCheck,
  Star,
  ArrowRight,
  Send,
  X,
  Check,
  Video,
  ExternalLink,
} from 'lucide-react';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import LeadFormModal from '@/components/ui/LeadFormModal';
import Button from '@/components/ui/Button';
import { DoodleUnderline } from '@/components/doodle/DoodleIcons';
import { useStudentData, useSiteSettings } from '@/lib/useSiteData';
import { StudentFeedbackVideo } from '@/types';
import { submitLead } from '@/lib/supabase/data';

export function parseVideoEmbed(url: string): { type: 'youtube' | 'vimeo' | 'mp4' | 'unknown'; embedUrl: string } {
  if (!url) return { type: 'unknown', embedUrl: '' };

  const shortsMatch = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/);
  if (shortsMatch?.[1]) {
    return { type: 'youtube', embedUrl: `https://www.youtube.com/embed/${shortsMatch[1]}?autoplay=1&rel=0` };
  }
  const watchMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/);
  if (watchMatch?.[1]) {
    return { type: 'youtube', embedUrl: `https://www.youtube.com/embed/${watchMatch[1]}?autoplay=1&rel=0` };
  }
  if (url.includes('youtube.com/embed/')) return { type: 'youtube', embedUrl: url };

  const vimeoMatch = url.match(/vimeo\.com\/([0-9]+)/);
  if (vimeoMatch?.[1]) {
    return { type: 'vimeo', embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1` };
  }
  if (url.endsWith('.mp4') || url.includes('.mp4?')) return { type: 'mp4', embedUrl: url };
  return { type: 'unknown', embedUrl: url };
}

export default function StudentProjectsClient() {
  const { feedbackVideos, projects } = useStudentData();
  const { settings } = useSiteSettings();

  const [selectedBranchFilter, setSelectedBranchFilter] = useState<string>('all');
  const [selectedDomainFilter, setSelectedDomainFilter] = useState<string>('all');
  const [activeVideoModal, setActiveVideoModal] = useState<StudentFeedbackVideo | null>(null);
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [submittingForm, setSubmittingForm] = useState(false);

  const [studentForm, setStudentForm] = useState({
    name: '',
    email: '',
    phone: '',
    degree: 'MCA',
    domain: 'web_dev',
    requirements: '',
  });

  const cleanPhone = settings.whatsapp_number.replace(/[^0-9]/g, '');

  const branches = [
    { id: 'all', label: 'All Branches' },
    { id: 'BCA', label: 'BCA' },
    { id: 'MCA', label: 'MCA' },
    { id: 'B.Sc CS', label: 'B.Sc CS' },
    { id: 'M.Sc CS', label: 'M.Sc CS' },
    { id: 'B.Tech', label: 'B.Tech CS' },
  ];

  const domainCategories = [
    { id: 'all', label: 'All Domains', icon: Globe },
    { id: 'web_dev', label: 'Web & Web Apps', icon: Code2 },
    { id: 'machine_learning', label: 'Machine Learning', icon: Brain },
    { id: 'deep_learning', label: 'Deep Learning', icon: Cpu },
    { id: 'custom_domain', label: 'Custom Domain Setup', icon: Globe },
  ];

  const filteredVideos = feedbackVideos.filter((video) => {
    if (selectedBranchFilter === 'all') return true;
    return video.degree_branch.toLowerCase().includes(selectedBranchFilter.toLowerCase());
  });

  const filteredProjects = projects.filter((project) => {
    if (selectedDomainFilter === 'all') return true;
    return project.category === selectedDomainFilter;
  });

  const handleStudentFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingForm(true);

    await submitLead({
      name: studentForm.name,
      email: studentForm.email || `${studentForm.phone.replace(/[^0-9]/g, '')}@student.ostrune`,
      phone: studentForm.phone,
      country: `Student (${studentForm.degree})`,
      service_interested: `Student Project - ${studentForm.domain.toUpperCase()}`,
      budget_range: 'Academic Guidance',
      message: `Branch/Degree: ${studentForm.degree} | Domain: ${studentForm.domain} | Details: ${studentForm.requirements}`,
    });
    setSubmittingForm(false);
    setInquirySubmitted(true);
    setTimeout(() => {
      setInquirySubmitted(false);
      setStudentForm({ name: '', email: '', phone: '', degree: 'MCA', domain: 'web_dev', requirements: '' });
    }, 3000);
  };

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] bg-[var(--surface-paper)] border border-[var(--border-sketch)] rounded-[8px] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--accent-blue)] transition-colors';

  return (
    <div style={{ paddingBlock: 'clamp(2.5rem, 5vw, 4.5rem)' }} className="space-y-12 min-h-[100dvh]">
      {/* 1. Hero Split */}
      <section className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="sketch-tape text-[var(--accent-purple)]">
                <ShieldCheck size={13} />
                <span>MSME Registered • Learnithm</span>
              </span>
              <a
                href="https://learnithm.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono-stats font-semibold text-[var(--accent-blue)] hover:underline"
              >
                <span>LMS Portal: learnithm.vercel.app</span>
                <ExternalLink size={12} />
              </a>
            </div>

            <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold tracking-tight text-[var(--ink-primary)] leading-[1.12]">
              Final Year CS Projects, IEEE Reports &amp;{' '}
              <span className="relative inline-block text-[var(--accent-purple)]">
                MSME Certifications
                <DoodleUnderline color="var(--accent-purple)" className="absolute left-0 -bottom-2 w-full h-3" />
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[var(--ink-secondary)] prose-measure">
              Hands-on final year engineering mentorship for BCA, MCA, B.Sc CS, M.Sc CS, and B.Tech students under MSME-registered Learnithm. Over 80+ students have cleared their IEEE Viva with full source code, documentation, slide decks, and live deployments.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Button variant="primary" size="lg" onClick={() => setLeadModalOpen(true)}>
                <GraduationCap size={18} />
                <span>Request Project Guidance</span>
                <ArrowRight size={16} />
              </Button>
              <Button variant="secondary" size="lg" href="#video-feedback">
                <Play size={15} />
                <span>Watch Student Reviews</span>
              </Button>
            </div>
          </div>

          {/* Right Margin Stats Box */}
          <div className="lg:col-span-4 sketch-offset-box p-6 grid grid-cols-2 gap-4">
            <div className="p-3 rounded-[8px] bg-[var(--surface-paper)] border border-[var(--border-sketch)]">
              <div className="font-mono-stats text-2xl font-bold text-[var(--ink-primary)]">80+</div>
              <div className="text-xs text-[var(--ink-muted)]">Students Guided</div>
            </div>
            <div className="p-3 rounded-[8px] bg-[var(--surface-paper)] border border-[var(--border-sketch)]">
              <div className="font-mono-stats text-2xl font-bold text-[var(--accent-teal)]">100%</div>
              <div className="text-xs text-[var(--ink-muted)]">Viva Pass Rate</div>
            </div>
            <div className="p-3 rounded-[8px] bg-[var(--surface-paper)] border border-[var(--border-sketch)]">
              <div className="font-mono-stats text-2xl font-bold text-[var(--accent-blue)]">MSME</div>
              <div className="text-xs text-[var(--ink-muted)]">Govt Registered</div>
            </div>
            <div className="p-3 rounded-[8px] bg-[var(--surface-paper)] border border-[var(--border-sketch)]">
              <div className="font-mono-stats text-2xl font-bold text-[var(--accent-amber)] flex items-center gap-1">
                4.9 <Star size={16} className="fill-[var(--accent-amber)]" />
              </div>
              <div className="text-xs text-[var(--ink-muted)]">Student Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Domain Pillars (Asymmetric Grid) */}
      <section className="max-w-[1280px] mx-auto px-6 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <span className="sketch-tape text-[var(--accent-blue)]">Academic Stacks</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
            Supported Final Year Project Domains
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 sketch-card p-6 space-y-3">
            <Code2 size={22} className="text-[var(--accent-purple)]" />
            <h3 className="text-xl font-bold text-[var(--ink-primary)]">Full-Stack Web &amp; SaaS Portals</h3>
            <p className="text-sm text-[var(--ink-secondary)]">
              React, Next.js, Node.js, Python Flask/Django, and Supabase portals complete with auth, admin dashboards, and database diagrams.
            </p>
          </div>
          <div className="md:col-span-5 sketch-card p-6 space-y-3">
            <Brain size={22} className="text-[var(--accent-blue)]" />
            <h3 className="text-xl font-bold text-[var(--ink-primary)]">Machine Learning (ML)</h3>
            <p className="text-sm text-[var(--ink-secondary)]">
              Predictive models using Scikit-Learn, XGBoost, Pandas notebooks, and clean web interfaces.
            </p>
          </div>
          <div className="md:col-span-5 sketch-card p-6 space-y-3">
            <Cpu size={22} className="text-[var(--accent-amber)]" />
            <h3 className="text-xl font-bold text-[var(--ink-primary)]">Deep Learning &amp; Vision</h3>
            <p className="text-sm text-[var(--ink-secondary)]">
              CNN classifiers, YOLO detection, and PyTorch/TensorFlow medical or safety inference apps.
            </p>
          </div>
          <div className="md:col-span-7 sketch-card p-6 space-y-3">
            <Globe size={22} className="text-[var(--accent-teal)]" />
            <h3 className="text-xl font-bold text-[var(--ink-primary)]">Live Cloud Hosting &amp; Complete Viva Kit</h3>
            <p className="text-sm text-[var(--ink-secondary)]">
              Custom domain deployment plus IEEE/SRS report, Viva PPT slides, MSME completion certificate, and 1-on-1 code walkthrough.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Deliverable Kit Strip */}
      <section className="max-w-[1280px] mx-auto px-6">
        <div className="sketch-offset-box p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <span className="sketch-tape text-[var(--accent-amber)]">Complete Student Kit</span>
            <h2 className="text-2xl font-bold text-[var(--ink-primary)]">Everything Included Under Learnithm</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { icon: Code2, title: 'Full Source Code', desc: 'Clean, modular repository with setup instructions.' },
              { icon: FileText, title: 'IEEE & SRS Report', desc: 'Formatted project documentation matching university rules.' },
              { icon: Presentation, title: 'Viva PPT Slides', desc: 'Architecture & defense slide deck ready for review.' },
              { icon: Award, title: 'MSME Certificate', desc: 'Official project certificate from MSME-registered Learnithm.' },
              { icon: Globe, title: 'Live Domain URL', desc: 'Deployed production demo link for external examiners.' },
              { icon: GraduationCap, title: '1-on-1 Code Defense Prep', desc: 'Line-by-line walkthrough before your viva.' },
            ].map((kit) => {
              const Icon = kit.icon;
              return (
                <div
                  key={kit.title}
                  className="p-4 rounded-[8px] bg-[var(--surface-paper)] border border-[var(--border-sketch)] flex items-start gap-3"
                >
                  <Icon size={18} className="text-[var(--accent-purple)] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-bold text-[var(--ink-primary)]">{kit.title}</div>
                    <div className="text-xs text-[var(--ink-secondary)] mt-0.5">{kit.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Student Video Reviews */}
      <section id="video-feedback" className="max-w-[1280px] mx-auto px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="sketch-tape text-[var(--accent-purple)]">
              <Video size={13} />
              <span>Student Testimonials</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
              Student Video Reviews
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {branches.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedBranchFilter(b.id)}
                className={`px-3 py-1.5 rounded-[8px] text-xs font-semibold border cursor-pointer ${
                  selectedBranchFilter === b.id
                    ? 'bg-[var(--ink-primary)] text-[var(--surface-primary)] border-[var(--ink-primary)]'
                    : 'bg-[var(--surface-card)] text-[var(--ink-secondary)] border-[var(--border-sketch)]'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        {filteredVideos.length === 0 ? (
          <div className="sketch-card p-10 text-center space-y-3">
            <p className="text-sm text-[var(--ink-secondary)]">No video reviews for this branch filter yet.</p>
            <Button variant="secondary" size="sm" onClick={() => setSelectedBranchFilter('all')}>
              Show All Branches
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredVideos.map((video) => (
              <div
                key={video.id}
                onClick={() => setActiveVideoModal(video)}
                className="sketch-card overflow-hidden cursor-pointer flex flex-col sm:flex-row group"
              >
                <div className="relative sm:w-56 aspect-video sm:aspect-auto bg-[var(--surface-paper)] shrink-0">
                  {video.thumbnail_url ? (
                    <Image
                      src={video.thumbnail_url}
                      alt={video.student_name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[var(--accent-purple)]">
                      <Video size={32} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-[#2A2A2A]/35 flex items-center justify-center">
                    <div className="w-11 h-11 rounded-[8px] bg-[var(--accent-amber)] text-[#2A2A2A] border border-[var(--border-strong)] flex items-center justify-center">
                      <Play size={18} className="fill-current ml-0.5" />
                    </div>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: video.rating || 5 }).map((_, i) => (
                        <Star key={i} size={13} className="fill-[var(--accent-amber)] text-[var(--accent-amber)]" />
                      ))}
                    </div>
                    <h3 className="font-bold text-base text-[var(--ink-primary)] line-clamp-2">
                      {video.project_title}
                    </h3>
                    <p className="text-xs text-[var(--ink-secondary)] line-clamp-2">&ldquo;{video.quote}&rdquo;</p>
                  </div>
                  <div className="text-xs font-mono-stats text-[var(--ink-muted)] flex items-center justify-between pt-2 border-t border-dashed border-[var(--border-sketch)]">
                    <span>{video.student_name} • {video.degree_branch}</span>
                    <span className="text-[var(--accent-purple)] font-semibold">Watch -&gt;</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 5. Completed Sample Projects */}
      <section className="max-w-[1280px] mx-auto px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="sketch-tape text-[var(--accent-teal)]">Sample Repositories</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
              Completed Final Year Project Showcase
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {domainCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedDomainFilter(cat.id)}
                  className={`px-3 py-1.5 rounded-[8px] text-xs font-semibold border inline-flex items-center gap-1.5 cursor-pointer ${
                    selectedDomainFilter === cat.id
                      ? 'bg-[var(--ink-primary)] text-[var(--surface-primary)] border-[var(--ink-primary)]'
                      : 'bg-[var(--surface-card)] text-[var(--ink-secondary)] border-[var(--border-sketch)]'
                  }`}
                >
                  <Icon size={13} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <div key={project.id} className="sketch-card overflow-hidden flex flex-col sm:flex-row">
              <div className="relative w-full sm:w-48 h-48 sm:h-auto shrink-0 bg-[var(--surface-paper)]">
                <Image
                  src={project.image_url || '/images/hero-showcase.jpg'}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded-[6px] bg-[var(--surface-card)] border border-[var(--border-strong)] font-mono-stats text-[11px] font-semibold text-[var(--ink-primary)]">
                  {project.degree}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="font-bold text-lg text-[var(--ink-primary)]">{project.title}</h3>
                  <p className="text-sm text-[var(--ink-secondary)]">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tech_stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-stats text-[11px] px-2 py-0.5 rounded-[6px] bg-[var(--surface-subtle)] border border-[var(--border-sketch)] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-dashed border-[var(--border-sketch)] flex flex-wrap gap-2 text-xs font-mono-stats">
                  {project.has_documentation && (
                    <span className="inline-flex items-center gap-1 text-[var(--accent-teal)] font-semibold">
                      <Check size={12} /> IEEE Report
                    </span>
                  )}
                  {project.has_presentation && (
                    <span className="inline-flex items-center gap-1 text-[var(--accent-blue)] font-semibold">
                      <Check size={12} /> PPT Slides
                    </span>
                  )}
                  {project.has_certificate && (
                    <span className="inline-flex items-center gap-1 text-[var(--accent-amber)] font-semibold">
                      <Award size={12} /> MSME Cert
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Consultation Form */}
      <section className="max-w-[1280px] mx-auto px-6">
        <div className="sketch-offset-box p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="sketch-tape text-[var(--accent-purple)]">
              <GraduationCap size={13} />
              <span>Student Consultation</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
              Need Guidance for Your Final Year CS Project?
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] prose-measure">
              Share your branch, deadline, and domain interest. Our Learnithm mentors will reply with synopsis ideas and demo links.
            </p>
            <div className="space-y-2 text-sm text-[var(--ink-secondary)]">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[var(--accent-teal)]" />
                <span>1-on-1 code walkthrough &amp; viva preparation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[var(--accent-teal)]" />
                <span>MSME-registered completion certificate &amp; IEEE report</span>
              </div>
            </div>

            {cleanPhone ? (
              <a
                href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                  'Hi Learnithm! I am a final year student looking for project guidance.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[8px] bg-[var(--accent-teal)] text-[#FFFFFF] text-sm font-semibold border-[1.5px] border-[var(--border-strong)]"
              >
                <WhatsAppIcon size={17} fill="white" />
                <span>Message Mentor on WhatsApp</span>
              </a>
            ) : (
              <a
                href={`mailto:${settings.email || 'ostrune.online@gmail.com'}?subject=${encodeURIComponent(
                  'Student Project Mentorship Inquiry'
                )}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[8px] bg-[var(--accent-teal)] text-[#FFFFFF] text-sm font-semibold border-[1.5px] border-[var(--border-strong)]"
              >
                <span>Email Project Mentor</span>
              </a>
            )}
          </div>

          <div className="lg:col-span-6 p-6 rounded-[8px] bg-[var(--surface-card)] border border-[var(--border-sketch)]">
            {inquirySubmitted ? (
              <div className="p-6 text-center space-y-2">
                <CheckCircle2 size={32} className="text-[var(--accent-teal)] mx-auto" />
                <h3 className="font-bold text-lg text-[var(--ink-primary)]">Inquiry Saved</h3>
                <p className="text-xs text-[var(--ink-secondary)]">A mentor will review your request and reply via email shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleStudentFormSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Verma"
                      value={studentForm.name}
                      onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">WhatsApp / Phone *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 9876543210"
                      value={studentForm.phone}
                      onChange={(e) => setStudentForm({ ...studentForm, phone: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">Degree *</label>
                    <select
                      value={studentForm.degree}
                      onChange={(e) => setStudentForm({ ...studentForm, degree: e.target.value })}
                      className={inputClass}
                    >
                      <option value="BCA">BCA Final Year</option>
                      <option value="MCA">MCA Final Year</option>
                      <option value="B.Sc CS">B.Sc CS</option>
                      <option value="M.Sc CS">M.Sc CS</option>
                      <option value="B.Tech CS">B.Tech CS</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">Domain *</label>
                    <select
                      value={studentForm.domain}
                      onChange={(e) => setStudentForm({ ...studentForm, domain: e.target.value })}
                      className={inputClass}
                    >
                      <option value="web_dev">Website &amp; Web App</option>
                      <option value="machine_learning">Machine Learning</option>
                      <option value="deep_learning">Deep Learning</option>
                      <option value="custom_domain">Custom Domain Deployment</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">Requirements / Notes</label>
                  <textarea
                    rows={3}
                    placeholder="Mention university deadline or preferred topic..."
                    value={studentForm.requirements}
                    onChange={(e) => setStudentForm({ ...studentForm, requirements: e.target.value })}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <Button type="submit" disabled={submittingForm} variant="primary" size="md" className="w-full">
                  <span>{submittingForm ? 'Submitting...' : 'Submit Student Inquiry'}</span>
                  <Send size={14} />
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Video Player Modal */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-[300] bg-[#2A2A2A]/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-3xl bg-[var(--surface-card)] border-[1.5px] border-[var(--border-strong)] rounded-[8px] overflow-hidden shadow-[8px_8px_0px_var(--border-sketch)]">
            <div className="flex items-center justify-between p-4 border-b border-dashed border-[var(--border-sketch)]">
              <div>
                <h4 className="font-bold text-sm text-[var(--ink-primary)]">
                  {activeVideoModal.student_name} ({activeVideoModal.degree_branch})
                </h4>
                <p className="text-xs font-mono-stats text-[var(--ink-muted)]">{activeVideoModal.project_title}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideoModal(null)}
                className="p-1.5 rounded-[8px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <div className="relative aspect-video bg-[#202124] flex items-center justify-center">
              {(() => {
                const parsed = parseVideoEmbed(activeVideoModal.video_url);
                if (parsed.type === 'youtube' || parsed.type === 'vimeo') {
                  return (
                    <iframe
                      src={parsed.embedUrl}
                      title={activeVideoModal.project_title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  );
                }
                if (parsed.type === 'mp4') {
                  return <video src={parsed.embedUrl} controls autoPlay className="w-full h-full object-contain" />;
                }
                return (
                  <a
                    href={activeVideoModal.video_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-[var(--accent-amber)] text-[#2A2A2A] font-semibold text-xs rounded-[8px]"
                  >
                    Open Video Link
                  </a>
                );
              })()}
            </div>
            <div className="p-4 text-xs text-[var(--ink-secondary)] italic border-t border-dashed border-[var(--border-sketch)]">
              &ldquo;{activeVideoModal.quote}&rdquo;
            </div>
          </div>
        </div>
      )}

      <LeadFormModal
        isOpen={leadModalOpen}
        onClose={() => setLeadModalOpen(false)}
        defaultService="Student Project - Web Development"
        hideBudget={true}
        isStudentModal={true}
      />
    </div>
  );
}
