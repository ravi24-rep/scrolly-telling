import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Binary,
  Briefcase,
  Code2,
  Cpu,
  Download,
  GitBranch,
  Globe,
  GraduationCap,
  Rocket,
  Sparkles,
  Terminal,
  User,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const education = [
  {
    period: "2021 - Present",
    school: "Anna University",
    degree: "Bachelor of Engineering in Computer Science and Engineering",
    detail: "CGPA: 7.9",
  },
  {
    period: "2020 - 2021",
    school: "SHNV Hr Sec School",
    degree: "Higher Secondary",
    detail: "Percentage: 74.13%",
  }
];

const experience = [
  {
    role: "Blockchain Intern",
    company: "GateWay Solutions",
    period: "Jul 2024 - Aug 2024",
    description:
      "Gained hands-on exposure to smart contracts, decentralized applications, and the core thinking behind blockchain product development.",
    stack: ["Smart Contracts", "DApps", "Blockchain"],
    focus:
      "Learned how decentralized products connect contract logic, app flows, and real-world use cases.",
  },
  {
    role: "Angular Developer Intern",
    company: "Anjana InfoTech",
    period: "May 2023 - Aug 2023",
    description:
      "Built practical experience creating dynamic web applications with Angular, component-driven UI, and structured frontend workflows.",
    stack: ["Angular", "Dynamic UI", "Component Architecture"],
    focus:
      "Strengthened frontend implementation skills by turning requirements into interactive, maintainable interfaces.",
  },
];

const skills = {
  "Frontend": ["React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript"],
  "UI / UX": ["Responsive Design", "Framer Motion Animations", "Parallax Effects", "Interactive UI", "GSAP"],
  "Backend": ["Node.js", "API Development", "Authentication Systems", "Order Processing Logic", "Firebase"],
  "Optimization": ["SEO", "Performance Optimization", "Lighthouse Optimization", "Product Thinking"],
  "Tools & Deployment": ["Git & GitHub", "Vercel Deployment", "VS Code", "Figma"],
  "AI & Core": ["AI Prompt Engineering", "Cursor", "Copilot", "Python", "C/C++", "Java"]
};

const developerSignals = [
  {
    label: "current_role",
    value: "BE CSE graduate currently freelancing on modern web and interface projects.",
  },
  {
    label: "primary_stack",
    value: `${skills.Frontend[0]} / ${skills.Frontend[2]} / ${skills["UI / UX"][4]} / ${skills.Backend[0]}`,
  },
  {
    label: "build_mode",
    value: "Responsive UI, motion-heavy polish, and team-first execution.",
  },
];

const developerFocus = [
  {
    icon: Code2,
    title: "Frontend Systems",
    detail:
      "Builds interfaces with strong hierarchy, motion, and a clean user flow from first glance to final interaction.",
  },
  {
    icon: Cpu,
    title: "Fast Learning Loop",
    detail:
      "Explores new tools quickly, especially AI-assisted workflows, backend logic, and modern web engineering patterns.",
  },
  {
    icon: GitBranch,
    title: "Collaborative Energy",
    detail:
      "Contributes actively in teams, keeps momentum high, and enjoys helping people push shared work across the line.",
  },
];

const developerSnapshot = [
  'const developer = {',
  '  name: "Ravi Kumar",',
  '  role: "Freelance Developer / BE CSE Graduate",',
  '  focus: ["interactive UI", "motion systems", "clean implementation"],',
  '  currentlyBuilding: ["freelance projects", "AI workflows", "better product thinking"],',
  '  collaboration: "team-first",',
  '  mode: "ultra-developer"',
  "};",
];

const activeModules = [
  ...skills.Frontend.slice(0, 3),
  ...skills.Backend.slice(0, 2),
  ...skills["AI & Core"].slice(0, 2),
];

const resumeHref = `${import.meta.env.BASE_URL}Ravikumar%20Software%20developer%20Resume.pdf`;
const projectInquiryHref =
  "mailto:ravidynamo1924@gmail.com?subject=Project%20Inquiry&body=Hi%20Ravi,%20I%20would%20like%20to%20discuss%20a%20project%20with%20you.";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Multi-layer Parallax Elements
    const parallaxElements = gsap.utils.toArray(".parallax-el");
    parallaxElements.forEach((el: any) => {
      const speed = el.dataset.speed || 1;
      gsap.to(el, {
        y: () => (1 - parseFloat(speed)) * (window.innerHeight * 0.8),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        }
      });
    });

    // 3D Card Reveal Animations
    const cards = gsap.utils.toArray(".reveal-card");
    cards.forEach((card: any) => {
      gsap.from(card, {
        opacity: 0,
        y: 100,
        rotationX: 15,
        transformPerspective: 1000,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
        }
      });
    });

    // Floating animation for background icons
    gsap.to(".float-icon", {
      y: -20,
      rotation: 10,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.5
    });

  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="about" className="py-32 bg-[#020617] text-slate-300 relative z-50 overflow-hidden min-h-[150vh]">

      {/* --- LAYER 1: Deep Background Parallax --- */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-[0.03] parallax-el" data-speed="0.2">
        <h1 className="text-[20vw] font-black tracking-tighter text-white whitespace-nowrap" style={{ WebkitTextStroke: '2px white', color: 'transparent' }}>
          DEV MODE
        </h1>
      </div>

      {/* --- LAYER 2: Glowing Orbs & Gradients --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[10%] left-[5%] w-[40rem] h-[40rem] bg-orange-600/10 rounded-full blur-[120px] parallax-el" data-speed="0.4" />
        <div className="absolute bottom-[20%] right-[5%] w-[35rem] h-[35rem] bg-red-600/10 rounded-full blur-[100px] parallax-el" data-speed="0.6" />
        <div className="absolute top-[50%] left-[40%] w-[30rem] h-[30rem] bg-blue-600/5 rounded-full blur-[80px] parallax-el" data-speed="0.8" />
      </div>

      {/* --- LAYER 3: Floating Foreground Icons --- */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <Sparkles className="absolute top-[15%] right-[15%] w-12 h-12 text-orange-400/30 float-icon parallax-el" data-speed="1.5" />
        <Globe className="absolute top-[45%] left-[8%] w-16 h-16 text-red-400/20 float-icon parallax-el" data-speed="1.8" />
        <Rocket className="absolute bottom-[15%] right-[25%] w-14 h-14 text-blue-400/20 float-icon parallax-el" data-speed="1.3" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-30">

        <div className="text-center mb-24 reveal-card">
          <div className="font-code inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-[0.7rem] uppercase tracking-[0.35em] text-cyan-100">
            <span className="dev-status h-2.5 w-2.5 rounded-full bg-emerald-300" />
            Ultra Developer Mode Enabled
          </div>
          <h2 className="mt-6 bg-gradient-to-r from-white via-slate-100 to-slate-500 bg-clip-text text-5xl font-black tracking-tighter text-transparent md:text-7xl">
            about_and_experience.tsx
          </h2>
          <p className="font-code mt-5 text-sm text-slate-400 md:text-base">
            {"const profile = build({ curious: true, collaborative: true, shipping: true });"}
          </p>
        </div>

        <div className="mb-8 grid gap-4 reveal-card md:grid-cols-2">
          <a
            href={resumeHref}
            download="Ravi_Kumar_Resume.pdf"
            className="group flex items-center gap-4 rounded-[1.75rem] border border-orange-400/25 bg-gradient-to-r from-orange-500/20 via-orange-500/10 to-red-500/10 px-6 py-5 shadow-[0_20px_50px_rgba(249,115,22,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-300/50 hover:shadow-[0_24px_60px_rgba(249,115,22,0.2)]"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-orange-300/20 bg-orange-400/15 text-orange-100">
              <Download size={22} />
            </span>
            <span>
              <span className="block text-lg font-bold text-white">Download Resume</span>
              <span className="font-code mt-1 block text-sm uppercase tracking-[0.2em] text-orange-100/70">
                Quick access to profile PDF
              </span>
            </span>
          </a>

          <a
            href={projectInquiryHref}
            className="group flex items-center gap-4 rounded-[1.75rem] border border-cyan-400/25 bg-cyan-400/[0.08] px-6 py-5 shadow-[0_20px_50px_rgba(34,211,238,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/45 hover:bg-cyan-400/[0.12]"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-400/15 text-cyan-100">
              <Briefcase size={22} />
            </span>
            <span>
              <span className="block text-lg font-bold text-white">Reach Out for a Project</span>
              <span className="font-code mt-1 block text-sm uppercase tracking-[0.2em] text-cyan-100/70">
                Freelance work and collaboration
              </span>
            </span>
          </a>
        </div>

        {/* Developer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          <div className="order-1 lg:col-span-12 reveal-card parallax-el" data-speed="0.95">
            <div className="dev-panel dev-grid h-full overflow-hidden rounded-[2rem] border border-cyan-400/20">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                  <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                  <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                </div>
                <div className="font-code text-[0.72rem] uppercase tracking-[0.32em] text-cyan-100/80">
                  profile.runtime.ts
                </div>
                <div className="font-code hidden items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[0.68rem] uppercase tracking-[0.28em] text-emerald-100 sm:flex">
                  <span className="dev-status h-2 w-2 rounded-full bg-emerald-300" />
                  online
                </div>
              </div>

              <div className="grid xl:grid-cols-[minmax(0,1.15fr)_minmax(20rem,0.85fr)]">
                <div className="relative border-b border-white/10 p-6 md:border-b-0 md:border-r md:p-8 lg:p-10">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent opacity-70" />

                  <div className="flex flex-col items-start gap-6 lg:flex-row">
                    <div className="relative shrink-0">
                      <div className="absolute -inset-3 rounded-[2rem] bg-cyan-400/10 blur-2xl opacity-70 transition-opacity duration-500 hover:opacity-100" />
                      <div className="relative rounded-[1.75rem] border border-cyan-400/30 bg-slate-950/80 p-2 shadow-[0_0_0_1px_rgba(15,23,42,0.6),0_20px_40px_rgba(8,145,178,0.15)]">
                        <div className="rounded-[1.2rem] border border-white/10 bg-[#040b18] p-3">
                          <img
                            src="https://github.com/ravi24-rep.png"
                            alt="Ravi"
                            className="h-32 w-32 rounded-[1rem] object-cover transition-transform duration-700 hover:scale-105 md:h-40 md:w-40"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 text-center md:text-left">
                      <div className="mb-4 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                        <span className="font-code rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[0.68rem] uppercase tracking-[0.28em] text-cyan-100">
                          ravi.init()
                        </span>
                        <span className="font-code rounded-full border border-orange-400/20 bg-orange-400/10 px-3 py-1 text-[0.68rem] uppercase tracking-[0.28em] text-orange-100">
                          freelance_mode
                        </span>
                        <span className="font-code rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[0.68rem] uppercase tracking-[0.28em] text-emerald-100">
                          be_cse_grad
                        </span>
                      </div>

                      <div className="flex flex-col items-center gap-4 md:flex-row md:items-center md:justify-start">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-200">
                          <User size={24} />
                        </div>
                        <div>
                          <h3 className="text-3xl md:text-4xl font-black tracking-tight text-white">About Me</h3>
                          <p className="font-code mt-2 text-sm text-cyan-100/80 md:text-base">
                            Frontend systems, interactive interfaces, and a team-first engineering mindset.
                          </p>
                        </div>
                      </div>

                      <p className="mt-6 text-base leading-relaxed text-slate-300 md:text-lg">
                        I am a BE CSE graduate currently doing freelance work and building software that feels sharp,
                        responsive, and alive. I like turning ideas into polished interfaces, learning fast on real
                        projects, and bringing steady energy to every collaboration so the final build ships better.
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                    {developerSignals.map((signal) => (
                      <div
                        key={signal.label}
                        className="rounded-2xl border border-white/10 bg-slate-950/55 p-4 backdrop-blur"
                      >
                        <p className="font-code text-[0.68rem] uppercase tracking-[0.32em] text-slate-500">
                          {signal.label}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-slate-100">{signal.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {developerFocus.map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.title}
                          className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/25 hover:bg-cyan-400/[0.05]"
                        >
                          <div className="mb-4 inline-flex rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3 text-cyan-200">
                            <Icon size={18} />
                          </div>
                          <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                          <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.detail}</p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <span className="font-code rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.28em] text-cyan-100">
                      available_for_freelance = true
                    </span>
                    <span className="font-code rounded-full border border-orange-400/20 bg-orange-400/10 px-4 py-2 text-xs uppercase tracking-[0.28em] text-orange-100">
                      completed_be_cse
                    </span>
                    <span className="font-code rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs uppercase tracking-[0.28em] text-emerald-100">
                      open_for_project_inquiries
                      <span className="dev-caret text-emerald-200">_</span>
                    </span>
                  </div>
                </div>

                <div className="p-6 md:p-8 lg:p-10">
                  <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#020816]/90 shadow-inner">
                    <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                      <div className="font-code flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.3em] text-cyan-100">
                        <Terminal size={14} />
                        live_profile.json
                      </div>
                      <div className="font-code text-[0.68rem] uppercase tracking-[0.24em] text-slate-500">
                        readonly
                      </div>
                    </div>

                    <div className="space-y-2 px-4 py-5 font-code text-sm leading-7">
                      {developerSnapshot.map((line, index) => (
                        <div key={line} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-4">
                          <span className="text-slate-600">{String(index + 1).padStart(2, "0")}</span>
                          <span className="break-words text-slate-200">{line}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 rounded-[1.5rem] border border-emerald-400/15 bg-emerald-400/[0.05] p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-code text-[0.72rem] uppercase tracking-[0.3em] text-emerald-100">
                        active modules
                      </span>
                      <Binary size={18} className="text-emerald-300/70" />
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {activeModules.map((module) => (
                        <span
                          key={module}
                          className="font-code rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[0.68rem] uppercase tracking-[0.22em] text-emerald-50"
                        >
                          {module}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 rounded-[1.5rem] border border-orange-400/15 bg-orange-400/[0.05] p-5">
                    <p className="font-code text-[0.72rem] uppercase tracking-[0.3em] text-orange-100">
                      current output
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      Freelancing on modern web projects, designing motion-rich interfaces, and sharpening the toolkit
                      behind every client build.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div id="experience" className="order-2 lg:col-span-12 reveal-card parallax-el" data-speed="0.9">
            <div className="dev-panel dev-grid h-full overflow-hidden rounded-[2rem] border border-cyan-400/20">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
                <div className="font-code flex items-center gap-3 text-[0.72rem] uppercase tracking-[0.32em] text-cyan-100/80">
                  <Briefcase size={15} />
                  experience.log
                </div>
                <div className="font-code rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1 text-[0.68rem] uppercase tracking-[0.24em] text-blue-100">
                  {experience.length} runtime entries
                </div>
              </div>

              <div className="space-y-8 p-6 md:p-8 lg:p-10">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-200">
                      <Terminal size={24} />
                    </div>
                    <div>
                      <h3 className="text-3xl font-black text-white">Experience</h3>
                      <p className="font-code mt-2 text-sm text-slate-400">
                        Clean, readable milestone cards with developer-mode detail.
                      </p>
                    </div>
                  </div>

                  <div className="font-code flex flex-wrap gap-2 text-[0.68rem] uppercase tracking-[0.24em]">
                    <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-cyan-100">
                      internships
                    </span>
                    <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-emerald-100">
                      learning in public
                    </span>
                  </div>
                </div>

                <div className="grid gap-6 xl:grid-cols-2">
                  {experience.map((exp, index) => (
                    <article
                      key={`${exp.company}-${exp.period}`}
                      className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-slate-950/75"
                    >
                      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
                      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-cyan-400 via-blue-400 to-transparent opacity-80" />

                      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                        <div className="flex items-start gap-4">
                          <div className="font-code mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-sm text-cyan-100">
                            {String(index + 1).padStart(2, "0")}
                          </div>

                          <div>
                            <div className="flex flex-wrap items-center gap-3">
                              <span className="font-code rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.68rem] uppercase tracking-[0.28em] text-slate-400">
                                internship
                              </span>
                              <span className="font-code rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1 text-[0.68rem] uppercase tracking-[0.28em] text-blue-100">
                                {exp.period}
                              </span>
                            </div>

                            <h4 className="mt-4 text-2xl font-black tracking-tight text-white">{exp.role}</h4>
                            <p className="font-code mt-2 flex items-center gap-2 text-sm text-cyan-200">
                              <GitBranch size={14} />
                              {exp.company}
                            </p>
                          </div>
                        </div>
                      </div>

                      <p className="mt-5 text-sm leading-relaxed text-slate-300">{exp.description}</p>

                      <div className="mt-5 rounded-[1.25rem] border border-cyan-400/15 bg-cyan-400/[0.05] p-4">
                        <p className="font-code text-[0.68rem] uppercase tracking-[0.24em] text-cyan-100/80">
                          execution summary
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-200">{exp.focus}</p>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {exp.stack.map((tag) => (
                          <span
                            key={tag}
                            className="font-code rounded-full border border-cyan-400/15 bg-cyan-400/[0.06] px-3 py-1 text-[0.68rem] uppercase tracking-[0.22em] text-cyan-50"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
                  <p className="font-code text-xs uppercase tracking-[0.24em] text-slate-400">
                    next_up: build more production-grade web experiences
                    <span className="dev-caret text-cyan-300">_</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Education (Right Column, Faster Speed for Parallax Offset) */}
          <div className="order-3 lg:col-span-5 reveal-card parallax-el" data-speed="1.1">
            <div className="h-full bg-slate-900/40 backdrop-blur-2xl p-10 rounded-[2rem] border border-white/10 shadow-2xl hover:border-red-500/30 transition-colors group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-[60px] -translate-y-1/2 translate-x-1/2 group-hover:bg-red-500/20 transition-colors duration-700" />

              <div className="flex items-center gap-4 mb-8 relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-red-500/20 flex items-center justify-center border border-red-500/30 text-red-400">
                  <GraduationCap size={28} />
                </div>
                <h3 className="text-3xl font-bold text-white">Education</h3>
              </div>

              <div className="space-y-8 relative z-10">
                {education.map((edu, i) => (
                  <div key={i} className="relative pl-6 border-l-2 border-slate-800 group-hover:border-red-500/30 transition-colors">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#020617] border-2 border-red-500" />
                    <span className="text-red-400 font-mono text-sm mb-1 block">{edu.period}</span>
                    <h4 className="text-xl font-bold text-white mb-1">{edu.school}</h4>
                    <p className="text-slate-400 text-sm mb-2">{edu.degree}</p>
                    <p className="text-red-200 font-medium text-sm bg-red-500/10 inline-block px-3 py-1 rounded-full border border-red-500/20">{edu.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Skills (Right Column, Faster Speed) */}
          <div id="skills" className="order-4 lg:col-span-7 reveal-card parallax-el" data-speed="1.05">
            <div className="h-full bg-slate-900/40 backdrop-blur-2xl p-10 rounded-[2rem] border border-white/10 shadow-2xl hover:border-blue-500/30 transition-colors group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[60px] -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-500/20 transition-colors duration-700" />

              <div className="flex items-center gap-4 mb-8 relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center border border-blue-500/30 text-blue-400">
                  <Code2 size={28} />
                </div>
                <h3 className="text-3xl font-bold text-white">Technical Skills</h3>
              </div>

              <div className="grid grid-cols-1 gap-6 relative z-10 w-full mb-4">
                {[
                  { name: "Frontend (React, Next.js)", level: 90, color: "from-blue-500 to-cyan-400" },
                  { name: "Backend (Node.js, APIs)", level: 85, color: "from-green-500 to-emerald-400" },
                  { name: "UI/UX & Animations (GSAP)", level: 95, color: "from-blue-500 to-red-400" },
                  { name: "Optimization & SEO", level: 80, color: "from-orange-500 to-yellow-400" },
                  { name: "AI Core & Tools", level: 85, color: "from-orange-500 to-blue-500" },
                ].map((skill, i) => (
                  <div key={i} className="group/skill relative">
                    <div className="flex justify-between mb-2">
                       <span className="text-sm font-medium text-slate-300 font-mono group-hover/skill:text-white transition-colors">{skill.name}</span>
                       <span className="text-sm font-bold text-slate-400 group-hover/skill:text-blue-400 transition-colors">{skill.level}%</span>
                    </div>
                    <div className="h-3 w-full bg-[#020617] rounded-full overflow-hidden border border-white/5 shadow-inner">
                       <div 
                         className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative overflow-hidden`}
                         style={{ width: `${skill.level}%` }}
                       >
                         <div className="absolute top-0 bottom-0 left-[-100%] w-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-[shimmer_2s_infinite]" />
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
