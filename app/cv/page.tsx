'use client';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Github, Linkedin, Printer } from 'lucide-react';

type SkillGroup = { category: string; items: string[] };
type Experience = { role: string; company: string; period: string; place: string; points: string[] };
type Project = { title: string; description: string; tags: string[]; link: string };
type Education = { degree: string; school: string; period: string; detail: string };

export default function CV() {
  const { t, ready } = useTranslation();
  if (!ready) return <div className="p-10 text-center muted">Loading…</div>;

  const skillGroups = (t('skillGroups', { returnObjects: true }) as SkillGroup[]) || [];
  const experiences = (t('experiences', { returnObjects: true }) as Experience[]) || [];
  const projects = (t('projectList', { returnObjects: true }) as Project[]) || [];
  const education = (t('educationList', { returnObjects: true }) as Education[]) || [];
  const certs = (t('certList', { returnObjects: true }) as string[]) || [];
  const languages = (t('languageList', { returnObjects: true }) as string[]) || [];

  const Title = ({ children }: { children: React.ReactNode }) => (
    <h2 className="text-sm font-bold uppercase tracking-wider mb-3 pb-1 border-b" style={{ color: 'var(--brand)', borderColor: 'var(--border)' }}>{children}</h2>
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="py-8 max-w-3xl mx-auto">
      <div className="flex justify-end mb-4 no-print">
        <button onClick={() => window.print()} className="btn btn-primary"><Printer size={17} /> {t('printCV')}</button>
      </div>

      <div className="card p-8 md:p-10 print:p-0">
        {/* Header */}
        <header className="mb-7">
          <h1 className="text-3xl font-extrabold">{t('name')}</h1>
          <p className="text-xl font-bold gradient-text mt-1">{t('title')}</p>
          <p className="muted mt-1">{t('tagline')}</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm muted">
            <span className="inline-flex items-center gap-1.5"><MapPin size={14} /> {t('location')}</span>
            <span className="inline-flex items-center gap-1.5"><Mail size={14} /> {t('email')}</span>
            <span className="inline-flex items-center gap-1.5"><Phone size={14} /> {t('phone')}</span>
            <a href={t('linkedin')} className="inline-flex items-center gap-1.5 link-accent"><Linkedin size={14} /> LinkedIn</a>
            <a href={t('github')} className="inline-flex items-center gap-1.5 link-accent"><Github size={14} /> GitHub</a>
          </div>
        </header>

        {/* Summary */}
        <section className="mb-7">
          <Title>{t('summary')}</Title>
          <p className="text-sm leading-relaxed">{t('description')}</p>
        </section>

        {/* Experience */}
        <section className="mb-7">
          <Title>{t('experience')}</Title>
          <div className="space-y-4">
            {experiences.map((exp, i) => (
              <div key={i}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <h3 className="font-bold">{exp.role}</h3>
                  <span className="text-xs muted font-medium">{exp.period}</span>
                </div>
                <p className="text-sm muted font-medium">{exp.company} — {exp.place}</p>
                <ul className="mt-1.5 space-y-1 text-sm list-disc pl-5 marker:text-[color:var(--brand)]">
                  {exp.points.map((p, j) => <li key={j}>{p}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mb-7">
          <Title>{t('skills')}</Title>
          <div className="space-y-1.5 text-sm">
            {skillGroups.map((g, i) => (
              <p key={i}><span className="font-semibold">{g.category} :</span> {g.items.join(' · ')}</p>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mb-7">
          <Title>{t('projects')}</Title>
          <div className="space-y-2.5 text-sm">
            {projects.map((proj, i) => (
              <div key={i}>
                <p><span className="font-bold">{proj.title}</span> — {proj.description}</p>
                <p className="text-xs muted mt-0.5">{proj.tags.join(' · ')}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Education + Certs + Languages */}
        <div className="grid sm:grid-cols-2 gap-7">
          <section>
            <Title>{t('education')}</Title>
            <div className="space-y-2.5 text-sm">
              {education.map((ed, i) => (
                <div key={i}>
                  <p className="font-bold">{ed.degree}</p>
                  <p className="muted text-xs">{ed.school}</p>
                  <p className="text-xs">{ed.period} · {ed.detail}</p>
                </div>
              ))}
            </div>
          </section>
          <section>
            <Title>{t('certifications')}</Title>
            <ul className="space-y-1 text-sm list-disc pl-5 marker:text-[color:var(--brand)]">
              {certs.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
            <div className="mt-4">
              <Title>{t('languages')}</Title>
              <ul className="space-y-1 text-sm list-disc pl-5 marker:text-[color:var(--brand)]">
                {languages.map((l, i) => <li key={i}>{l}</li>)}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
