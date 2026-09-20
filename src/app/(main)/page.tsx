import { ContactForm } from '@/components/contact-form';
import Navbar from '@/components/navbar';
import { Skills } from '@/components/skills';
import { HeroCard } from '@/components/hero-card';
import { TimelineSection } from '@/components/timeline-section';
import { ProjectList } from '@/components/project-list';
import { FreelanceProjects } from '@/components/freelance-projects';
import { GithubCalendarWrapper } from '@/components/github-calendar-wrapper';

import { generateMetadata as generateSeoMetadata } from "@/config/seo";
import { getProjects, getSkills, getTimeline } from "@/lib/data/content";
import {
  getSiteConfig,
  getSocialLinks,
} from "@/lib/data/site-config";

export const revalidate = 60;

export const metadata = generateSeoMetadata();

async function HeroAsync() {
  const config = await getSiteConfig();
  return (
    <HeroCard
      initials="SD"
      name={config?.authorName ?? ""}
      title={config?.heroTitle ?? ""}
      description={config?.heroDescription ?? ""}
      profileImage={config?.avatarUrl ?? undefined}
      resumeUrl={config?.resumeUrl ?? undefined}
    />
  );
}

async function GithubAsync() {
  const social = await getSocialLinks();
  const github = social.find((l) => l.platform === "github");
  const username = github?.url.match(/github\.com\/([^/?#]+)/)?.[1];
  return username ? <GithubCalendarWrapper username={username} /> : null;
}

function BentoGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
      <section
        id="about"
        className="col-span-1 sm:col-span-2 lg:col-span-4 row-span-2 scroll-mt-20"
        aria-labelledby="about-heading"
      >
        <h2 id="about-heading" className="sr-only">
          About Me
        </h2>
        <HeroAsync />
      </section>

      <section
        className="sm:col-span-2 lg:col-span-4 scroll-mt-24"
        id="skills"
        aria-labelledby="skills-heading"
      >
        <h2 id="skills-heading" className="sr-only">
          Skills & Technologies
        </h2>
        <SkillsAsync />
      </section>

      <section
        id="projects"
        className="sm:col-span-2 lg:col-span-4 scroll-mt-24"
        aria-labelledby="projects-heading"
      >
        <h2 id="projects-heading" className="sr-only">
          Projects
        </h2>
        <ProjectListAsync />
      </section>

      <section
        className="sm:col-span-2 lg:col-span-4 scroll-mt-10"
        id="experience"
        aria-labelledby="experience-heading"
      >
        <h2 id="experience-heading" className="sr-only">
          Experience & Education
        </h2>
        <TimelineSectionAsync />
      </section>

      <section
        id="freelance"
        className="sm:col-span-2 lg:col-span-4 scroll-mt-24"
        aria-labelledby="freelance-heading"
      >
        <h2 id="freelance-heading" className="sr-only">
          Freelance Projects
        </h2>
        <FreelanceProjects />
      </section>

      <section
        id="github"
        className="sm:col-span-2 lg:col-span-4 scroll-mt-24"
        aria-labelledby="github-heading"
      >
        <h2 id="github-heading" className="sr-only">
          GitHub Contributions
        </h2>
        <GithubAsync />
      </section>

      <section
        className="sm:col-span-2 lg:col-span-4 scroll-mt-24"
        id="contact"
        aria-labelledby="contact-heading"
      >
        <h2 id="contact-heading" className="sr-only">
          Contact
        </h2>
        <ContactFormAsync />
      </section>
    </div>
  );
}

async function SkillsAsync() {
  const skills = await getSkills();
  return <Skills skills={skills} />;
}

async function ProjectListAsync() {
  const projects = await getProjects();
  return <ProjectList projects={projects} />;
}

async function TimelineSectionAsync() {
  const timelineData = await getTimeline();
  return <TimelineSection timelineData={timelineData} />;
}

async function ContactFormAsync() {
  const [config, social] = await Promise.all([getSiteConfig(), getSocialLinks()]);
  return (
    <ContactForm
      socialLinks={social}
      authorEmail={config?.authorEmail}
      authorName={config?.authorName}
      phone={config?.phone ?? undefined}
    />
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative z-10">
        <BentoGrid />
      </main>
    </>
  );
}
