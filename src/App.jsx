
import { useState } from "react";
import PropTypes from "prop-types";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaVuejs,
  FaBootstrap,
  FaNodeJs,
  FaPhp,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaDocker,
  FaUbuntu,
  FaCloud,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

import {
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiNestjs,
  SiLaravel,
  SiSymfony,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiTypeorm,
  SiPrisma,
  SiRabbitmq,
  SiGrafana,
  SiMinio,
  SiJira,
  SiExpo,
  SiPostman,
} from "react-icons/si";

const projects = [
  {
    name: "Final Expense / InsureMe Now",
    category: "Professional project",
    description:
      "Backend services supporting insurance workflows, agent-based operations, document generation and integrations.",
    technologies: ["NestJS", "RabbitMQ", "PostgreSQL", "MongoDB"],
    featured: true,
    private: true,
  },
  {
    name: "MovieVerse",
    category: "Personal project",
    description:
      "A movie discovery application featuring trending movies, search, filtering, detailed movie pages and favorites.",
    technologies: ["React", "TypeScript", "TMDB API", "Tailwind CSS"],
    github: "https://github.com/hissoune",
  },
  {
    name: "Task Manager",
    category: "Learning project",
    description:
      "A task management application built to explore Laravel architecture, authentication, API development and database relationships.",
    technologies: ["Laravel", "PHP", "Sanctum", "PostgreSQL"],
    github: "https://github.com/hissoune",
  },
  {
    name: "FedOps",
    category: "Personal project",
    description:
      "A mobile application with role-based access and backend services for managing operational workflows.",
    technologies: ["React Native", "Expo", "NestJS", "Prisma"],
  },
];

const skillGroups = [
  {
    title: "Frontend Development",
    skills: [
      { name: "HTML5", Icon: FaHtml5 },
      { name: "CSS3", Icon: FaCss3Alt },
      { name: "JavaScript", Icon: FaJs },
      { name: "TypeScript", Icon: SiTypescript },
      { name: "React", Icon: FaReact },
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "Vue.js", Icon: FaVuejs },
      { name: "Tailwind CSS", Icon: SiTailwindcss },
      { name: "Bootstrap", Icon: FaBootstrap },
    ],
  },
  {
    title: "Backend Development",
    skills: [
      { name: "Node.js", Icon: FaNodeJs },
      { name: "Express.js", Icon: SiExpress },
      { name: "NestJS", Icon: SiNestjs },
      { name: "PHP", Icon: FaPhp },
      { name: "Laravel", Icon: SiLaravel },
      { name: "Symfony", Icon: SiSymfony },
      { name: "Python", Icon: FaPython },
      { name: "REST APIs", Icon: SiPostman },
    ],
  },
  {
    title: "Databases & Messaging",
    skills: [
      { name: "MongoDB", Icon: SiMongodb },
      { name: "PostgreSQL", Icon: SiPostgresql },
      { name: "MySQL", Icon: SiMysql },
      { name: "TypeORM", Icon: SiTypeorm },
      { name: "Prisma", Icon: SiPrisma },
      { name: "RabbitMQ", Icon: SiRabbitmq },
    ],
  },
  {
    title: "DevOps & Tools",
    skills: [
      { name: "Git", Icon: FaGitAlt },
      { name: "GitHub", Icon: FaGithub },
      { name: "Docker", Icon: FaDocker },
      { name: "Ubuntu", Icon: FaUbuntu },
      { name: "Grafana", Icon: SiGrafana },
      { name: "Jira", Icon: SiJira },
      { name: "Heroku", Icon: FaCloud },
      { name: "MinIO", Icon: SiMinio },
      { name: "Expo", Icon: SiExpo },
    ],
  },
];

const experiences = [
  {
    company: "Orbus Marketing",
    role: "Full-Stack Developer",
    period: "Apr 2025 — Oct 2026",
    type: "Professional experience",
    description:
      "Contributed to full-stack application development, working across frontend and backend technologies.",
    technologies: ["React", "Node.js", "NestJS", "SQL", "Grafana"],
  },
  {
    company: "Ecowatt",
    role: "Full-Stack Web Development Intern",
    period: "May 2024 — Jul 2024",
    type: "Internship · 2 months",
    description:
      "Worked on web applications for solar energy services, contributing to frontend development and backend integration.",
    technologies: ["Laravel", "React", "REST APIs"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-indigo-400">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 leading-7 text-slate-400">{description}</p>
      )}
    </div>
  );
}

SectionHeading.propTypes = {
  eyebrow: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
};

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    ["About", "#about"],
    ["Experience", "#experience"],
    ["Projects", "#projects"],
    ["Skills", "#skills"],
    ["Contact", "#contact"],
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-[#09090f] font-sans text-slate-300 selection:bg-indigo-500/30">

      {/* Navigation */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#09090f]/85 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="#home" className="text-xl font-bold tracking-tight text-white">
            KH<span className="text-indigo-400">.</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navItems.map(([label, link]) => (
              <a
                key={label}
                href={link}
                className="text-sm transition hover:text-indigo-400"
              >
                {label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden rounded-full border border-indigo-400/40 px-5 py-2 text-sm text-indigo-300 transition hover:bg-indigo-500 hover:text-white md:block"
          >
            Let&apos;s talk
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-2xl text-white md:hidden"
            aria-label="Toggle navigation"
          >
            {isOpen ? "×" : "☰"}
          </button>
        </nav>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-white/5 bg-[#09090f] md:hidden"
            >
              <div className="flex flex-col gap-5 px-6 py-6">
                {navItems.map(([label, link]) => (
                  <a
                    key={label}
                    href={link}
                    onClick={() => setIsOpen(false)}
                    className="text-sm hover:text-indigo-400"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* Hero */}
        <section
          id="home"
          className="relative flex min-h-[90vh] items-center px-6 pt-28"
        >
          <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-indigo-600/10 blur-[130px]" />

          <div className="mx-auto w-full max-w-6xl">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.7 }}
            >
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-10 bg-indigo-400" />
                <span className="text-sm tracking-widest text-indigo-300">
                  FULL-STACK DEVELOPER
                </span>
              </div>

              <h1 className="max-w-4xl text-5xl font-semibold leading-[1.12] tracking-tight text-white md:text-7xl lg:text-8xl">
                Building software
                <br />
                <span className="text-slate-500">that solves</span>
                <br />
                real problems<span className="text-indigo-400">.</span>
              </h1>

              <p className="mt-8 max-w-xl text-base leading-8 text-slate-400 md:text-lg">
                I&apos;m Khalid Hissoune, a Full-Stack Developer with professional
                experience building web applications using React, Node.js,
                NestJS and modern backend technologies.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="rounded-full bg-indigo-500 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-indigo-400"
                >
                  Explore my work ↗
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-white/15 px-7 py-3.5 text-sm transition hover:border-indigo-400 hover:text-white"
                >
                  Get in touch
                </a>
              </div>

              <div className="mt-16 flex flex-wrap gap-8 border-t border-white/10 pt-8">
                <div>
                  <p className="text-2xl font-semibold text-white">1.5+</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Years of professional experience
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-semibold text-white">Full Stack</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Frontend & Backend
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-semibold text-white">Morocco</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Open to opportunities
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-t border-white/[0.06] px-6 py-28">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
            <div>
              <SectionHeading
                eyebrow="01 / About me"
                title="A little about my journey."
              />
              <p className="leading-8 text-slate-400">
                I&apos;m a software developer focused on building useful,
                maintainable and scalable applications. My experience spans
                frontend development, backend services, API integrations
                and database-driven systems.
              </p>
              <p className="mt-5 leading-8 text-slate-400">
                I enjoy understanding how systems work behind the scenes,
                solving technical problems and continuously improving my
                engineering skills.
              </p>
              <a
                href="https://github.com/hissoune"
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-sm text-indigo-400 hover:text-indigo-300"
              >
                Explore my GitHub <FaArrowUpRightFromSquare />
              </a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#11111b] p-8 md:p-10">
              <p className="text-sm text-slate-500">My approach</p>
              <div className="mt-8 space-y-8">
                {[
                  ["01", "Understand the problem", "Start with the actual requirements."],
                  ["02", "Build with purpose", "Choose the right tools and architecture."],
                  ["03", "Keep improving", "Write maintainable code and learn continuously."],
                ].map(([number, title, description]) => (
                  <div key={number} className="flex gap-5">
                    <span className="text-sm text-indigo-400">{number}</span>
                    <div>
                      <h3 className="font-medium text-white">{title}</h3>
                      <p className="mt-2 text-sm text-slate-500">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section
          id="experience"
          className="border-t border-white/[0.06] bg-[#0c0c14] px-6 py-28"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="02 / Experience"
              title="Where I've worked."
              description="My professional journey and hands-on development experience."
            />

            <div className="space-y-5">
              {experiences.map((job, index) => (
                <motion.div
                  key={job.company}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="grid gap-6 rounded-2xl border border-white/[0.08] bg-[#11111b] p-7 md:grid-cols-[1fr_2fr]"
                >
                  <div>
                    <p className="text-sm text-indigo-400">{job.period}</p>
                    <p className="mt-2 text-xs text-slate-500">{job.type}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-white">{job.role}</h3>
                    <p className="mt-1 text-slate-400">{job.company}</p>
                    <p className="mt-5 text-sm leading-7 text-slate-400">
                      {job.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {job.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-white/[0.05] px-3 py-1 text-xs text-slate-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-white/[0.06] px-6 py-28">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="03 / Selected work"
              title="Projects I've worked on."
              description="A selection of professional, personal and learning projects."
            />

            <div className="grid gap-5 md:grid-cols-2">
              {projects.map((project, index) => (
                <motion.article
                  key={project.name}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="group flex flex-col rounded-2xl border border-white/[0.08] bg-[#11111b] p-7 transition hover:border-indigo-400/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-indigo-400">
                      {project.category}
                    </span>
                    <span className="text-slate-600 transition group-hover:text-indigo-400">
                      <FaArrowUpRightFromSquare />
                    </span>
                  </div>

                  <h3 className="mt-8 text-2xl font-semibold text-white">
                    {project.name}
                  </h3>

                  <p className="mt-4 min-h-20 text-sm leading-7 text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] px-2.5 py-1 text-xs text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-7">
                    {project.private ? (
                      <span className="text-xs text-slate-500">
                        Private project
                      </span>
                    ) : project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-indigo-400 hover:text-white"
                      >
                        GitHub profile <FaArrowUpRightFromSquare />
                      </a>
                    ) : (
                      <span className="text-xs text-slate-500">
                        Project in development
                      </span>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section
          id="skills"
          className="border-t border-white/[0.06] bg-[#0c0c14] px-6 py-28"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="04 / Technical skills"
              title="Technologies I work with."
              description="Tools and technologies I've used across professional work and personal projects."
            />

            <div className="grid gap-5 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-2xl border border-white/[0.08] bg-[#11111b] p-7"
                >
                  <h3 className="mb-7 text-lg font-medium text-white">
                    {group.title}
                  </h3>
                  <div className="grid grid-cols-2 gap-5">
                    {group.skills.map(({ name, Icon }) => (
                      <div key={name} className="flex items-center gap-3">
                        <Icon className="text-xl text-indigo-400" />
                        <span className="text-sm text-slate-400">{name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-white/[0.06] px-6 py-32">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-5 text-sm uppercase tracking-[0.25em] text-indigo-400">
              05 / Get in touch
            </p>
            <h2 className="text-4xl font-semibold tracking-tight text-white md:text-6xl">
              Have a project in mind?
              <br />
              <span className="text-slate-500">Let&apos;s talk.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl leading-8 text-slate-400">
              I&apos;m open to discussing new opportunities, interesting projects
              and collaborations.
            </p>

            <a
              href="mailto:khalidhissoune962@gmail.com"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-indigo-500 px-8 py-4 text-sm font-medium text-white transition hover:bg-indigo-400"
            >
              <FaEnvelope /> Get in touch
            </a>

            <div className="mt-14 flex justify-center gap-7 text-xl">
              <a
                href="https://github.com/hissoune"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="transition hover:text-indigo-400"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/khalid-hissoune/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="transition hover:text-indigo-400"
              >
                <FaLinkedin />
              </a>
              <a
                href="mailto:khalidhissoune962@gmail.com"
                aria-label="Email"
                className="transition hover:text-indigo-400"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-slate-600 md:flex-row">
          <p>© {new Date().getFullYear()} Khalid Hissoune. All rights reserved.</p>
          <a href="#home" className="transition hover:text-indigo-400">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
