"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Github, FolderGit2, Eye, X } from "lucide-react";
import type { Project } from "@/lib/data/content";

// Concise, balanced 2-line descriptions to guarantee uniform visual weight and zero clutter
const CONCISE_DESCRIPTIONS: Record<string, string> = {
  "SparkCV - AI Resume Builder":
    "AI resume builder with real-time editing and ATS scoring for job-ready resumes in minutes.",
  "TraceIQ - Code Impact & PR Intelligence":
    "Autonomous code impact analysis, AST code graph indexing, and automated PR review intelligence.",
  "RecruitAI - Candidate Intelligence Platform":
    "Multi-agent candidate intelligence platform automating technical evaluations and screening.",
  "FlowSync - AI Traffic Network Simulation":
    "Real-time 3D urban traffic network simulation powered by deep reinforcement learning.",
  "NEO Earth Tracker - Near Earth Objects":
    "Interactive NASA orbital tracker monitoring near-Earth objects with trajectory risk analysis.",
  "Orqestra - Timetable & Constraint Solver":
    "Intelligent academic timetable generator and conflict-free constraint solver for institutions.",
};

export function ProjectList({ projects }: { projects: Project[] }) {
  const [previewImage, setPreviewImage] = useState<{
    url: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    if (!previewImage) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPreviewImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewImage]);

  // Balanced 2-column split (3 on left, 3 on right for 6 projects)
  const midpoint = Math.ceil(projects.length / 2);
  const leftProjects = projects.slice(0, midpoint);
  const rightProjects = projects.slice(midpoint);

  return (
    <div className="w-full">
      <div className="flex items-center gap-2.5 mb-6 group">
        <div className="p-2 rounded-md bg-white/5 border border-white/10 group-hover:border-emerald-500/30 group-hover:bg-emerald-500/10 transition-colors duration-300">
          <FolderGit2 className="w-4 h-4 text-emerald-400" />
        </div>
        <h2 className="text-xl font-bold text-white tracking-tight">
          Projects
        </h2>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-8">
        {/* Left Column (3 projects) */}
        <div className="w-full">
          <div className="relative">
            <div className="absolute left-[11px] top-2 bottom-0 w-px bg-gradient-to-b from-white/10 via-white/5 to-transparent" />
            <div className="space-y-4">
              {leftProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  baseDelay={0}
                  onOpenPreview={(url, title) => setPreviewImage({ url, title })}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (3 projects) */}
        <div className="w-full">
          <div className="relative">
            <div className="absolute left-[11px] top-2 bottom-0 w-px bg-gradient-to-b from-white/10 via-white/5 to-transparent" />
            <div className="space-y-4">
              {rightProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  baseDelay={0.08}
                  onOpenPreview={(url, title) => setPreviewImage({ url, title })}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Screenshot Preview Modal */}
      <AnimatePresence>
        {previewImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={previewImage.title}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-obsidian border border-white/10 rounded-lg overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between p-3.5 border-b border-white/10">
                <h4 className="text-sm font-semibold text-white tracking-tight">
                  {previewImage.title}
                </h4>
                <button
                  type="button"
                  onClick={() => setPreviewImage(null)}
                  className="p-1 rounded text-pearl/60 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                  aria-label="Close preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="relative aspect-video w-full bg-charcoal/20">
                <Image
                  src={previewImage.url}
                  alt={previewImage.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 896px"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  baseDelay,
  onOpenPreview,
}: {
  project: Project;
  index: number;
  baseDelay: number;
  onOpenPreview: (url: string, title: string) => void;
}) {
  const tags = project.language
    ? project.language
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)
    : [];

  const description =
    CONCISE_DESCRIPTIONS[project.title] || project.description || "";

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{
        delay: baseDelay + index * 0.04,
        duration: 0.35,
        ease: "easeOut",
      }}
      className="relative pl-8 group"
    >
      {/* Node on vertical timeline */}
      <div className="absolute left-[11px] top-4 sm:top-5 -translate-x-1/2 flex flex-col items-center">
        <div className="w-2 h-2 rounded-full bg-obsidian border-2 border-white/20 group-hover:border-emerald-500 transition-all duration-300 z-20" />
      </div>

      {/* Card Body - Equal height & minimal compact footprint */}
      <div className="relative p-3.5 sm:p-4 rounded-lg bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300 flex flex-col justify-between h-[164px] sm:h-[156px]">
        <div>
          {/* Header Row: Title & Status Badge */}
          <div className="flex items-center justify-between gap-2 mb-2">
            <h3
              className="text-sm font-bold text-white tracking-tight group-hover:text-emerald-400 transition-colors duration-300 truncate"
              title={project.title}
            >
              {project.title}
            </h3>
            <div className="flex items-center gap-1.5 px-1.5 py-0.5 rounded bg-white/[0.03] border border-white/5 w-fit shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-[9px] font-mono text-pearl/80 tracking-tight">
                {project.isFeatured ? "FEATURED" : "SHIPPED"}
              </span>
            </div>
          </div>

          {/* Description - Clamped to 2 lines for uniform height */}
          <p className="text-xs text-pearl/70 leading-relaxed font-light line-clamp-2 h-[34px] sm:h-[36px] mb-2.5">
            {description}
          </p>

          {/* Tech Stack Tags - Single line with overflow cutoff */}
          {tags.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-hidden h-5 mb-2.5">
              {tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-1.5 py-0.5 rounded-sm text-[9px] font-medium bg-white/[0.03] text-pearl/50 border border-white/5 whitespace-nowrap group-hover:border-white/10 transition-colors"
                >
                  {tag}
                </span>
              ))}
              {tags.length > 4 && (
                <span className="text-[9px] font-mono text-pearl/40 whitespace-nowrap">
                  +{tags.length - 4}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Action Links Row */}
        {(project.demoLink || project.codeLink || project.imageUrl) && (
          <div className="flex items-center gap-3 pt-2 border-t border-white/5 text-[11px] mt-auto">
            {project.demoLink && (
              <a
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-emerald-400 hover:text-emerald-300 transition-colors group/link"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-3 h-3 transform transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            )}
            {project.codeLink && (
              <a
                href={project.codeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-pearl/60 hover:text-white transition-colors"
              >
                <Github className="w-3 h-3" />
                <span>Source</span>
              </a>
            )}
            {project.imageUrl && (
              <button
                type="button"
                onClick={() => onOpenPreview(project.imageUrl!, project.title)}
                className="inline-flex items-center gap-1 font-medium text-pearl/40 hover:text-pearl/80 transition-colors ml-auto cursor-pointer"
              >
                <Eye className="w-3 h-3" />
                <span>Preview</span>
              </button>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
