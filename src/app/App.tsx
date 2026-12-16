import { useState, useEffect, useRef, useCallback, lazy, Suspense } from "react";
import { motion } from "motion/react";
import { RouterProvider, createBrowserRouter, Link } from "react-router";
import imgGaganChandra from "@/imports/LandingPageDesktop/422e911c6e57837b16c7c5dc73cc3a89fd2f9f18.png";
import imgProject1 from "@/imports/LandingPageDesktop/aaea120791c4a47d96151acd7888755432f99206.png";
import imgProject2 from "@/imports/LandingPageDesktop/87fc5c821df969fccb19ab69fd42aeb265a14cf9.png";
import imgProject3 from "@/imports/LandingPageDesktop/68cbdf0453a9f2574f3d880ec8d5759b1bb4aeae.png";
import imgProject4bg from "@/imports/LandingPageDesktop/09fd8159f3d4e8db07c10326ee26a3577607f6c5.png";
import imgProject4overlay from "@/imports/LandingPageDesktop/299b88480097c25f41f4c28291b775b102d53736.png";

// ─── SVG Icons ───────────────────────────────────────────────────────────────

function IconArrowUpRight({ color = "white" }: { color?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path
        d="M9.9162 9.9162V4.0838H4.0838M9.9162 4.0838L4.0838 9.9162"
        stroke={color}
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}

function IconMail() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path
        d="M22.0008 7.0005L13.0091 12.7269C12.704 12.9041 12.3574 12.9975 12.0045 12.9975C11.6516 12.9975 11.3051 12.9041 10.9999 12.7269L1.9992 7.0005M3.99936 4.0008H20.0006C21.1053 4.0008 22.0008 4.89614 22.0008 6.0006V17.9994C22.0008 19.1039 21.1053 19.9992 20.0006 19.9992H3.99936C2.8947 19.9992 1.9992 19.1039 1.9992 17.9994V6.0006C1.9992 4.89614 2.8947 4.0008 3.99936 4.0008Z"
        stroke="#1A3020"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}

function IconMenu() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M3 18V16H21V18H3ZM3 13V11H21V13H3ZM3 8V6H21V8H3Z" fill="#264D32" />
    </svg>
  );
}

function IconClose() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M18 6L6 18M6 6L18 18"
        stroke="#264D32"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ─── Shared Primitives ────────────────────────────────────────────────────────

function Tag({ label }: { label: string }) {
  return (
    <div className="bg-white px-3 py-1 rounded-full border border-[#e8eae4] shrink-0 flex items-center">
      <span className="font-['Manrope',sans-serif] font-medium text-[#556b5d] text-[11px] leading-normal whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}

function ArrowCircle() {
  return (
    <div className="bg-[#1a3020] flex items-center justify-center rounded-2xl w-8 h-8 shrink-0 transition-all duration-200 group-hover:scale-110 group-hover:bg-[#264d32]">
      <IconArrowUpRight color="white" />
    </div>
  );
}

function Photo() {
  const [tick, setTick] = useState(0);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setTick(1), 600);
    return () => clearTimeout(t);
  }, []);

  const wiggle = {
    scale: [1, 1.1, 1.1, 1],
    rotate: [0, 10, -10, 0],
    transition: { duration: 0.9, ease: "easeInOut" as const },
  };

  const hoverWiggle = {
    scale: [1.1, 1.1],
    rotate: [10, -10],
    transition: { duration: 0.8, ease: "easeInOut" as const, repeat: Infinity },
  };

  const idle = {
    scale: 1,
    rotate: 0,
    transition: { duration: 0.3, ease: "easeOut" as const },
  };

  return (
    <motion.div
      key={tick}
      animate={hovering ? hoverWiggle : tick > 0 && !hovering ? wiggle : idle}
      onHoverStart={() => setHovering(true)}
      onHoverEnd={() => setHovering(false)}
      style={{ originX: "50%", originY: "50%" }}
      className="bg-[#d4f34a] overflow-hidden rounded-full w-[120px] h-[120px] shrink-0 relative cursor-pointer"
    >
      <div
        className="absolute"
        style={{ width: "283px", height: "376px", left: "-86px", top: "-121px" }}
      >
        <img
          src={imgGaganChandra}
          alt="Gagan Chandra"
          className="absolute"
          style={{ width: "100%", height: "100.3%", left: "2.99%", top: "1.07%" }}
        />
      </div>
    </motion.div>
  );
}

// ─── Project Thumbnail Images (exact Figma positioning per breakpoint) ─────────

/**
 * Project 1: Application Configuration Tool
 * Desktop  – wrapper 499.847×749.474 at (-21, -297.44); image object-cover fills wrapper
 * Tablet   – simple object-cover fill (matches tablet Figma)
 * Mobile   – wrapper full-width×219 at top=-40; img h=208.14%, top=-63.2%
 */
function AppConfigThumb() {
  return (
    <>
      {/* Desktop desk+ */}
      <div
        className="hidden desk:block absolute overflow-hidden"
        style={{ height: "749.474px", width: "499.847px", left: "-21px", top: "-297.44px" }}
      >
        <img src={imgProject1} alt="" className="absolute inset-0 w-full h-full object-cover" />
      </div>

      {/* Tablet md–desk */}
      <img
        src={imgProject1}
        alt=""
        className="hidden md:block desk:hidden absolute inset-0 w-full h-full object-cover"
      />

      {/* Mobile <md */}
      <div
        className="md:hidden absolute w-full overflow-hidden"
        style={{ height: "219px", top: "-40px", left: 0 }}
      >
        <img
          src={imgProject1}
          alt=""
          className="absolute w-full max-w-none"
          style={{ height: "208.14%", top: "-63.2%", left: 0 }}
        />
      </div>
    </>
  );
}

/**
 * Project 2: 1Care Healthcare Platform
 * Desktop  – wrapper full-width×754.152 at (0.66, -133.26); image object-cover fills wrapper
 * Tablet   – wrapper full-width×301.106 at (0,0); img h=206.66%, top=-42.57%
 * Mobile   – wrapper full-width×296.252 at (0,0); img h=228.05%, top=-42.82%
 */
function OneCareThumb() {
  return (
    <>
      {/* Desktop desk+ */}
      <div
        className="hidden desk:block absolute w-full overflow-hidden"
        style={{ height: "754.152px", left: "0.66px", top: "-133.26px" }}
      >
        <img src={imgProject2} alt="" className="absolute inset-0 w-full h-full object-cover" />
      </div>

      {/* Tablet md–desk */}
      <div
        className="hidden md:block desk:hidden absolute w-full overflow-hidden"
        style={{ height: "301.106px", top: 0, left: 0 }}
      >
        <img
          src={imgProject2}
          alt=""
          className="absolute w-full max-w-none"
          style={{ height: "206.66%", top: "-42.57%", left: 0 }}
        />
      </div>

      {/* Mobile <md */}
      <div
        className="md:hidden absolute w-full overflow-hidden"
        style={{ height: "296.252px", top: 0, left: 0 }}
      >
        <img
          src={imgProject2}
          alt=""
          className="absolute w-full max-w-none"
          style={{ height: "228.05%", top: "-42.82%", left: 0 }}
        />
      </div>
    </>
  );
}

/**
 * Project 3: Reporting & Scheduling Module
 * All sizes – aspect-ratio fill / object-cover (matches all three Figma versions)
 */
function ReportingThumb() {
  return (
    <img
      src={imgProject3}
      alt=""
      className="absolute inset-0 w-full h-full object-cover"
    />
  );
}

/**
 * Project 4: HiRe – two-layer composite
 * Desktop  – BG centered 777.789×544.64; overlay at (37, 8.7) 371.997×470.622; img w=111.63%
 * Tablet   – BG centered 777.789×544.64; overlay at (0, -3.49) 360×371.18; img h=109.92%
 * Mobile   – BG centered 777.789×544.64; overlay at (22.58, 11.3) 258.848×222.887; img h=131.62%
 */
function HireThumb() {
  return (
    <>
      {/* Background layer (all breakpoints – centered oversized image, clipped) */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <div className="relative shrink-0" style={{ width: "777.789px", height: "544.64px" }}>
          <img src={imgProject4bg} alt="" className="absolute inset-0 w-full h-full object-cover" />
        </div>
      </div>

      {/* Overlay – Desktop desk+ */}
      <div
        className="hidden desk:block absolute overflow-hidden"
        style={{ height: "470.622px", left: "37px", top: "8.7px", width: "371.997px" }}
      >
        <img
          src={imgProject4overlay}
          alt=""
          className="absolute h-full top-0 left-0 max-w-none"
          style={{ width: "111.63%" }}
        />
      </div>

      {/* Overlay – Tablet md–desk */}
      <div
        className="hidden md:block desk:hidden absolute overflow-hidden"
        style={{ height: "371.18px", left: 0, top: "-3.49px", width: "360px" }}
      >
        <img
          src={imgProject4overlay}
          alt=""
          className="absolute w-full max-w-none top-0 left-0"
          style={{ height: "109.92%" }}
        />
      </div>

      {/* Overlay – Mobile <md */}
      <div
        className="md:hidden absolute overflow-hidden"
        style={{ height: "222.887px", left: "22.58px", top: "11.3px", width: "258.848px" }}
      >
        <img
          src={imgProject4overlay}
          alt=""
          className="absolute w-full max-w-none top-0 left-0"
          style={{ height: "131.62%" }}
        />
      </div>
    </>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar({ onResumeClick }: { onResumeClick: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white w-full sticky top-0 z-50 border-b border-[#e8eae4]">
      <div className="flex items-center justify-between px-6 py-4 md:px-11 md:py-6 desk:px-20">
        <p
          className="font-['Bricolage_Grotesque',sans-serif] font-bold text-[#1a3020] text-[20px] leading-normal"
          style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}
        >
          Gagan Chandra
        </p>
        <div className="hidden md:flex items-center gap-8">
          {(["About me", "Resume", "Connect"] as const).map((label) => (
            <a
              key={label}
              href={label === "About me" ? "#about" : label === "Connect" ? "#contact" : "#"}
              onClick={label === "Resume" ? (event) => { event.preventDefault(); onResumeClick(); } : undefined}
              className="font-['Manrope',sans-serif] font-semibold text-[#212121] text-[16px] py-2 relative
                after:absolute after:bottom-0 after:left-0 after:h-[4px] after:w-0 after:bg-[#d4f34a]
                after:transition-all after:duration-200
                hover:text-[#1a3020] hover:after:w-full transition-colors duration-150"
            >
              {label}
            </a>
          ))}
        </div>
        <button
          className="md:hidden p-1 -mr-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t border-[#e8eae4] px-6 py-4 flex flex-col gap-4">
          {([["About me", "#about"], ["Resume", "#"], ["Connect", "#contact"]] as const).map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={(event) => {
                setOpen(false);
                if (label === "Resume") {
                  event.preventDefault();
                  onResumeClick();
                }
              }}
              className="font-['Manrope',sans-serif] font-semibold text-[#212121] text-[16px] py-1"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="bg-white w-full">
      {/* Mobile (<768px) */}
      <div className="md:hidden flex flex-col items-center gap-10 p-8">
        <Photo />
        <div className="flex flex-col gap-6 items-center text-center w-full">
          <p className="font-['Roboto_Slab',sans-serif] text-[#1a3020] text-[48px] leading-[1.1] w-full">
            <span className="font-normal">Hi, I am </span>
            <span className="font-extrabold text-[#264d32]">Gagan Chandra</span>
          </p>
          <p className="font-['Roboto_Slab',sans-serif] font-semibold text-[#1a3020] text-[16px] leading-normal">
            UX Designer | M.Des - IIT Delhi | Certified Usability Analyst (CUA™)
          </p>
          <p className="font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[16px] leading-[1.6]">
            I design product experiences that feel clear, useful, and intuitive, backed by thorough
            research and deliberate usability guidelines.
          </p>
        </div>
      </div>

      {/* Tablet (768–1199px) */}
      <div className="hidden md:flex desk:hidden flex-col items-center px-11 py-20">
        <div className="flex flex-col gap-6 items-center w-[680px] max-w-full">
          <div className="flex items-center justify-between w-full">
            <Photo />
            <div className="font-['Roboto_Slab',sans-serif] text-[#1a3020] text-[54px]">
              <p className="font-normal leading-[1.1] mb-0">Hi,</p>
              <p className="leading-[1.1] mb-0">
                <span className="font-normal">I am </span>
                <span className="font-extrabold text-[#264d32]">Gagan Chandra</span>
              </p>
            </div>
          </div>
          <p className="font-['Roboto_Slab',sans-serif] font-semibold text-[#1a3020] text-[20px] leading-normal text-center w-full">
            UX Designer | M.Des - IIT Delhi | Certified Usability Analyst (CUA™)
          </p>
          <p className="font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[16px] leading-[1.6] text-center max-w-[560px]">
            I design product experiences that feel clear, useful, and intuitive, backed by thorough
            research and deliberate usability guidelines.
          </p>
        </div>
      </div>

      {/* Desktop (≥1200px) */}
      <div className="hidden desk:flex flex-col items-center px-20 py-20">
        <div className="flex flex-col gap-6 items-center w-[800px] max-w-full">
          <div className="flex items-center gap-6 justify-center w-full">
            <Photo />
            <p className="font-['Roboto_Slab',sans-serif] text-[54px] leading-[1.1] whitespace-nowrap">
              <span className="font-normal text-[#1a3020]">Hi, I am</span>
              <span className="font-extrabold text-[#264d32]"> Gagan Chandra</span>
            </p>
          </div>
          <p className="font-['Roboto_Slab',sans-serif] font-semibold text-[#1a3020] text-[20px] leading-normal text-center w-full">
            UX Designer | M.Des - IIT Delhi | Certified Usability Analyst (CUA™)
          </p>
          <p className="font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[16px] leading-[1.6] text-center max-w-[560px]">
            I design product experiences that feel clear, useful, and intuitive, backed by thorough
            research and deliberate usability guidelines.
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── Project Cards ────────────────────────────────────────────────────────────

type Project = {
  category: string;
  title: string;
  description: string;
  tags: string[];
};

function ProjectMeta({ project }: { project: Project }) {
  return (
    <div className="flex flex-col gap-4 items-start flex-1 min-w-0">
      <p className="font-['Manrope',sans-serif] font-semibold text-[#556b5d] text-[12px] uppercase leading-normal tracking-wide whitespace-nowrap">
        {project.category}
      </p>
      <p
        className="font-['Bricolage_Grotesque',sans-serif] font-bold text-[#1a3020] text-[24px] leading-[1.2] w-full"
        style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}
      >
        {project.title}
      </p>
      <p className="font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[14px] leading-[1.6] w-full">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <Tag key={t} label={t} />
        ))}
      </div>
    </div>
  );
}

function LargeCard({ project, thumb }: { project: Project; thumb: React.ReactNode }) {
  return (
    <div className="group bg-[#f8f9f5] rounded-3xl w-full cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#1a3020]/8">
      {/* Mobile: stacked, fixed height */}
      <div className="md:hidden flex flex-col gap-10 items-start p-3 h-[454px]">
        {/* image frame: flex-1 fills remaining height */}
        <div className="project-image-frame bg-white rounded-2xl overflow-hidden border border-[#e8eae4] w-full flex-1 min-h-0 relative">
          {thumb}
        </div>
        <ProjectMeta project={project} />
      </div>

      {/* Tablet (768–1199px): side by side, 360×270 image */}
      <div className="hidden md:flex desk:hidden flex-row items-center gap-10 p-6">
        <div className="project-image-frame bg-white rounded-2xl overflow-hidden border border-[#e8eae4] w-[360px] h-[270px] shrink-0 relative">
          {thumb}
        </div>
        <ProjectMeta project={project} />
      </div>

      {/* Desktop (≥1200px): side by side, 480×360 image */}
      <div className="hidden desk:flex flex-row items-center gap-10 p-8">
        <div className="project-image-frame bg-white rounded-2xl overflow-hidden border border-[#e8eae4] w-[480px] h-[360px] shrink-0 relative">
          {thumb}
        </div>
        <ProjectMeta project={project} />
      </div>
    </div>
  );
}

function SmallCard({ project, thumb }: { project: Project; thumb: React.ReactNode }) {
  return (
    <div className="group bg-[#f8f9f5] rounded-3xl flex-1 min-w-0 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#1a3020]/8">
      <div className="flex flex-col gap-5 items-start p-3 md:p-6 h-full">
        {/* image frame: 260px tall, full width */}
        <div className="project-image-frame bg-white rounded-2xl overflow-hidden border border-[#e8eae4] w-full h-[260px] shrink-0 relative">
          {thumb}
        </div>
        <div className="flex flex-col gap-3 items-start w-full">
          <p className="font-['Manrope',sans-serif] font-semibold text-[#556b5d] text-[12px] uppercase leading-normal tracking-wide whitespace-nowrap">
            {project.category}
          </p>
          <p
            className="font-['Bricolage_Grotesque',sans-serif] font-bold text-[#1a3020] text-[24px] leading-[1.3] w-full"
            style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}
          >
            {project.title}
          </p>
          <p className="font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[14px] leading-[1.6] w-full">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <Tag key={t} label={t} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Exploratory Work Grid ────────────────────────────────────────────────────

type MiniProject = { tag: string; title: string; description: string };

function MiniCard({ project }: { project: MiniProject }) {
  return (
    <div className="bg-white rounded-2xl p-6 flex flex-col gap-4 cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#1a3020]/8">
      <div className="flex flex-col gap-2">
        <div className="bg-white px-3 py-1 rounded-full border border-[#e8eae4] self-start flex items-center">
          <span className="font-['Manrope',sans-serif] font-medium text-[#556b5d] text-[11px] leading-normal whitespace-nowrap">
            {project.tag}
          </span>
        </div>
        <p
          className="font-['Bricolage_Grotesque',sans-serif] font-bold text-[#1a3020] text-[20px] leading-[1.2]"
          style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}
        >
          {project.title}
        </p>
      </div>
      <p className="font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[14px] leading-[1.6]">
        {project.description}
      </p>
    </div>
  );
}

// ─── Featured Works ───────────────────────────────────────────────────────────

function FeaturedWork() {
  const [exploreOpen, setExploreOpen] = useState(false);

  const proj1: Project = {
    category: "Enterprise UX Case Study",
    title: "Application Configuration Tool",
    description:
      "Redesigning a complex enterprise application to help engineers configure, validate, and troubleshoot IED logic.",
    tags: ["UX Design", "Enterprise Software"],
  };
  const proj2: Project = {
    category: "Healthcare UX",
    title: "1Care : Multi-User Healthcare Platform",
    description:
      "A role-based healthcare platform connecting blue-collar workers, doctors, and clinic operations.",
    tags: ["Role-Based Architecture", "UI Design", "Mobile App"],
  };
  const proj3: Project = {
    category: "Enterprise SaaS",
    title: "Reporting & Scheduling Module",
    description:
      "Enabling operations teams to automate, manage, and distribute critical reports across complex data environments in a data protection tool.",
    tags: ["UX/UI Design"],
  };
  const proj4: Project = {
    category: "Mobile App",
    title: "HiRe : AI Assisted Resume Parsing",
    description:
      "A Recruitment app where AI helps in streamlining candidate data entry with intelligent automation and intuitive design.",
    tags: ["UX/UI Design", "AI Powered"],
  };

  return (
    <section className="bg-white w-full">
      <div className="flex flex-col gap-8 items-center px-4 py-8 md:px-11 md:py-20 desk:px-20">
        <div className="w-full md:max-w-[680px] desk:max-w-[800px]">
          <p className="font-['Roboto_Slab',sans-serif] font-bold text-[#1a3020] text-[28px] leading-normal">
            Featured Works
          </p>
        </div>

        <div className="flex flex-col gap-6 w-full md:max-w-[680px] desk:max-w-[800px]">
          <Link to="/case-study/act" className="block w-full">
            <LargeCard project={proj1} thumb={<AppConfigThumb />} />
          </Link>

          <div className="flex flex-col md:flex-row gap-6">
            <SmallCard project={proj2} thumb={<OneCareThumb />} />
            <SmallCard project={proj3} thumb={<ReportingThumb />} />
          </div>

          <LargeCard project={proj4} thumb={<HireThumb />} />

          <div className="flex flex-col gap-0">
            <button
              onClick={() => setExploreOpen((o) => !o)}
              className="group bg-[#d4f34a] flex items-center justify-between px-4 py-3 w-full hover:bg-[#c8e93c] transition-all duration-300"
              style={{ borderRadius: exploreOpen ? "12px 12px 0 0" : "12px" }}
              aria-expanded={exploreOpen}
            >
              <span className="font-['Manrope',sans-serif] font-semibold text-[#1a3020] text-[14px] leading-normal whitespace-nowrap">
                Other Exploratory &amp; Freelance Work
              </span>
              <div className="bg-[#1a3020] flex items-center justify-center rounded-2xl w-8 h-8 shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#264d32]">
                <div
                  className="transition-transform duration-300"
                  style={{ transform: exploreOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                >
                  <IconArrowUpRight color="white" />
                </div>
              </div>
            </button>

            <div
              className="overflow-hidden transition-all duration-500 ease-in-out"
              style={{ maxHeight: exploreOpen ? "800px" : "0px", opacity: exploreOpen ? 1 : 0 }}
            >
              <div className="bg-[#f8f9f5] rounded-b-xl p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {([
                  { tag: "Mobile App UI",  title: "DIGI KISAAN",          description: "Mobile app to help farmers get guidance and connect with other farmers." },
                  { tag: "Branding",       title: "Branding Design",       description: "Branding work for Product company focused on Special Children." },
                  { tag: "E Commerce",     title: "Accessories Ordering",  description: "User experience design for ordering TV accessories from TV Management App itself." },
                  { tag: "UX/UI Design",   title: "Relaxi",                description: "Customer feedback analytical platform for business owner." },
                ] as MiniProject[]).map((p) => (
                  <MiniCard key={p.title} project={p} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Experience ───────────────────────────────────────────────────────────────

function IconPin() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <path d="M8 1.5C5.79 1.5 4 3.29 4 5.5C4 8.5 8 14.5 8 14.5C8 14.5 12 8.5 12 5.5C12 3.29 10.21 1.5 8 1.5Z" stroke="#556b5d" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="8" cy="5.5" r="1.5" stroke="#556b5d" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function IconCalendar() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <path d="M5.33 1.33V4M10.67 1.33V4" stroke="#556b5d" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="2" y="2.67" width="12" height="11.33" rx="1.33" stroke="#556b5d" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M2 6.67H14" stroke="#556b5d" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="18" height="18" viewBox="0 0 18 18" fill="none"
      className="shrink-0 transition-transform duration-300"
      style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
    >
      <path d="M4.5 6.75L9 11.25L13.5 6.75" stroke="#264d32" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

type ExpEntry = {
  role: string;
  company?: string;
  client?: string;
  location: string;
  dates: string;
  content: React.ReactNode;
};

const experiences: ExpEntry[] = [
  {
    role: "Sr UI UX Designer",
    company: "GND Solutions India Pvt Ltd",
    client: "ABB",
    location: "Bengaluru",
    dates: "Dec 2024 – Feb 2026",
    content: (
      <ul className="list-disc pl-5 flex flex-col gap-1">
        <li>Leading UX for a domain-heavy enterprise B2B SaaS platform focused on data-intensive workflows.</li>
        <li>Planned and conducted usability testing to validate complex task flows and optimise cognitive load.</li>
        <li>Designed scalable user flows and modular interfaces aligned with WCAG accessibility standards.</li>
        <li>Implemented structured accessibility annotations (visual order, screen-reader guidance, semantic clarity).</li>
        <li>Led contributions to the centralised Design System:
          <ul className="list-disc pl-5 mt-1 flex flex-col gap-1">
            <li>Reusable components &amp; interaction patterns</li>
            <li>Data visualisation components for analytical interfaces</li>
          </ul>
        </li>
        <li>Collaborated cross-functionally across product, engineering, and stakeholders.</li>
        <li>Supported development with detailed specifications and foundational HTML/CSS guidance.</li>
        <li>Leveraged AI &amp; low-code prototyping (Figma Make) for rapid validation and concept exploration.</li>
      </ul>
    ),
  },
  {
    role: "UI UX Design Consultant",
    client: "Last Mile Care Pvt Ltd, Speechgears Research Institute",
    location: "Remote",
    dates: "Jan 2024 – Nov 2024",
    content: (
      <div className="flex flex-col gap-3">
        <div>
          <p className="font-semibold text-[#1a3020] mb-1">Last Mile Care Pvt Ltd</p>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li>Designed a mobile-first healthcare platform for accessibility-focused, low digital literacy users.</li>
            <li>Built end-to-end flows for appointments, health tracking, and service access.</li>
            <li>Applied WCAG guidelines — clear visual hierarchy, structured visual order, screen-reader compatible annotations, and trust-building UX for underserved user groups.</li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-[#1a3020] mb-1">Speechgears Research Institute</p>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li>Designed website and appointment/assessment workflows.</li>
            <li>Structured interaction flows to simplify medical evaluation journeys.</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    role: "Sr UX Specialist",
    company: "Human Factors International",
    client: "Dell, Tata Play",
    location: "Remote",
    dates: "Dec 2022 – Nov 2024",
    content: (
      <div className="flex flex-col gap-3">
        <div>
          <p className="font-semibold text-[#1a3020] mb-1">Dell</p>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li>Worked on enterprise SaaS solutions for a highly technical data protection platform.</li>
            <li>Owned complex task flows and modular features including Reporting &amp; Scheduling systems.</li>
            <li>Designed scalable IA and workflow-driven interfaces for data-heavy environments.</li>
            <li>Contributed structured UX artifacts including IA, task flows, and validation documentation.</li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-[#1a3020] mb-1">Tata Play</p>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li>Designed UI systems including card rails and content auto layout patterns, variants.</li>
            <li>Optimized recharge journeys, in-app purchases, subscription flows, and offer visibility.</li>
            <li>Improved clarity of pricing, discounts, and promotional communication via UI and microcopy.</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    role: "UX/UI Specialist",
    company: "Mancorp Innovation Labs Pvt Ltd",
    location: "Delhi",
    dates: "Apr 2021 – Nov 2021",
    content: (
      <ul className="list-disc pl-5 flex flex-col gap-1">
        <li>Designed AI-enabled legal collaboration platform integrating embedded AI insights, conversational AI for research &amp; summarization, and early agentic AI concepts for workflow automation.</li>
        <li>Structured AI-assisted document preparation journeys for law professionals.</li>
        <li>Designed AI-powered HR mobile app with resume parsing and intelligent candidate filtering.</li>
        <li>Led UX research and aligned AI interactions with practical user workflows in agile sprint cycles.</li>
      </ul>
    ),
  },
  {
    role: "UI Design Consultant",
    client: "Progrowagritech Pvt Ltd, Speechgears",
    location: "Ranchi",
    dates: "Jan 2020 – Apr 2021",
    content: (
      <ul className="list-disc pl-5 flex flex-col gap-1">
        <li>Designed Hindi-first mobile application for Progrow Agritech targeting rural users.</li>
        <li>Simplified agricultural workflows and market access for farmers.</li>
        <li>Adapted UX for regional language usability and low-tech environments.</li>
        <li>Contributed to branding and design patent documentation.</li>
      </ul>
    ),
  },
  {
    role: "Creative Designer",
    company: "Alpha India Pvt Ltd",
    location: "Hyderabad",
    dates: "Sep 2017 – Nov 2019",
    content: (
      <ul className="list-disc pl-5 flex flex-col gap-1">
        <li>Designed and developed various consumer products.</li>
        <li>Conducted engineering evaluations before prototyping.</li>
        <li>Provided ongoing support to the engineering team throughout the development process.</li>
      </ul>
    ),
  },
];

function ExperienceCard({
  exp,
  isOpen,
  onToggle,
}: {
  exp: ExpEntry;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="relative rounded-2xl transition-all duration-300">
      <div className="overflow-hidden rounded-2xl">
        {/* Header — lime when open, white when closed */}
        <button
          onClick={onToggle}
          className="w-full text-left transition-colors duration-300"
          style={{ background: isOpen ? "#d4f34a" : "#ffffff" }}
        >
          <div className="px-4 py-4 flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1 min-w-0">
              <p
                className="font-['Bricolage_Grotesque',sans-serif] font-bold text-[#1a3020] text-[17px] leading-[1.25]"
                style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}
              >
                {exp.role}
              </p>
              {exp.company && (
                <p className="font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[13px] leading-normal">
                  {exp.company}
                </p>
              )}
              {exp.client && (
                <p className="font-['Manrope',sans-serif] font-medium text-[#264d32] text-[12px] leading-normal">
                  Client: {exp.client}
                </p>
              )}
              <div className="flex items-center gap-4 mt-0.5 flex-wrap">
                <span className="flex items-center gap-1 font-['Manrope',sans-serif] text-[#556b5d] text-[12px]">
                  <IconPin /> {exp.location}
                </span>
                <span className="flex items-center gap-1 font-['Manrope',sans-serif] text-[#556b5d] text-[12px]">
                  <IconCalendar /> {exp.dates}
                </span>
              </div>
            </div>
            <ChevronIcon open={isOpen} />
          </div>
        </button>

        {/* Expanded body */}
        <div
          className="overflow-hidden transition-all duration-400 ease-in-out"
          style={{ maxHeight: isOpen ? "800px" : "0px", opacity: isOpen ? 1 : 0 }}
        >
          <div className="bg-white px-4 pb-4 pt-3 border-t border-[#e8eae4] font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[13px] leading-[1.7]">
            {exp.content}
          </div>
        </div>
      </div>

      {/* 2px neon green border overlay when expanded */}
      {isOpen && (
        <div
          aria-hidden
          className="absolute inset-0 border-2 border-[#d4f34a] rounded-2xl pointer-events-none"
        />
      )}
    </div>
  );
}

// ─── About Me ─────────────────────────────────────────────────────────────────

const approachItems = [
  {
    title: "Turning Complexity into Clarity",
    description:
      "Designing enterprise and SaaS products that simplify complex workflows without compromising functionality.",
    style: "default" as const,
  },
  {
    title: "Research Before Assumptions",
    description:
      "Using usability testing, stakeholder collaboration, and iterative validation to make informed design decisions.",
    style: "dark" as const,
  },
  {
    title: "End-to-End Product Thinking",
    description:
      "Taking ownership from discovery and strategy through implementation, collaborating closely with product, engineering, and business teams.",
    style: "lime" as const,
  },
];

function ApproachCard({ title, description, style }: { title: string; description: string; style: "default" | "dark" | "lime" }) {
  const bg = style === "dark" ? "bg-[#1a3020]" : style === "lime" ? "bg-[#d4f34a]" : "bg-[#eef0eb]";
  const titleColor = style === "dark" ? "text-white" : "text-[#1a3020]";
  const descColor = style === "dark" ? "text-[rgba(255,255,255,0.7)]" : "text-[#556b5d]";

  return (
    <div className={`${bg} rounded-2xl px-5 py-4 flex flex-col gap-2`}>
      <p
        className={`font-['Bricolage_Grotesque',sans-serif] font-bold ${titleColor} text-[18px] leading-[1.25]`}
        style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}
      >
        {title}
      </p>
      <p className={`font-['Manrope',sans-serif] font-normal ${descColor} text-[14px] leading-[1.6]`}>
        {description}
      </p>
    </div>
  );
}

function AboutMe({ onResumeClick }: { onResumeClick: () => void }) {
  const [moreOpen, setMoreOpen] = useState(false);
  const [activeExp, setActiveExp] = useState(0);

  return (
    <section className="bg-white w-full" id="about">
      <div className="flex flex-col gap-8 items-center px-4 py-8 md:px-11 md:py-20 desk:px-20">
        <div className="w-full md:max-w-[680px] desk:max-w-[800px]">
          <p className="font-['Roboto_Slab',sans-serif] font-bold text-[#1a3020] text-[28px] leading-normal">
            About Me
          </p>
        </div>

        <div className="bg-[#f8f9f5] rounded-3xl flex flex-col gap-6 p-3 md:p-8 w-full md:max-w-[680px] desk:max-w-[800px]">
          <div className="flex flex-col gap-1">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <p className="font-['Roboto_Slab',sans-serif] font-bold text-[#1a3020] text-[24px] leading-normal">
                  Gagan Chandra
                </p>
                <p className="font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[14px] leading-normal">
                  UX/UI Designer
                </p>
                {/* Resume button — below subtitle on mobile, hidden here on md+ */}
                <a
                  href="#"
                  onClick={(event) => { event.preventDefault(); onResumeClick(); }}
                  className="md:hidden mt-2 self-start font-['Manrope',sans-serif] font-semibold text-[#1a3020] text-[13px] px-3 py-1.5 rounded-full border border-[#1a3020] hover:bg-[#1a3020] hover:text-white transition-all duration-200"
                >
                  Resume ↗
                </a>
              </div>
              {/* Resume button — top-right on tablet/desktop */}
              <a
                href="#"
                onClick={(event) => { event.preventDefault(); onResumeClick(); }}
                className="hidden md:inline-flex items-center gap-1 font-['Manrope',sans-serif] font-semibold text-[#1a3020] text-[13px] px-4 py-2 rounded-full border border-[#1a3020] hover:bg-[#1a3020] hover:text-white transition-all duration-200 shrink-0"
              >
                Resume ↗
              </a>
            </div>
          </div>

          <div className="font-['Manrope',sans-serif] text-[#556b5d] text-[14px] leading-[1.6]">
            <p className="font-bold mb-0">
              Hey! I&apos;m a Designer with over 8 years of experience designing enterprise SaaS,
              AI-enabled, and mobile products.
            </p>
            <p className="mb-0">&nbsp;</p>
            <p className="font-normal mb-0">
              My work revolves around simplifying complex workflows and transforming technical
              requirements into intuitive, scalable experiences. I enjoy collaborating with product
              managers, engineers, and business stakeholders to solve real user problems while
              balancing business goals and technical constraints.
            </p>
            <p className="mb-0">&nbsp;</p>
            <p className="font-normal">
              I believe good design begins with understanding people, their goals, behaviors, and
              frustrations, not just interfaces. Whether I&apos;m conducting usability testing,
              mapping task flows, or refining interaction patterns, my focus is always on reducing
              cognitive load and helping users accomplish their tasks with clarity and confidence. To
              me, design is not about making things look different, it&apos;s about making them work
              better.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-['Manrope',sans-serif] font-extrabold text-[rgba(85,107,93,0.8)] leading-[1.6]">
              <span className="text-[48px] text-[rgba(85,107,93,0.5)] leading-none">&#8220;</span>
              <span className="text-[24px] md:text-[32px]">
                {`It doesn't matter how beautiful something looks if it doesn't solve the right problem.`}
              </span>
              <span className="text-[48px] text-[rgba(85,107,93,0.5)] leading-none">&#8221;</span>
            </p>
            <p className="font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[14px] leading-[1.6] text-right w-full">
              &mdash;Don Norman
            </p>
          </div>

          {/* More About Me toggle */}
          <div className="flex flex-col gap-0">
            <button
              onClick={() => setMoreOpen((o) => !o)}
              className="group bg-[#d4f34a] flex items-center justify-between px-4 py-3 w-full hover:bg-[#c8e93c] transition-all duration-300"
              style={{ borderRadius: moreOpen ? "12px 12px 0 0" : "12px" }}
              aria-expanded={moreOpen}
            >
              <span className="font-['Manrope',sans-serif] font-semibold text-[#1a3020] text-[14px] leading-normal">
                More About Me
              </span>
              <div className="bg-[#1a3020] flex items-center justify-center rounded-2xl w-8 h-8 shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#264d32]">
                <div
                  className="transition-transform duration-300"
                  style={{ transform: moreOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                >
                  <IconArrowUpRight color="white" />
                </div>
              </div>
            </button>

            <div
              className="overflow-hidden transition-all duration-500 ease-in-out"
              style={{ maxHeight: moreOpen ? "6000px" : "0px", opacity: moreOpen ? 1 : 0 }}
            >
              <div className="bg-[#f8f9f5] rounded-b-xl p-4 flex flex-col gap-3">
                <p className="font-['Roboto_Slab',sans-serif] font-bold text-[#1a3020] text-[20px] leading-normal">
                  My Approach
                </p>
                {approachItems.map((item) => (
                  <ApproachCard key={item.title} {...item} />
                ))}

                {/* Experience */}
                <p className="font-['Roboto_Slab',sans-serif] font-bold text-[#1a3020] text-[20px] leading-normal mt-2">
                  Experience
                </p>
                {experiences.map((exp, i) => (
                  <ExperienceCard
                    key={i}
                    exp={exp}
                    isOpen={activeExp === i}
                    onToggle={() => setActiveExp(activeExp === i ? -1 : i)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Contact Bar ──────────────────────────────────────────────────────────────

function IconLinkedIn() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" stroke="#1a3020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="2" y="9" width="4" height="12" stroke="#1a3020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="4" cy="4" r="2" stroke="#1a3020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <rect x="2" y="2" width="20" height="20" rx="5" stroke="#1a3020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="12" cy="12" r="4" stroke="#1a3020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="17.5" cy="6.5" r="1" fill="#1a3020"/>
    </svg>
  );
}

function IconWhatsApp() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" stroke="#1a3020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function IconPhone() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" stroke="#1a3020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// ─── Contact & Footer ─────────────────────────────────────────────────────────

function WavingHand() {
  const [tick, setTick] = useState(0);
  const triggered = useRef(false);

  useEffect(() => {
    const el = document.getElementById("contact");
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered.current) {
          triggered.current = true;
          setTick((t) => t + 1);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.span
      key={tick}
      animate={{
        scale: [1, 2, 2, 1],
        rotate: [0, 10, -10, 0],
        transition: { duration: 0.9, ease: "easeInOut" },
      }}
      style={{ display: "inline-block", originX: "50%", originY: "80%" }}
    >
      👋
    </motion.span>
  );
}

function ContactBar() {
  return (
    <section className="bg-white w-full" id="contact">
      <div className="flex flex-col gap-6 items-center px-4 pt-16 pb-8 md:px-11 md:pt-[60px] md:pb-10 desk:px-20">
        <div className="w-full md:max-w-[680px] desk:max-w-[800px] flex flex-col gap-3">
          {/* Label */}
          <p className="font-['Manrope',sans-serif] font-semibold text-[#556b5d] text-[12px] uppercase leading-normal tracking-wide">
            <WavingHand /> Hi! Like what you see?
          </p>

          {/* Heading */}
          <p className="font-['Roboto_Slab',sans-serif] font-extrabold text-[#264d32] text-[28px] md:text-[32px] leading-[1.1]">
            Let&apos;s Connect!
          </p>

          {/* Email row */}
          <a href="mailto:gaganmdes15@gmail.com" className="group flex items-center gap-3 mt-1">
            <IconMail />
            <span className="font-['Manrope',sans-serif] font-bold text-[#1a3020] text-[16px] md:text-[20px] leading-normal transition-colors duration-150 group-hover:text-[#264d32] break-all md:break-normal">
              gaganmdes15@gmail.com
            </span>
          </a>

          {/* Social / contact row */}
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mt-1">
            <a
              href="https://www.linkedin.com/in/gagan-chandra-design1991/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[16px] leading-normal hover:text-[#1a3020] transition-colors duration-150"
            >
              <IconLinkedIn />
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/gaganchandra2191?igsh=MThlZThnbTJrYWdyYw=="
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[16px] leading-normal hover:text-[#1a3020] transition-colors duration-150"
            >
              <IconInstagram />
              Instagram
            </a>
            <a
              href="https://wa.me/919643296340?text=%F0%9F%91%8B%20Hello%20Gagan%21"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[16px] leading-normal hover:text-[#1a3020] transition-colors duration-150"
            >
              <IconWhatsApp />
              WhatsApp
            </a>
            <span className="flex items-center gap-2 font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[16px] leading-normal">
              <IconPhone />
              +91 9643 296 340
            </span>
          </div>
        </div>

        <div className="w-full md:max-w-[680px] desk:max-w-[800px] border-t border-[#e8eae4]" />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white w-full">
      <div className="flex flex-col items-center px-4 pt-4 pb-12 md:px-11 desk:px-20">
        <div className="w-full md:max-w-[680px] desk:max-w-[800px]">
          <p className="font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[13px] leading-normal text-center">
            © 2025 Gagan Chandra · Made in Figma
          </p>
        </div>
      </div>
    </footer>
  );
}

function ResumePreview({ onClose }: { onClose: () => void }) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const scrollY = window.scrollY;
    const body = document.body;
    const html = document.documentElement;
    const previousBodyStyles = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      overflow: body.style.overflow,
    };
    const previousHtmlOverflow = html.style.overflow;

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";
    html.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      body.style.position = previousBodyStyles.position;
      body.style.top = previousBodyStyles.top;
      body.style.width = previousBodyStyles.width;
      body.style.overflow = previousBodyStyles.overflow;
      html.style.overflow = previousHtmlOverflow;
      window.scrollTo(0, scrollY);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-[#07100a]/85 p-3 backdrop-blur-sm md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Resume preview"
    >
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-end gap-3 pb-3">
        <a
          href="/resume.pdf"
          download="Gagan_Resume_2027.pdf"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#d4f34a] px-4 py-2 font-['Manrope',sans-serif] text-sm font-bold text-[#1a3020] transition-colors hover:bg-[#c8e93c]"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 3v12m0 0 5-5m-5 5-5-5M4 17v3h16v-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Download
        </a>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close resume preview"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 bg-white/10 text-white transition-colors hover:bg-white/20"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div className="mx-auto min-h-0 w-full max-w-[1200px] flex-1 overflow-hidden rounded-xl bg-white shadow-2xl">
        <iframe
          src="/resume.pdf#view=FitH"
          title="Gagan Chandra resume"
          className="h-full w-full border-0"
        />
      </div>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

function HomePage() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  return (
    <div className="bg-white flex flex-col min-h-screen">
      <Navbar onResumeClick={() => setResumeOpen(true)} />
      <HeroSection />
      <FeaturedWork />
      <AboutMe onResumeClick={() => setResumeOpen(true)} />
      <ContactBar />
      <Footer />
      {resumeOpen && <ResumePreview onClose={closeResume} />}
    </div>
  );
}

const CaseStudyACT = lazy(() => import("./CaseStudyACT"));

const router = createBrowserRouter([
  { path: "/", Component: HomePage },
  {
    path: "/case-study/act",
    Component: () => (
      <Suspense fallback={<div className="min-h-screen bg-white" />}>
        <CaseStudyACT />
      </Suspense>
    ),
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
