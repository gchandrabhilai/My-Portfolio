import { useEffect } from "react";
import { BadgeCheck, BadgeInfo, CalendarDays, Check, CircleAlert, Copy, Cpu, Eye, Flag, Gauge, GitBranch, MessageCircle, MousePointer2, Rocket, Search, Send, Shield, Smartphone, Sparkles, SquarePen, Target, ThumbsUp, UsersRound, Waves, Workflow, X, Zap } from "lucide-react";
import { ContactBar, Footer, Navbar } from "./CaseStudyShared";
import hireArtwork from "@/imports/LandingPageDesktop/299b88480097c25f41f4c28291b775b102d53736.png";
import iaDesktop from "@/imports/HiRe/IA/Desktop.png";
import iaTablet from "@/imports/HiRe/IA/Tablet.png";
import iaMobile from "@/imports/HiRe/IA/Mobile.png";
import structureIcon from "@/imports/HiRe/IA/structure-icon.png";
import ideationIcon from "@/imports/HiRe/ideation-icon.svg";
import lowFidelityExploration from "@/imports/HiRe/low-fidelity-exploration.png";
import CaseStudyHireFinalUIs from "./CaseStudyHireFinalUIs";
import CaseStudyHireImpact from "./CaseStudyHireImpact";

const tags = [
  { label: "Mobile App", width: "w-[104px]" },
  { label: "AI-Powered", width: "w-[108px]" },
  { label: "HR Tech", width: "w-[88px]" },
];

function MobileAppBadge() {
  return (
    <div className="relative flex h-[38px] w-[184px] shrink-0 items-center rounded-full border border-[#bedbff] bg-gradient-to-r from-[#dbeafe] to-[#e0e7ff]">
      <svg className="ml-4 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="6" y="2.75" width="12" height="18.5" rx="2" stroke="#071e55" strokeWidth="1.7" />
        <path d="M10 5.75h4M10.5 18.25h3" stroke="#071e55" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span className="ml-2 font-['Arial',sans-serif] text-[14px] font-bold leading-5 text-[#071e55]">
        Mobile App Design
      </span>
    </div>
  );
}

function ProjectTags() {
  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-y-4 md:w-fit md:flex-nowrap md:justify-start md:gap-x-8">
      {tags.map(({ label, width }) => (
        <div
          key={label}
          className={`flex h-[42px] ${width} shrink-0 items-center rounded-full border border-[#e2e8f0] bg-white pl-4 shadow-[0px_1px_1.5px_#0000001a,0px_1px_1px_#0000001a]`}
        >
          <span className="font-['Arial',sans-serif] text-[14px] font-normal leading-5 text-[#314158]">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#f2f5f8] px-4 py-[120px] md:px-[41px] md:py-[80px] desk:py-[290px]">
      {/* Soft background lights */}
      <div className="pointer-events-none absolute left-1/2 top-[18%] -z-10 h-[384px] w-[384px] -translate-x-1/2 rounded-full bg-[#7c86ff33] blur-[64px] md:left-[calc(50%-228px)] md:top-[377px] md:translate-x-0 desk:left-[calc(50%-52px)] desk:top-[297px]" />
      <div className="pointer-events-none absolute left-1/2 top-[62%] -z-10 h-[288px] w-[288px] -translate-x-1/2 rounded-full bg-[#51a2ff33] blur-[64px] md:left-[calc(50%-281px)] md:top-[601px] md:translate-x-0 desk:left-[calc(50%+389px)] desk:top-[646px]" />

      <div className="relative mx-auto flex w-full max-w-[328px] flex-col items-start md:h-[562px] md:max-w-[680px] md:justify-center desk:max-w-[800px]">
        <div className="relative z-10 flex w-full flex-col gap-6 md:absolute md:left-0 md:top-1/2 md:w-[608px] md:-translate-y-1/2 md:gap-6">
          <div className="flex w-full flex-col items-start gap-4">
            <MobileAppBadge />
            <h1 className="bg-gradient-to-r from-[#071e55] via-[#155dfc] to-[#4f39f6] bg-clip-text font-['Arial',sans-serif] text-[40px] font-bold leading-[1.2] text-transparent md:text-[72px] md:leading-[90px]">
              HiRe
            </h1>
          </div>

          <div className="relative flex w-full flex-col items-start gap-6">
            <h2 className="font-['Arial',sans-serif] text-[24px] font-bold leading-[1.2] text-[#314158] md:w-[431.532px] md:text-[30px] md:leading-[48.75px] desk:w-full">
              AI-assisted Mobile Recruiting App
            </h2>
            <ProjectTags />
            <div className="pointer-events-none absolute left-[181px] top-[52px] flex h-[90px] w-[90px] items-center justify-center md:hidden">
              <div className="h-[76px] w-[76px] rotate-12 rounded-[16px] bg-[#ffb900] opacity-80 shadow-[0px_10px_15px_#0000001a,0px_4px_6px_#0000001a]" />
            </div>
          </div>
        </div>

        <div className="relative mt-0 h-[412.479px] w-[326.038px] max-w-full shrink-0 md:absolute md:left-[353px] md:top-1/2 md:mt-0 md:-translate-y-1/2 desk:left-[353px] desk:top-1/2 desk:h-[920.369px] desk:w-[727.493px]">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              src={hireArtwork}
              alt="HiRe recruiting app interface displayed on mobile screens"
              className="absolute left-0 top-0 h-full max-w-none w-[111.63%]"
            />
          </div>
        </div>

        {/* Decorative shapes from the three Figma layouts */}
        <div className="pointer-events-none absolute left-[528px] top-[30px] hidden h-[90px] w-[90px] items-center justify-center md:flex desk:left-[720px] desk:top-[16px]">
          <div className="h-[76px] w-[76px] rotate-12 rounded-[16px] bg-[#ffb900] opacity-80 shadow-[0px_10px_15px_#0000001a,0px_4px_6px_#0000001a]" />
        </div>
        <div className="pointer-events-none absolute left-[528px] top-[505px] hidden h-20 w-20 rounded-full bg-[#00d3f3] opacity-80 shadow-[0px_10px_15px_#0000001a,0px_4px_6px_#0000001a] md:block" />
        <div className="pointer-events-none absolute left-[596px] top-[381px] hidden h-[68px] w-[68px] items-center justify-center md:flex desk:left-[753px] desk:top-[530px]">
          <div className="h-[57px] w-[57px] -rotate-12 rounded-[10px] bg-[#071e55] opacity-80 shadow-[0px_10px_15px_#0000001a,0px_4px_6px_#0000001a]" />
        </div>
        <div className="pointer-events-none absolute left-[249px] top-[456px] hidden h-[68px] w-[68px] items-center justify-center max-md:flex">
          <div className="h-[57px] w-[57px] -rotate-12 rounded-[10px] bg-[#071e55] opacity-80 shadow-[0px_10px_15px_#0000001a,0px_4px_6px_#0000001a]" />
        </div>
        <div className="pointer-events-none absolute left-[259px] top-[682px] hidden h-20 w-20 rounded-full bg-[#00d3f3] opacity-80 shadow-[0px_10px_15px_#0000001a,0px_4px_6px_#0000001a] max-md:block" />
      </div>
    </section>
  );
}

function ProjectOverview() {
  return (
    <section className="relative z-[1] flex w-full flex-col items-center justify-center bg-gradient-to-t from-white to-[#f2f5f8] px-[10px]">
      <div className="flex w-full max-w-[328px] flex-col gap-8 py-20 md:max-w-[680px] desk:max-w-[800px]">
        <div className="flex w-full items-center border-l-4 border-[#071e55] px-4 md:px-6">
          <h2 className="font-['Arial',sans-serif] text-[30px] font-bold leading-9 text-[#071e55]">
            Project Overview
          </h2>
        </div>
        <p className="w-full font-['Arial',sans-serif] text-[18px] font-normal leading-[29.25px] text-[#314158]">
          <strong className="font-bold text-[#071e55]">HiRe</strong> is a concept mobile application designed to help recruiters and HR managers efficiently capture, review, and manage candidate information during the hiring process.
          <br />
          <br />
          The idea was to use AI to extract and organise candidate information, reducing manual data entry while allowing recruiters to verify and correct the results.
          <br />
          <br />
          This project was completed as a short design assignment during my previous role and focuses primarily on <strong className="font-bold text-[#071e55]">problem understanding, information structuring, and UX clarity</strong>, rather than deep enterprise-scale constraints.
        </p>
      </div>
    </section>
  );
}

const recruiterChallenges = [
  {
    title: "High volumes of resumes in different formats",
    detail: "PDFs, Word docs, scanned images: all need processing",
  },
  {
    title: "Repetitive manual data entry into ATS or spreadsheets",
    detail: "Copy-paste, copy-paste, copy-paste...",
  },
  {
    title: "Fragmented tools for screening, communication, and tracking",
    detail: "Jumping between 5 different apps",
  },
  {
    title: "Time pressure during early hiring stages",
    detail: '“We need candidates by tomorrow!”',
  },
];

function ProblemContext() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-white px-4 py-16 md:px-11 md:py-20 desk:px-6">
      <div className="pointer-events-none absolute right-[-120px] top-[120px] -z-10 h-[384px] w-[384px] rounded-full bg-[#ffe57c33] blur-[64px]" />
      <div className="relative mx-auto flex w-full max-w-[328px] flex-col gap-8 md:max-w-[680px] desk:max-w-[800px] desk:gap-8 desk:py-0">
        <div className="flex w-full flex-col items-start gap-4">
          <div className="flex items-center gap-2 rounded-full bg-[#fef3c6] px-4 py-2">
            <CircleAlert className="h-4 w-4 text-[#973c00]" strokeWidth={1.8} aria-hidden="true" />
            <span className="font-['Arial',sans-serif] text-[14px] font-bold leading-5 text-[#973c00]">
              The Challenge
            </span>
          </div>
          <h2 className="font-['Arial',sans-serif] text-[30px] font-bold leading-9 text-[#071e55] desk:text-[36px] desk:leading-10">
            Problem Context
          </h2>
        </div>

        <div className="grid w-full grid-cols-1 gap-8 desk:grid-cols-2 desk:gap-8">
          <div className="flex min-w-0 flex-col gap-6">
            <h3 className="font-['Arial',sans-serif] text-[20px] font-bold leading-7 text-[#1d293d]">
              Recruiters often deal with:
            </h3>
            <div className="flex flex-col gap-6">
              {recruiterChallenges.map(({ title, detail }) => (
                <div key={title} className="flex flex-col gap-2 border-l-4 border-[#ffb900] pl-7">
                  <h4 className="font-['Arial',sans-serif] text-[16px] font-bold leading-6 text-[#071e55]">
                    {title}
                  </h4>
                  <p className="font-['Arial',sans-serif] text-[16px] font-normal leading-6 text-[#45556c]">
                    {detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-6 rounded-2xl bg-[#071e55] p-4 text-white md:p-8 desk:min-h-[526px] desk:gap-5 desk:px-6 desk:py-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#ffb900]">
                <Zap className="h-6 w-6 text-[#071e55]" fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3 className="font-['Arial',sans-serif] text-[22px] font-bold leading-8 text-white desk:text-[24px]">
                The Core Challenge
              </h3>
            </div>

            <p className="font-['Arial',sans-serif] text-[16px] font-normal leading-[26px] text-[#cefafe]">
              While <strong className="font-bold text-white">AI can assist with resume parsing</strong>, blind automation is risky, incorrect or incomplete data can negatively impact hiring decisions.
            </p>

            <div className="flex flex-col gap-3 rounded-[14px] bg-[#ffffff1a] p-4 md:p-6">
              <div className="flex items-center gap-3">
                <span className="text-[24px] leading-8" aria-hidden="true">🎯</span>
                <h4 className="font-['Arial',sans-serif] text-[18px] font-bold leading-7 text-white">
                  The Design Challenge
                </h4>
              </div>
              <p className="font-['Arial',sans-serif] text-[16px] font-normal leading-[26px] text-[#ecfeff]">
                Design a system where <strong className="font-bold text-white">AI accelerates the process without removing human judgment</strong>.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-1 md:gap-6 desk:pt-0">
              <div className="flex flex-col items-center gap-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#00d3f3] text-[24px] leading-8 text-white" aria-hidden="true">✓</div>
                <span className="font-['Arial',sans-serif] text-center text-[14px] font-bold leading-5 text-white">AI Speed</span>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#ffb900] text-[24px] leading-8 text-white" aria-hidden="true">👤</div>
                <span className="font-['Arial',sans-serif] text-center text-[14px] font-bold leading-5 text-white">Human Control</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const briefObjectives = [
  {
    title: "Upload resumes in multiple formats",
    detail: "PDF, DOCX, images, and more",
    color: "border-[#071e55]",
  },
  {
    title: "Automatically extract structured candidate data using AI",
    detail: "Smart parsing & organization",
    color: "border-[#00b8db]",
  },
  {
    title: "Review, edit, and override AI-generated information",
    detail: "Human oversight & control",
    color: "border-[#ffb900]",
  },
  {
    title: "Quickly contact candidates via call or email",
    detail: "One-tap communication",
    color: "border-[#071e55]",
  },
  {
    title: "Support early-stage shortlisting with minimal friction",
    detail: "Fast decisions, streamlined workflow",
    color: "border-[#00b8db]",
  },
];

function BriefMetric({
  icon: Icon,
  title,
  accent,
  children,
}: {
  icon: typeof CalendarDays;
  title: string;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex min-h-[128px] min-w-0 flex-col justify-center gap-3 border-l-4 ${accent} bg-[#f2f3f699] py-4 pl-5 pr-3 md:pl-4 desk:pl-7`}>
      <div className="flex items-center gap-3">
        <Icon className="h-6 w-6 shrink-0" strokeWidth={1.8} aria-hidden="true" />
        <h3 className="font-['Arial',sans-serif] text-[18px] font-bold leading-7 text-[#1d293d]">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function DesignBrief() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-white to-[#f2fbfd] px-4 py-16 md:px-11 md:py-20 desk:px-6">
      <div className="mx-auto flex w-full max-w-[328px] flex-col gap-10 md:max-w-[680px] desk:max-w-[800px] desk:gap-16">
        <div className="flex w-full flex-col items-start gap-4">
          <div className="flex items-center gap-2 rounded-full bg-[#e7e9ee] px-4 py-2">
            <Sparkles className="h-4 w-4 text-[#071e55]" strokeWidth={1.8} aria-hidden="true" />
            <span className="font-['Arial',sans-serif] text-[14px] font-bold leading-5 text-[#071e55]">Project Scope</span>
          </div>
          <h2 className="font-['Arial',sans-serif] text-[30px] font-bold leading-9 text-[#071e55] desk:text-[36px] desk:leading-10">Design Brief</h2>
        </div>

        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3 desk:gap-6">
          <BriefMetric icon={CalendarDays} title="Timeline" accent="border-[#071e55]">
            <p className="font-['Arial',sans-serif] text-[32px] font-bold leading-9 text-[#071e55] desk:text-[36px] desk:leading-10">4 weeks</p>
          </BriefMetric>

          <BriefMetric icon={Smartphone} title="Platform" accent="border-[#00b8db]">
            <div className="flex flex-col gap-2">
              <p className="font-['Arial',sans-serif] text-[20px] font-bold leading-7 text-[#071e55]">Mobile</p>
              <p className="font-['Arial',sans-serif] text-[14px] font-normal leading-5 text-[#45556c]">iOS / Android (concept)</p>
            </div>
          </BriefMetric>

          <BriefMetric icon={UsersRound} title="Primary Users" accent="border-[#ffb900]">
            <div className="flex flex-col gap-2">
              <p className="flex items-center gap-2 font-['Arial',sans-serif] text-[14px] font-normal leading-5 text-[#314158]"><span className="h-2 w-2 shrink-0 rounded-full bg-[#071e55]" />HR managers</p>
              <p className="flex items-center gap-2 font-['Arial',sans-serif] text-[14px] font-normal leading-5 text-[#314158]"><span className="h-2 w-2 shrink-0 rounded-full bg-[#00b8db]" />Early-stage recruiters</p>
            </div>
          </BriefMetric>
        </div>

        <div className="flex w-full flex-col gap-6 md:gap-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#071e55]">
              <Target className="h-6 w-6 text-white" strokeWidth={1.8} aria-hidden="true" />
            </div>
            <h3 className="font-['Arial',sans-serif] text-[24px] font-bold leading-8 text-[#071e55]">Objective</h3>
          </div>
          <div className="flex flex-col gap-6">
            <p className="font-['Arial',sans-serif] text-[18px] font-normal leading-7 text-[#314158]">Design a mobile application that enables recruiters to:</p>
            <div className="grid grid-cols-1 gap-5 pl-4 md:grid-cols-2 md:gap-6 md:pl-6 desk:pl-12">
              {briefObjectives.map(({ title, detail, color }) => (
                <div key={title} className={`flex min-w-0 flex-col gap-1 border-l-4 ${color} pb-2 pl-5 pt-2 md:pl-6`}>
                  <h4 className="font-['Arial',sans-serif] text-[16px] font-bold leading-6 text-[#071e55]">{title}</h4>
                  <p className="font-['Arial',sans-serif] text-[14px] font-normal leading-5 text-[#45556c]">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const designPrinciples = [
  {
    title: "Speed over depth",
    description: "Optimized for early hiring stages where quick decisions matter most",
    icon: Gauge,
    color: "border-[#071e55]",
    iconBackground: "bg-[#071e55]",
  },
  {
    title: "Clarity over automation magic",
    description: "Make extracted information easy to understand, verify and correct.",
    icon: Eye,
    color: "border-[#00b8db]",
    iconBackground: "bg-[#00b8db]",
  },
  {
    title: "Recruiter-led decisions",
    description: "Keep recruiters responsible for evaluating candidates, with AI supporting information capture rather than making hiring decisions.",
    icon: UsersRound,
    color: "border-[#ffb900]",
    iconBackground: "bg-[#ffb900]",
  },
];

function DesignIntent() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#f2fbfd] px-4 py-16 md:px-11 md:py-20 desk:px-6">
      <div className="pointer-events-none absolute left-[-178px] top-[118px] -z-10 h-[384px] w-[384px] rounded-full bg-[#fd7cff33] blur-[64px]" />
      <div className="relative mx-auto flex w-full max-w-[328px] flex-col gap-10 md:max-w-[680px] desk:max-w-[800px] desk:gap-12">
        <div className="flex flex-col items-start gap-3">
          <div className="flex items-center gap-2 rounded-full bg-[#fef3c6] px-4 py-2">
            <Sparkles className="h-4 w-4 text-[#973c00]" strokeWidth={1.8} aria-hidden="true" />
            <span className="font-['Arial',sans-serif] text-[14px] font-bold leading-5 text-[#973c00]">Philosophy</span>
          </div>
          <h2 className="font-['Arial',sans-serif] text-[30px] font-bold leading-9 text-[#071e55] desk:text-[36px] desk:leading-10">Design Intent</h2>
          <p className="font-['Arial',sans-serif] text-[18px] font-normal leading-7 text-[#45556c]">This project intentionally focuses on:</p>
        </div>

        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 desk:grid-cols-3 desk:gap-6">
          {designPrinciples.map(({ title, description, icon: Icon, color, iconBackground }, index) => (
            <article
              key={title}
              className={`min-h-[192px] border-l-4 ${color} pl-6 pt-4 ${index === 2 ? "md:col-span-2 md:mx-auto md:w-[calc(50%-12px)] desk:col-span-1 desk:mx-0 desk:w-auto" : ""}`}
            >
              <div className={`flex h-14 w-14 items-center justify-center rounded-[14px] ${iconBackground}`}>
                <Icon className={`h-7 w-7 ${index === 2 ? "text-[#071e55]" : "text-white"}`} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-['Arial',sans-serif] text-[20px] font-bold leading-7 text-[#071e55]">{title}</h3>
              <p className="mt-3 max-w-[320px] font-['Arial',sans-serif] text-[16px] font-normal leading-6 text-[#45556c]">{description}</p>
            </article>
          ))}
        </div>

        <div className="w-full border-l-4 border-[#ffb900] bg-[#ffffff99] py-4 pl-6 pr-4 md:pl-8 desk:pl-11">
          <h3 className="font-['Arial',sans-serif] text-[20px] font-bold leading-7 text-[#071e55]">The Approach</h3>
          <p className="mt-3 font-['Arial',sans-serif] text-[18px] font-normal leading-[29.25px] text-[#314158]">
            Rather than designing a full Applicant Tracking System, <strong className="font-bold text-[#071e55]">HiRe explores how AI-assisted data capture can fit naturally into a recruiter&apos;s existing mental model and workflow.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}

const scopeIncluded = [
  "Problem understanding and domain familiarization",
  "Primary research through recruiter interviews",
  "Information requirements for candidate evaluation",
  "Information architecture and task flows",
  "Wireframes and high-fidelity UI concepts",
];

const scopeExcluded = ["Backend Logic", "AI model design", "Enterprise ATS integrations"];

function ScopeColumn({
  title,
  items,
  included,
}: {
  title: string;
  items: string[];
  included: boolean;
}) {
  const accent = included ? "#00b8db" : "#90a1b9";
  const HeadingIcon = included ? Check : X;
  const ItemIcon = included ? Check : X;

  return (
    <div className="min-w-0">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px]" style={{ backgroundColor: accent }}>
          <HeadingIcon className="h-6 w-6 text-white" strokeWidth={1.8} aria-hidden="true" />
        </div>
        <h3 className="font-['Arial',sans-serif] text-[20px] font-bold leading-7 text-[#071e55] md:text-[22px] desk:text-[24px]">
          {title}
        </h3>
      </div>
      <ul className="mt-6 flex flex-col gap-2 pl-2">
        {items.map((item) => (
          <li key={item} className="flex min-h-12 min-w-0 items-start gap-4">
            <span className="mt-[1px] flex h-6 w-6 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: accent }}>
              <ItemIcon className="h-4 w-4 text-white" strokeWidth={2} aria-hidden="true" />
            </span>
            <span className="min-w-0 font-['Arial',sans-serif] text-[16px] font-normal leading-6 text-[#314158]">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CaseStudyScope() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-gradient-to-b from-[#f2fbfd] to-[#f2f3f6] px-4 py-16 md:px-11 md:py-20 desk:px-6">
      <div className="pointer-events-none absolute right-[-140px] top-[-106px] -z-10 h-[278px] w-[278px] rounded-full bg-[#7c86ff33] blur-[64px]" />
      <div className="relative mx-auto flex w-full max-w-[328px] flex-col gap-10 md:max-w-[680px] desk:max-w-[800px] desk:gap-16">
        <div className="flex flex-col items-start gap-4">
          <div className="flex items-center gap-2 rounded-full bg-[#f1f5f9] px-4 py-2">
            <BadgeInfo className="h-4 w-4 text-[#071e55]" strokeWidth={1.8} aria-hidden="true" />
            <span className="font-['Arial',sans-serif] text-[14px] font-bold leading-5 text-[#071e55]">Boundaries</span>
          </div>
          <h2 className="font-['Arial',sans-serif] text-[30px] font-bold leading-9 text-[#071e55] desk:text-[36px] desk:leading-10">
            Scope of the Case Study
          </h2>
        </div>

        <div className="grid w-full grid-cols-1 gap-10 md:grid-cols-2 md:gap-8 desk:gap-8 desk:pl-6">
          <ScopeColumn title="This case study covers" items={scopeIncluded} included />
          <ScopeColumn title="This case study does not cover" items={scopeExcluded} included={false} />
        </div>
      </div>
    </section>
  );
}

const researchInsights = [
  {
    title: "Speed matters more than completeness",
    description: "Recruiters prioritize quickly understanding whether a candidate is worth progressing, rather than deeply evaluating every detail during initial screening.",
    icon: Gauge,
    color: "border-[#071e55]",
    iconBackground: "bg-[#071e55]",
  },
  {
    title: "Inconsistent resumes require verification",
    description: "Differences in resume formats and information quality make fully automated extraction unreliable. Recruiters need to verify the information before using it.",
    icon: Cpu,
    color: "border-[#00b8db]",
    iconBackground: "bg-[#00b8db]",
  },
  {
    title: "Editable AI output builds trust",
    description: "Recruiters are more comfortable using extracted information when they can review and correct it themselves.",
    icon: SquarePen,
    color: "border-[#ffb900]",
    iconBackground: "bg-[#ffb900]",
  },
  {
    title: "Manual data entry is the biggest friction",
    description: "Repeated copy-pasting of resume data into systems is time-consuming and error-prone, especially during high-volume hiring.",
    icon: Copy,
    color: "border-[#071e55]",
    iconBackground: "bg-[#071e55]",
  },
  {
    title: "Communication needs to be immediate",
    description: "Recruiters prefer workflows where reviewing a candidate and contacting them (call or email) can happen without switching tools.",
    icon: MessageCircle,
    color: "border-[#00b8db]",
    iconBackground: "bg-[#00b8db]",
  },
];

function ResearchInsights() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#f2f3f6] px-4 py-16 md:px-11 md:py-20 desk:px-6">
      <div className="pointer-events-none absolute right-[12%] top-[172px] -z-10 h-[384px] w-[384px] rounded-full bg-[#ffe57c33] blur-[64px]" />
      <div className="relative mx-auto flex w-full max-w-[328px] flex-col gap-8 md:max-w-[680px] desk:max-w-[800px] desk:gap-16">
        <div className="flex flex-col items-start gap-4">
          <div className="flex items-center gap-2 rounded-full bg-[#e7e9ee] px-4 py-2">
            <Search className="h-4 w-4 text-[#071e55]" strokeWidth={1.8} aria-hidden="true" />
            <span className="font-['Arial',sans-serif] text-[14px] font-bold leading-5 text-[#071e55]">Discovery</span>
          </div>
          <h2 className="font-['Arial',sans-serif] text-[30px] font-bold leading-9 text-[#071e55] desk:text-[36px] desk:leading-10">
            Research &amp; Key Insights
          </h2>
          <p className="font-['Arial',sans-serif] text-[16px] font-normal leading-[26px] text-[#314158]">
            This project focused on understanding how recruiters screen candidates during early-stage hiring and how AI-assisted resume parsing could support that workflow.
          </p>
          <div className="w-full rounded-[14px] border border-[#bedbff] px-4 py-5 md:px-6 md:py-6">
            <p className="font-['Arial',sans-serif] text-[16px] font-normal leading-[26px] text-[#314158]">
              Research was conducted through <strong className="font-bold text-[#071e55]">discussions with HR professionals and recruiters</strong>, review of real resumes in multiple formats, and analysis of existing recruitment workflows to identify inefficiencies in information capture and candidate communication.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col gap-4 md:gap-5 desk:gap-6">
          {researchInsights.map(({ title, description, icon: Icon, color, iconBackground }) => (
            <article key={title} className={`w-full border-l-4 ${color} bg-[#ffffff99] py-4 pl-4 pr-4 md:pl-6 md:pr-6 desk:pl-7 desk:pr-6`}>
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] ${iconBackground}`}>
                  <Icon className={`h-5 w-5 ${iconBackground === "bg-[#ffb900]" ? "text-[#071e55]" : "text-white"}`} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h3 className="min-w-0 font-['Arial',sans-serif] text-[18px] font-bold leading-7 text-[#071e55]">{title}</h3>
              </div>
              <p className="mt-3 pl-[52px] font-['Arial',sans-serif] text-[16px] font-normal leading-[26px] text-[#45556c]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const challengeGoals = [
  {
    title: "Reduces manual effort",
    detail: "in capturing candidate information",
    icon: Waves,
  },
  {
    title: "Leverages AI for resume parsing",
    detail: "without removing human control",
    icon: Shield,
  },
  {
    title: "Supports fast shortlisting and communication",
    detail: "Keep the momentum going",
    icon: MessageCircle,
  },
  {
    title: "Fits naturally into real-world HR workflows",
    detail: "that prioritize speed, accuracy, and control",
    icon: Workflow,
  },
];

function ProblemStatement() {
  return (
    <section className="relative w-full bg-gradient-to-t from-white to-[#f2f3f6] px-4 py-16 md:px-11 md:py-20 desk:px-6">
      <div className="mx-auto flex w-full max-w-[328px] flex-col gap-8 md:max-w-[680px] desk:max-w-[800px] desk:gap-10">
        <div className="flex flex-col items-start gap-4">
          <div className="flex items-center gap-2 rounded-full bg-[#fef3c6] px-4 py-2">
            <CircleAlert className="h-4 w-4 text-[#973c00]" strokeWidth={1.8} aria-hidden="true" />
            <span className="font-['Arial',sans-serif] text-[14px] font-bold leading-5 text-[#973c00]">Defining the Problem</span>
          </div>
          <h2 className="font-['Arial',sans-serif] text-[30px] font-bold leading-9 text-[#071e55] desk:text-[36px] desk:leading-10">Problem Statement</h2>
          <div className="flex flex-col gap-4 font-['Arial',sans-serif] text-[16px] font-normal leading-[26px] text-[#314158]">
            <p>
              Recruiters and HR professionals handle large volumes of resumes across different roles, formats, and hiring stages. A significant amount of time is spent manually reviewing resumes, extracting key information, and re-entering the same data into internal systems.
            </p>
            <p>
              Although AI-based parsing can reduce manual effort, inconsistent resume formats make reliable extraction difficult. Recruiters also need to shortlist candidates and communicate with them without switching between multiple tools.
            </p>
          </div>
        </div>

        <div className="relative isolate overflow-hidden rounded-2xl bg-[linear-gradient(164deg,#071e55_0%,#193cb8_100%)] p-4 text-white shadow-[0px_25px_50px_-12px_#00000040] md:p-6 desk:p-8">
          <div className="pointer-events-none absolute -left-16 bottom-0 -z-10 h-64 w-64 rounded-full bg-white/[0.05] blur-[64px]" />
          <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full bg-white/[0.05] blur-[64px]" />
          <div className="relative flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#ffb900]">
                <Target className="h-6 w-6 text-[#071e55]" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h3 className="font-['Arial',sans-serif] text-[20px] font-bold leading-7 text-white md:text-[22px] desk:text-[24px] desk:leading-8">
                The challenge was to design a mobile-first experience that:
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
              {challengeGoals.map(({ title, detail, icon: Icon }) => (
                <div key={title} className="flex min-h-[80px] min-w-0 items-start gap-3 rounded-[14px] border border-white/20 bg-white/10 p-4 md:p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#00d3f3]">
                    <Icon className="h-5 w-5 text-[#071e55]" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-['Arial',sans-serif] text-[16px] font-bold leading-5 text-white">{title}</h4>
                    <p className="mt-1 font-['Arial',sans-serif] text-[14px] font-normal leading-5 text-[#dbeafe]">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col gap-2 rounded-2xl border border-[#ffb900] bg-white p-4 md:p-6 desk:p-8">
          <p className="font-['Arial',sans-serif] text-[14px] font-bold uppercase leading-5 tracking-[0.35px] text-[#f54900]">How Might We?</p>
          <p className="font-['Arial',sans-serif] text-[16px] font-normal leading-[26px] text-[#314158]">
            How might we help recruiters move faster through resume screening and candidate shortlisting while maintaining trust and control over AI-generated data?
          </p>
        </div>
      </div>
    </section>
  );
}

const designGoals = [
  {
    title: "Reduce manual effort during early screening",
    description: "Minimize repetitive data entry and resume scanning through AI-assisted information capture.",
    icon: Waves,
    color: "border-[#071e55]",
    iconColor: "text-[#071e55]",
  },
  {
    title: "Enable fast and confident shortlisting",
    description: "Help recruiters quickly understand candidate profiles and decide next steps.",
    icon: Rocket,
    color: "border-[#00b8db]",
    iconColor: "text-[#00b8db]",
  },
  {
    title: "Build trust in AI-generated data",
    description: "Ensure recruiters can review, edit, and override parsed information easily.",
    icon: ThumbsUp,
    color: "border-[#ffb900]",
    iconColor: "text-[#f54900]",
  },
  {
    title: "Support immediate candidate communication",
    description: "Allow recruiters to contact candidates without leaving the screening context.",
    icon: Send,
    color: "border-[#071e55]",
    iconColor: "text-[#071e55]",
  },
];

function DesignGoals() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-white px-4 py-16 md:px-11 md:py-20 desk:px-6">
      <div className="pointer-events-none absolute right-[-150px] top-[-148px] -z-10 h-[384px] w-[384px] rounded-full bg-[#fd7cff33] blur-[64px]" />
      <div className="relative mx-auto flex w-full max-w-[328px] flex-col gap-10 md:max-w-[680px] desk:max-w-[800px] desk:gap-16">
        <div className="flex flex-col items-start gap-4">
          <div className="flex items-center gap-2 rounded-full bg-[#e7e9ee] px-4 py-2">
            <Flag className="h-4 w-4 text-[#071e55]" strokeWidth={1.8} aria-hidden="true" />
            <span className="font-['Arial',sans-serif] text-[14px] font-bold leading-5 text-[#071e55]">Objectives</span>
          </div>
          <h2 className="font-['Arial',sans-serif] text-[30px] font-bold leading-9 text-[#071e55] desk:text-[36px] desk:leading-10">Design Goals</h2>
        </div>

        <div className="grid w-full grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2">
          {designGoals.map(({ title, description, icon: Icon, color, iconColor }) => (
            <article key={title} className={`min-h-[120px] border-l-4 ${color} pb-4 pl-5 pt-4 md:pl-6`}>
              <div className="flex items-start gap-3">
                <Icon className={`mt-0.5 h-6 w-6 shrink-0 ${iconColor}`} strokeWidth={1.8} aria-hidden="true" />
                <h3 className="font-['Arial',sans-serif] text-[18px] font-bold leading-7 text-[#071e55]">{title}</h3>
              </div>
              <p className="mt-3 pl-9 font-['Arial',sans-serif] text-[16px] font-normal leading-6 text-[#45556c]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const corePrinciples = [
  {
    number: "Principle 01",
    title: "Keep AI interactions transparent",
    description: "Show recruiters what information AI has extracted and make corrections possible before it is used.",
    icon: GitBranch,
    color: "border-[#071e55]",
    iconBackground: "bg-[#071e55]",
    labelColor: "text-[#071e5599]",
    iconColor: "text-white",
  },
  {
    number: "Principle 02",
    title: "Clarity over automation complexity",
    description: "Extracted information should be transparent, editable, and easy to verify.",
    icon: Eye,
    color: "border-[#00b8db]",
    iconBackground: "bg-[#00b8db]",
    labelColor: "text-[#0092b899]",
    iconColor: "text-white",
  },
  {
    number: "Principle 03",
    title: "Action-first workflows",
    description: "Prioritize common actions like shortlisting, calling, and emailing candidates.",
    icon: MousePointer2,
    color: "border-[#ffb900]",
    iconBackground: "bg-[#ffb900]",
    labelColor: "text-[#e1710099]",
    iconColor: "text-[#071e55]",
  },
  {
    number: "Principle 04",
    title: "Mobile-friendly, lightweight interactions",
    description: "Design for quick reviews and decisions, not long, desktop-style analysis.",
    icon: Smartphone,
    color: "border-[#071e55]",
    iconBackground: "bg-[#071e55]",
    labelColor: "text-[#071e5599]",
    iconColor: "text-white",
  },
];

function DesignPrinciples() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-gradient-to-b from-white to-[#f2f3f6] px-4 py-16 md:px-11 md:py-20 desk:px-6">
      <div className="pointer-events-none absolute right-[-140px] top-[88px] -z-10 h-[278px] w-[278px] rounded-full bg-[#7c86ff33] blur-[64px]" />
      <div className="relative mx-auto flex w-full max-w-[328px] flex-col gap-10 md:max-w-[680px] desk:max-w-[800px] desk:gap-16">
        <div className="flex flex-col items-start gap-4">
          <div className="flex items-center gap-2 rounded-full bg-[#fef3c6] px-4 py-2">
            <Sparkles className="h-4 w-4 text-[#973c00]" strokeWidth={1.8} aria-hidden="true" />
            <span className="font-['Arial',sans-serif] text-[14px] font-bold leading-5 text-[#973c00]">Framework</span>
          </div>
          <h2 className="font-['Arial',sans-serif] text-[30px] font-bold leading-9 text-[#071e55] desk:text-[36px] desk:leading-10">Design Principles</h2>
        </div>

        <div className="flex w-full flex-col gap-4 md:gap-5 desk:gap-4">
          {corePrinciples.map(({ number, title, description, icon: Icon, color, iconBackground, labelColor, iconColor }) => (
            <article key={number} className={`min-h-[138px] border-l-4 ${color} bg-[#ffffff99] py-5 pl-4 pr-4 md:px-6 md:py-6 desk:px-10`}>
              <div className="flex items-start gap-4">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] ${iconBackground}`}>
                  <Icon className={`h-6 w-6 ${iconColor}`} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className={`font-['Arial',sans-serif] text-[14px] font-bold uppercase leading-5 tracking-[0.35px] ${labelColor}`}>{number}</p>
                  <h3 className="font-['Arial',sans-serif] text-[18px] font-bold leading-7 text-[#071e55] md:text-[20px]">{title}</h3>
                </div>
              </div>
              <p className="ml-16 mt-2 font-['Arial',sans-serif] text-[16px] font-normal leading-[26px] text-[#45556c]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const solutionDecisions = [
  {
    number: "01",
    numberColor: "text-[#071e5566]",
    title: "AI-Assisted Resume Parsing",
    description: "AI extracts candidate information and organises it into structured fields. Recruiters can review and correct each section before saving the profile.",
    takeaway: "Builds trust while preventing silent errors",
    takeawayStyle: "border-[#00b8db] bg-[#00b8db1a] text-[#005f78]",
  },
  {
    number: "02",
    numberColor: "text-[#00b8db66]",
    title: "Split-Screen Validation Pattern",
    description: "While reviewing parsed data, recruiters can see:",
    comparison: ["The original resume (source of truth)", "The editable structured fields side by side"],
    takeaway: "Reduces back-and-forth, minimizes errors",
    takeawayStyle: "border-[#00b8db] bg-[#00b8db1a] text-[#005f78]",
  },
  {
    number: "03",
    numberColor: "text-[#ffb90066]",
    title: "Wizard-Based Data Review",
    description: "Candidate details are broken into logical sections (Contact, Experience, Education, Skills, etc.) and reviewed step by step.",
    takeaway: "Prevents overwhelm, aligns with natural scanning behavior",
    takeawayStyle: "border-[#ffb900] bg-[#ffb9001a] text-[#973c00]",
  },
  {
    number: "04",
    numberColor: "text-[#071e5566]",
    title: "Position-Centric Candidate Management",
    description: "Candidates are always viewed within the context of a job position, reinforcing task-based thinking rather than profile-based browsing.",
    takeaway: "Two-list model (All Applicants → Shortlisted) enables fast prioritization",
    takeawayStyle: "border-[#071e55] bg-[#071e551a] text-[#071e55]",
  },
  {
    number: "05",
    numberColor: "text-[#00b8db66]",
    title: "Action-Oriented Candidate Profiles",
    description: "Candidate detail screens prioritize immediate actions (call, email, message) and recruitment progress over static information, supporting real-world recruiter workflows.",
    takeaway: "Actions first, details second",
    takeawayStyle: "border-[#00b8db] bg-[#00b8db1a] text-[#005f78]",
  },
  {
    number: "06",
    numberColor: "text-[#ffb90066]",
    title: "Mobile-First Interaction Model",
    description: "Large touch targets, floating primary actions, and minimal typing ensure the app remains usable during meetings, commutes, or on-the-go hiring scenarios.",
    takeaway: "Optimized for real-world mobile contexts",
    takeawayStyle: "border-[#ffb900] bg-[#ffb9001a] text-[#973c00]",
  },
  {
    number: "07",
    numberColor: "text-[#071e5566]",
    title: "Progressive Disclosure of Complexity",
    description: "Advanced filters, sorting, and editing are available when needed, but never upfront, keeping the experience approachable for both junior and experienced recruiters.",
    takeaway: "Simple by default, powerful when needed",
    takeawayStyle: "border-[#071e55] bg-[#071e551a] text-[#071e55]",
  },
];

function SolutionOverview() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-gradient-to-b from-[#f2f3f6] to-[#f2fbfd] px-4 py-16 md:px-11 md:py-20 desk:px-6">
      <div className="pointer-events-none absolute left-[8%] top-[198px] -z-10 h-[384px] w-[384px] rounded-full bg-[#ffe57c33] blur-[64px]" />
      <div className="relative mx-auto flex w-full max-w-[328px] flex-col gap-10 md:max-w-[680px] desk:max-w-[800px] desk:gap-12">
        <div className="flex flex-col items-start gap-4">
          <div className="flex items-center gap-2 rounded-full bg-[#cefafe] px-4 py-2">
            <BadgeCheck className="h-4 w-4 text-[#005f78]" strokeWidth={1.8} aria-hidden="true" />
            <span className="font-['Arial',sans-serif] text-[14px] font-bold leading-5 text-[#005f78]">The Solution</span>
          </div>
          <h2 className="font-['Arial',sans-serif] text-[30px] font-bold leading-9 text-[#071e55] desk:text-[36px] desk:leading-10">Solution Overview</h2>
          <div className="flex flex-col gap-4 font-['Arial',sans-serif] text-[16px] font-normal leading-[26px] text-[#314158]">
            <p>
              HiRe brings resume capture, candidate information review, shortlisting and communication into a single mobile workflow.
            </p>
            <p>
              Recruiters can scan or upload resumes, review extracted information against the original document, and manage candidates within the context of open positions.
            </p>
          </div>
          <div className="w-full rounded-[14px] border-l-4 border-[#00b8db] bg-[#00b8db1a] px-4 py-4 md:px-6 md:py-5">
            <p className="font-['Arial',sans-serif] text-[16px] font-normal leading-[26px] text-[#314158] md:text-[18px] md:leading-[29.25px]">
              Key workflows, such as shortlisting, contacting candidates, and tracking recruitment progress, are intentionally consolidated into minimal, focused screens to reduce context switching and cognitive load. The experience is optimized for <strong className="font-bold text-[#071e55]">speed, clarity, and trust</strong>, ensuring recruiters can make confident decisions while working on the move.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col gap-6 md:gap-8 desk:gap-12">
          <h3 className="font-['Arial',sans-serif] text-[26px] font-bold leading-9 text-[#071e55] md:text-[28px] desk:text-[30px]">Key Design Decisions</h3>
          <div className="flex w-full flex-col gap-5 md:gap-6 desk:gap-8">
            {solutionDecisions.map(({ number, numberColor, title, description, comparison, takeaway, takeawayStyle }) => (
              <article key={number} className="flex w-full items-start gap-4 bg-[#ffffff99] p-3 md:gap-5 md:p-4 desk:gap-8">
                <div className="w-10 shrink-0 pt-1 md:w-12 desk:w-16">
                  <span className={`font-['Arial',sans-serif] text-[28px] font-black leading-10 md:text-[32px] desk:text-[36px] ${numberColor}`}>{number}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-['Arial',sans-serif] text-[18px] font-bold leading-7 text-[#071e55] md:text-[20px]">{title}</h4>
                  <p className="mt-2 font-['Arial',sans-serif] text-[16px] font-normal leading-[26px] text-[#314158]">{description}</p>
                  {comparison && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="rounded-[10px] border-l-4 border-[#071e55] bg-[#071e550d] px-3 py-2 font-['Arial',sans-serif] text-[14px] leading-5 text-[#314158]">{comparison[0]}</span>
                      <span className="rounded-[10px] border-l-4 border-[#00b8db] bg-[#00b8db0d] px-3 py-2 font-['Arial',sans-serif] text-[14px] leading-5 text-[#314158]">{comparison[1]}</span>
                    </div>
                  )}
                  <div className={`mt-3 inline-flex max-w-full items-start rounded-[10px] border-l-4 px-3 py-2 font-['Arial',sans-serif] text-[14px] font-bold leading-5 ${takeawayStyle}`}>
                    <span className="mr-1 shrink-0" aria-hidden="true">✓</span>
                    <span>{takeaway}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


function InformationArchitecture() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-gradient-to-b from-[#f2fbfd] to-white px-4 py-16 md:px-11 md:py-20 desk:px-6">
      <div className="relative mx-auto flex w-full max-w-[328px] flex-col gap-8 md:max-w-[680px] desk:max-w-[800px] desk:gap-12">
        <div className="flex flex-col items-start gap-4">
          <div className="flex items-center gap-2 rounded-full bg-[#e7e9ee] px-4 py-2">
            <img src={structureIcon} alt="" aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span className="font-['Arial',sans-serif] text-[14px] font-bold leading-5 text-[#071e55]">Structure</span>
          </div>
          <h2 className="font-['Arial',sans-serif] text-[30px] font-bold leading-9 text-[#071e55] desk:text-[36px] desk:leading-10">Information Architecture</h2>
          <p className="font-['Arial',sans-serif] text-[16px] font-normal leading-[26px] text-[#314158] md:text-[18px] md:leading-[29.25px]">
            The information architecture was designed around <strong className="font-bold text-[#071e55]">how recruiters think and work,</strong> starting from open positions, narrowing down candidates, and progressively moving toward shortlisting and outreach.
          </p>
          <div className="w-full border-l-4 border-[#00b8db] pl-5 py-2 md:pl-7">
            <p className="font-['Arial',sans-serif] text-[16px] font-normal leading-[26px] text-[#314158] md:text-[18px] md:leading-[29.25px]">
              The structure prioritizes <strong className="font-bold text-[#007595]">task flow over features</strong>, ensuring that key actions such as filtering, shortlisting, and contacting candidates remain easily accessible without overwhelming the user.
            </p>
          </div>
        </div>

        <div className="w-full">
          <img src={iaDesktop} alt="HiRe information architecture diagram for desktop" className="hidden h-auto w-full desk:block" />
          <img src={iaTablet} alt="HiRe information architecture diagram for tablet" className="hidden h-auto w-full md:block desk:hidden" />
          <img src={iaMobile} alt="HiRe information architecture diagram for mobile" className="h-auto w-full md:hidden" />
        </div>
      </div>
    </section>
  );
}

function LowFidelityExploration() {
  return (
    <section className="w-full bg-white px-4 py-16 md:px-11 md:py-20 desk:px-6">
      <div className="mx-auto flex w-full max-w-[328px] flex-col gap-10 md:max-w-[680px] md:gap-12 desk:max-w-[800px] desk:gap-16">
        <div className="flex flex-col items-start gap-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#fef3c6] px-4 py-2">
            <img src={ideationIcon} alt="" aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span className="font-['Arial',sans-serif] text-[14px] font-bold leading-5 text-[#973c00]">Ideation</span>
          </div>
          <h2 className="font-['Arial',sans-serif] text-[30px] font-bold leading-9 text-[#071e55] desk:text-[36px] desk:leading-10">Low-Fidelity Exploration</h2>
          <p className="font-['Arial',sans-serif] text-[16px] font-normal leading-[26px] text-[#314158] md:text-[18px] md:leading-[29.25px]">
            Early concepts were explored through quick hand-drawn wireframes to validate layout, flow, and screen hierarchy.
          </p>
        </div>
        <img
          src={lowFidelityExploration}
          alt="Hand-drawn mobile wireframes on paper, with a keyboard and pencils on the desk"
          className="block h-auto w-full"
        />
      </div>
    </section>
  );
}

export default function CaseStudyHire() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <Hero />
      <ProjectOverview />
      <ProblemContext />
      <DesignBrief />
      <DesignIntent />
      <CaseStudyScope />
      <ResearchInsights />
      <ProblemStatement />
      <DesignGoals />
      <DesignPrinciples />
      <SolutionOverview />
      <InformationArchitecture />
      <LowFidelityExploration />
      <CaseStudyHireFinalUIs />
      <CaseStudyHireImpact />
      <div className="w-full md:mx-auto md:max-w-[768px] desk:mx-0 desk:max-w-none">
        <ContactBar />
        <Footer />
      </div>
    </div>
  );
}
