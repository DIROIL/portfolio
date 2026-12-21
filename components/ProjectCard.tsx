'use client';
import { motion } from 'framer-motion';
import { Github, ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  tags?: string[];
  link?: string;
  viewLabel?: string;
}

export default function ProjectCard({ title, description, tags = [], link, viewLabel = 'View code' }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="card card-hover p-5 flex flex-col h-full"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-bold leading-snug">{title}</h3>
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" aria-label={title} className="shrink-0 muted hover:opacity-70">
            <ArrowUpRight size={18} />
          </a>
        )}
      </div>

      <p className="muted text-sm mt-2 flex-1">{description}</p>

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-4">
          {tags.map((tag, i) => (
            <span key={i} className="badge badge-brand">{tag}</span>
          ))}
        </div>
      )}

      {link && (
        <a href={link} target="_blank" rel="noopener noreferrer" className="link-accent text-sm inline-flex items-center gap-1 mt-4">
          <Github size={15} /> {viewLabel}
        </a>
      )}
    </motion.div>
  );
}
