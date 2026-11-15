/**
 * One-time seed: migrates current hardcoded portfolio data into Neon.
 * Usage:  DATABASE_URL=... npx tsx scripts/seed.ts
 * Idempotent: skips seeding if projects table already has rows.
 */
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { projects, skills, timelineItems, blogs, siteConfig, socialLinks } from "../src/db/schema";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL is required");

const db = drizzle(neon(connectionString));

async function main() {
  const existing = await db.select({ id: projects.id }).from(projects).limit(1);
  if (existing.length > 0) {
    console.log("Data already seeded — skipping.");
    return;
  }

  await db.insert(siteConfig).values({
    id: 1,
    title: "S Sridinesh | Full-Stack Developer | React, Node.js, TypeScript",
    description:
      "S Sridinesh is a full-stack developer in Hyderabad specializing in React, Node.js, and TypeScript. Explore projects, skills, and experience.",
    ogImage: "/og-image.png",
    twitterHandle: "@srixdevv",
    authorName: "S Sridinesh",
    authorEmail: "santhisridinesh@gmail.com",
    locationCity: "Hyderabad",
    locationRegion: "Telangana",
    locationCountry: "India",
    phone: "+91 9949887000",
  });

  await db.insert(socialLinks).values([
    { platform: "email", label: "Send Email", url: "mailto:santhisridinesh@gmail.com", icon: "mail", isPrimary: true, sortOrder: 0 },
    { platform: "linkedin", label: "LinkedIn", url: "https://linkedin.com/in/sridinesh07", icon: "linkedin", sortOrder: 1 },
    { platform: "github", label: "GitHub", url: "https://github.com/Sri-dinesh", icon: "github", sortOrder: 2 },
    { platform: "resume", label: "Resume", url: "https://drive.google.com/file/d/1fO-eTQ5husAEKMeuARSghLAoG-TQ913Y/view?usp=sharing", icon: "file-text", sortOrder: 3 },
    { platform: "medium", label: "Medium", url: "https://medium.com/@sridineshS", icon: "globe", sortOrder: 4 },
    { platform: "phone", label: "Phone", url: "tel:+91 9949887000", icon: "smartphone", sortOrder: 5 },
    { platform: "instagram", label: "Instagram", url: "https://www.instagram.com/atomic_coding/", icon: "instagram", sortOrder: 6 },
    { platform: "x", label: "X", url: "https://x.com/srixdevv", icon: "x", sortOrder: 7 },
    { platform: "twitch", label: "Twitch", url: "https://twitch.tv/sridinesh", icon: "wifi", sortOrder: 8 },
  ]);

  await db.insert(skills).values([
    { name: "Java", iconUrl: "https://cdn.simpleicons.org/openjdk/a1a1a6", sortOrder: 0 },
    { name: "Python", iconUrl: "https://cdn.simpleicons.org/python/a1a1a6", sortOrder: 1 },
    { name: "JavaScript", iconUrl: "https://cdn.simpleicons.org/javascript/a1a1a6", sortOrder: 2 },
    { name: "TypeScript", iconUrl: "https://cdn.simpleicons.org/typescript/a1a1a6", sortOrder: 3 },
    { name: "React", iconUrl: "https://cdn.simpleicons.org/react/a1a1a6", sortOrder: 4 },
    { name: "Next.js", iconUrl: "https://cdn.simpleicons.org/nextdotjs/a1a1a6", sortOrder: 5 },
    { name: "Node.js", iconUrl: "https://cdn.simpleicons.org/nodedotjs/a1a1a6", sortOrder: 6 },
    { name: "Express", iconUrl: "https://cdn.simpleicons.org/express/a1a1a6", sortOrder: 7 },
    { name: "PostgreSQL", iconUrl: "https://cdn.simpleicons.org/postgresql/a1a1a6", sortOrder: 8 },
    { name: "MongoDB", iconUrl: "https://cdn.simpleicons.org/mongodb/a1a1a6", sortOrder: 9 },
    { name: "MySQL", iconUrl: "https://cdn.simpleicons.org/mysql/a1a1a6", sortOrder: 10 },
    { name: "Docker", iconUrl: "https://cdn.simpleicons.org/docker/a1a1a6", sortOrder: 11 },
    { name: "Git", iconUrl: "https://cdn.simpleicons.org/git/a1a1a6", sortOrder: 12 },
    { name: "Tailwind CSS", iconUrl: "https://cdn.simpleicons.org/tailwindcss/a1a1a6", sortOrder: 13 },
    { name: "Figma", iconUrl: "https://cdn.simpleicons.org/figma/a1a1a6", sortOrder: 14 },
  ]);

  await db.insert(projects).values([
    {
      title: "SparkCV - AI Resume Builder",
      description: "AI resume builder with real-time editing, ATS optimization for job-ready resume in minutes.",
      language: "NextJS, React, PostgreSQl, Tailwind CSS, Stripe",
      demoUrl: "https://sparkcv.vercel.app/",
      codeUrl: "https://github.com/Sri-dinesh/resume-builder-ai",
      imageUrl: "/images/projects/sparkcv.webp",
      isFeatured: true,
      sortOrder: 0,
    },
    {
      title: "TraceIQ - Code Impact & PR Intelligence",
      description: "Autonomous code impact analysis, AST code graph indexing, and automated pull request review intelligence.",
      language: "TypeScript, Next.js, AST, Python, Tree-sitter",
      demoUrl: "https://traceiqoffi.vercel.app/",
      codeUrl: "https://github.com/Sri-dinesh/traceiq",
      imageUrl: "/images/projects/traceiq.webp",
      sortOrder: 1,
    },
    {
      title: "RecruitAI - Candidate Intelligence Platform",
      description: "A multi-agent candidate intelligence platform that automates technical evaluations, blind screening, and deterministic ATS-ready workflows.",
      language: "Next.js, FastAPI, Python, LangGraph, Supabase",
      demoUrl: "https://recruitaiofficial.vercel.app/",
      codeUrl: "https://github.com/Sri-dinesh/RecruitAI",
      imageUrl: "/images/projects/recruitai.webp",
      sortOrder: 2,
    },
    {
      title: "Orqestra - Timetable & Constraint Solver",
      description: "Intelligent academic timetable generator and conflict-free constraint solver for institutions.",
      language: "Next.js, TypeScript, Tailwind CSS, Web Workers",
      demoUrl: "https://orqestraofficial.vercel.app/",
      codeUrl: "https://github.com/Sri-dinesh/Orqestra",
      imageUrl: "/images/projects/orqestra.webp",
      sortOrder: 3,
    },
    {
      title: "FlowSync - AI Traffic Network Simulation",
      description: "Real-time 3D traffic simulation and optimization platform powered by Dueling Double Deep Q-Networks (D3QN) and Prioritized Experience Replay.",
      language: "Next.js, Three.js, PyTorch, FastAPI, Supabase",
      demoUrl: "https://flowsyncc.vercel.app/",
      codeUrl: "https://github.com/Sri-dinesh/FlowSync",
      imageUrl: "/images/projects/flowsync.webp",
      sortOrder: 4,
    },
    {
      title: "NEO Earth Tracker - Near Earth Objects",
      description: "NEO Tracker is a web application that monitors near-Earth objects using NASA data, providing interactive visualizations, risk assessments, and real-time alerts.",
      language: "React, NASA API, Tailwind CSS",
      demoUrl: "https://neo-earth-tracker.vercel.app/",
      codeUrl: "https://github.com/Sri-dinesh/NEO-tracker",
      imageUrl: "/images/projects/neo-earth.webp",
      sortOrder: 5,
    },
  ]);

  await db.insert(timelineItems).values([
    { type: "education", title: "Bachelor of Technology", organization: "Vardhaman College of Engineering", period: "2025 - 2028", description: "Current CGPA: 7.9", tags: ["Engineering", "Computer Science"], sortOrder: 0 },
    { type: "education", title: "Diploma in Computer Science Engineering", organization: "T.R.R. College of Technology", period: "2022 - 2025", description: "CGPA: 8.8", tags: ["Diploma", "Computer Science"], sortOrder: 1 },
    { type: "experience", title: "Full-Stack Developer Intern", organization: "Happenix", period: "Feb 2026 - Present", description: "Currently working on the development of full-stack applications, focusing on scalable backend architectures and modern frontend frameworks to deliver seamless user experiences.", tags: ["React", "Nest.js", "Next.js"], sortOrder: 2 },
    { type: "experience", title: "Project Intern", organization: "ACTS CDAC HYDERABAD", period: "May 2024 - June 2024", description: "Contributed to the ISEA portal by developing responsive UI components, ensuring high performance, security standards, and cross-browser compatibility.", tags: ["React", "Security", "UI Development"], sortOrder: 3 },
    { type: "experience", title: "UI/UX Designer", organization: "Nousverse LLP", period: "May 2024 - Nov 2024", description: "Designed cross-platform UI/UX solutions, improving engagement by 18%, navigation by 30%, and feedback speed by 25% using Figma and user research.", tags: ["Figma", "UI/UX", "User Design"], sortOrder: 4 },
  ]);

  await db.insert(blogs).values([
    {
      slug: "under-the-hood-of-localhost",
      title: "UNDER THE HOOD OF “LOCALHOST”",
      description:
        "Whether you’re a front-end developer spinning up a React app or a backend engineer building and testing APIs, localhost is where it all begins. But what's actually happening?",
      date: new Date("2025-03-29"),
      mediumUrl: "https://medium.com/@sridineshS/under-the-hood-of-localhost-33c290bd2029",
      isPublished: true,
      content: `Whether you're a front-end developer spinning up a React app or a backend engineer building and testing APIs, localhost is where it all begins. You hit that \`npm run dev\`, and boom - your browser pops open with \`http://localhost:3000\`. But have you ever stopped to wonder what's actually happening under the hood?

### SO, WHAT IS LOCALHOST & WHY DOES IT MATTER?

Localhost isn't just some random word programmers made up - it's a reserved domain name that always points back to your own machine. Think of it as your computer's "home address." No matter where you are in the world, when you type localhost, you're talking to your own device.

Every machine has its own localhost. Ex: If John on his laptop and Jane on her desktop both type localhost, they're each accessing their own devices without interfering with each other.

To truly understand localhost, let's step back and see how a website typically loads:

1. You type \`google.com\` into your browser.
2. Your system checks the DNS (Domain Name System) to translate \`google.com\` into an IP address.
3. That IP address leads you to Google's server, where your request is processed.

But when you type localhost, your computer skips all that. It doesn't query an external DNS server - it already knows that localhost means "right here." It directly routes the request to itself.

### LOCALHOST = 127.0.0.1

Localhost is simply a fancy name for the IP address 127.0.0.1. When you type localhost, your computer looks at its hosts file:

* **On Linux and macOS:** \`/etc/hosts\`
* **On Windows:** \`C:\\Windows\\System32\\drivers\\etc\\hosts\`

In this file, there's an entry like this: \`127.0.0.1 localhost\`

This means localhost is mapped to 127.0.0.1 by the operating system itself. And because 127.0.0.1 is a predefined loopback IP, no lookup is required - it just works.

### CONCLUSION!

Localhost is more than just a convenience - it's a fundamental tool for every developer. Whether you're testing an app, analysing network traffic, or just curious about how the internet works, localhost is always there, looping your requests right back to you.`,
    },
  ]);

  console.log("Seed complete.");
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
