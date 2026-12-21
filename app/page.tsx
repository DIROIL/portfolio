'use client';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import ProjectCard from '../components/ProjectCard';
import { MapPin, Mail, Phone, Github, Linkedin, ArrowRight, GraduationCap, Award } from 'lucide-react';

type SkillGroup = { category: string; items: string[] };
type Experience = { role: string; company: string; period: string; place: string; points: string[] };
type Project = { title: string; description: string; tags: string[]; link: string };
type Education = { degree: string; school: string; period: string; detail: string };

export default function Home() {
  const { t, ready } = useTranslation();
  if (!ready) return <div className="p-10 text-center muted">Loading…</div>;

  const skillGroups = (t('skillGroups', { returnObjects: true }) as SkillGroup[]) || [];
  const experiences = (t('experiences', { returnObjects: true }) as Experience[]) || [];
  const projects = (t('projectList', { returnObjects: true }) as Project[]) || [];
  const education = (t('educationList', { returnObjects: true }) as Education[]) || [];
  const certs = (t('certList', { returnObjects: true }) as string[]) || [];
  const languages = (t('languageList', { returnObjects: true }) as string[]) || [];

  return (
    <div className="space-y-20">
      {/* ---------- HERO ---------- */}
      <section className="pt-10 md:pt-16 grid md:grid-cols-[1.4fr_1fr] gap-10 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <span className="badge badge-brand mb-5">{t('availability')}</span>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
            {t('name')}
          </h1>
          <p className="text-2xl md:text-3xl font-bold mt-2 gradient-text">{t('title')}</p>
          <p className="muted mt-4 text-lg max-w-xl">{t('tagline')}</p>

          <div className="flex flex-wrap items-center gap-4 mt-5 text-sm muted">
            <span className="inline-flex items-center gap-1.5"><MapPin size={15} /> {t('location')}</span>
            <span className="inline-flex items-center gap-1.5"><Mail size={15} /> {t('email')}</span>
            <span className="inline-flex items-center gap-1.5"><Phone size={15} /> {t('phone')}</span>
          </div>

          <div className="flex flex-wrap gap-3 mt-7">
            <Link href="/cv" className="btn btn-primary">{t('cv')} <ArrowRight size={17} /></Link>
            <a href={t('github')} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Github size={17} /> GitHub</a>
            <a href={t('linkedin')} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Linkedin size={17} /> LinkedIn</a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.1 }} className="flex justify-center md:justify-end">
          <div className="relative">
            <div className="absolute inset-0 rounded-full blur-2xl opacity-40" style={{ background: 'linear-gradient(120deg, var(--brand), var(--brand-2))' }} />
            <Image
              src="/images/profile.jpg"
              alt={t('name')}
              width={230}
              height={230}
              priority
              className="relative rounded-full object-cover h-[200px] w-[200px] md:h-[230px] md:w-[230px] border-4"
              style={{ borderColor: 'var(--surface)' }}
            />
          </div>
        </motion.div>
      </section>

      {/* ---------- ABOUT ---------- */}
      <section className="animate-fade-in">
        <span className="section-eyebrow">{t('about')}</span>
        <p className="mt-4 text-lg leading-relaxed max-w-3xl">{t('description')}</p>
      </section>

      {/* ---------- SKILLS ---------- */}
      <section className="animate-fade-in">
        <span className="section-eyebrow">{t('skills')}</span>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
          {skillGroups.map((group, i) => (
            <div key={i} className="card p-5">
              <h3 className="font-bold mb-3">{group.category}</h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item, j) => (
                  <span key={j} className="badge">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- EXPERIENCE ---------- */}
      <section className="animate-fade-in">
        <span className="section-eyebrow">{t('experience')}</span>
        <div className="timeline mt-7 space-y-7">
          {experiences.map((exp, i) => (
            <div key={i} className="relative">
              <span className="timeline-dot" />
              <div className="card p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-bold text-lg">{exp.role}</h3>
                  <span className="badge badge-brand">{exp.period}</span>
                </div>
                <p className="muted text-sm mt-1 font-medium">{exp.company} — {exp.place}</p>
                <ul className="mt-3 space-y-1.5 text-sm list-disc pl-5 marker:text-[color:var(--brand)]">
                  {exp.points.map((p, j) => <li key={j}>{p}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- PROJECTS ---------- */}
      <section className="animate-fade-in">
        <span className="section-eyebrow">{t('projects')}</span>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
          {projects.map((proj, i) => (
            <ProjectCard key={i} title={proj.title} description={proj.description} tags={proj.tags} link={proj.link} viewLabel={t('viewCode')} />
          ))}
        </div>
      </section>

      {/* ---------- EDUCATION + CERTS ---------- */}
      <section className="animate-fade-in grid md:grid-cols-2 gap-8">
        <div>
          <span className="section-eyebrow">{t('education')}</span>
          <div className="space-y-4 mt-6">
            {education.map((ed, i) => (
              <div key={i} className="card p-5 flex gap-3">
                <GraduationCap className="shrink-0 mt-0.5" style={{ color: 'var(--brand)' }} size={20} />
                <div>
                  <h3 className="font-bold">{ed.degree}</h3>
                  <p className="muted text-sm">{ed.school}</p>
                  <p className="text-sm mt-1">{ed.period} · {ed.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <span className="section-eyebrow">{t('certifications')}</span>
          <div className="card p-5 mt-6 space-y-3">
            {certs.map((c, i) => (
              <div key={i} className="flex items-start gap-2.5 text-sm">
                <Award className="shrink-0 mt-0.5" style={{ color: 'var(--brand)' }} size={17} />
                <span>{c}</span>
              </div>
            ))}
          </div>
          <span className="section-eyebrow mt-8 inline-flex">{t('languages')}</span>
          <div className="flex flex-wrap gap-2 mt-5">
            {languages.map((l, i) => <span key={i} className="badge">{l}</span>)}
          </div>
        </div>
      </section>

      {/* ---------- CONTACT CTA ---------- */}
      <section className="animate-fade-in">
        <div className="card p-8 text-center" style={{ background: 'linear-gradient(120deg, color-mix(in srgb, var(--brand) 10%, var(--surface)), color-mix(in srgb, var(--brand-2) 10%, var(--surface)))' }}>
          <h2 className="text-2xl font-bold">{t('contactMe')}</h2>
          <p className="muted mt-2">{t('availability')}</p>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <a href={`mailto:${t('email')}`} className="btn btn-primary"><Mail size={17} /> {t('email')}</a>
            <a href={t('linkedin')} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Linkedin size={17} /> LinkedIn</a>
          </div>
        </div>
      </section>
    </div>
  );
}
