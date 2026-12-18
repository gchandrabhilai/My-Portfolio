import { useState, useRef, useEffect, lazy, Suspense, startTransition } from "react";
import { Link } from "react-router";

const DesktopProto = lazy(() => import("@/imports/DesktopProto"));
const TabletProto = lazy(() => import("@/imports/TabletProto"));
const MobileProto = lazy(() => import("@/imports/MobileProto"));

// ─── Images ──────────────────────────────────────────────────────────────────
import imgHeroBg from "@/imports/ActDesktop/20877d6485ee1adf1713c2b19fa4b412fb58c0c9.png";
import imgEngineer from "@/imports/ActDesktop/ce366abefdeb9f84da8048ad51289fd28f2c0a94.png";
import imgOldTool from "@/imports/ActDesktop/8a9591b2b7f8da9b513be7a1527e4510912b7bbc.png";
import imgConcept1 from "@/imports/ActDesktop/3e0b194b94d8cc2f059b90b126ced509aea5c6e2.png";
import imgConcept2 from "@/imports/ActDesktop/f03154afbbe6128d6b65c67a9f714e556cb5cdf3.png";
import imgConcept3 from "@/imports/ActDesktop/5dcd877e70e76dbf8eac244c1e206943b3875717.png";
import imgStep1 from "@/imports/ActDesktop/b62810638d22578a198dd97312e78677a0c68c1f.png";
import imgStep2 from "@/imports/ActDesktop/a6eda20adca4e919df9416b521f9aa6cfebb3faf.png";
import imgStep3 from "@/imports/ActDesktop/9712515441e8a5119b1e627c9b00fd8c0cbac600.png";
import imgStep4 from "@/imports/ActDesktop/f3d4cd3500e546019e4299c8ef3e1d38f99fe465.png";

// ─── Shared ───────────────────────────────────────────────────────────────────

function SectionHeader({ title }: { title: string }) {
  return (
    <h2 className="font-['Roboto_Slab',sans-serif] font-bold text-[#1a3020] text-[24px] md:text-[28px] leading-normal">
      {title}
    </h2>
  );
}

function SubHeader({ title }: { title: string }) {
  return (
    <h3 className="font-['Roboto_Slab',sans-serif] font-bold text-[#283d2e] text-[16px] md:text-[18px] leading-normal">
      {title}
    </h3>
  );
}

function BodyText({ children, semibold }: { children: React.ReactNode; semibold?: boolean }) {
  return (
    <p className={`font-['Manrope',sans-serif] ${semibold ? "font-semibold" : "font-normal"} text-[#556b5d] text-[14px] leading-[1.6]`}>
      {children}
    </p>
  );
}

// ─── Static Annotated Image (for step screenshots) ───────────────────────────

// Image annotations are calibrated against 800px wide images.
// left is converted to % so pills scale proportionally on any screen width.
function AnnotatedImage({
  src,
  alt,
  annotations,
}: {
  src: string;
  alt: string;
  annotations?: { label: string; left: number; top: number }[];
}) {
  return (
    <div className="relative w-full shadow-[0px_1px_1px_rgba(0,0,0,0.3),0px_2px_3px_rgba(0,0,0,0.15)]">
      <img src={src} alt={alt} className="w-full block rounded-[6px]" />
      {annotations?.map((ann) => (
        <div
          key={ann.label}
          className="absolute bg-[#d4f34a] flex items-center px-[16px] py-[6px] rounded-[12px] drop-shadow-[0px_4px_4px_rgba(0,0,0,0.15)] pointer-events-none"
          style={{ left: `${(ann.left / 800) * 100}%`, top: ann.top }}
        >
          <span className="font-['Manrope',sans-serif] font-bold text-[#1a3020] text-[11px] leading-[14px] whitespace-nowrap">
            {ann.label}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Hover-Play GIF ──────────────────────────────────────────────────────────

function HoverPlayImage({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const [hovered, setHovered] = useState(false);
  const [playKey, setPlayKey] = useState(0);

  return (
    <div
      className="relative w-full rounded-[6px] overflow-hidden cursor-pointer shadow-[0px_1px_1px_rgba(0,0,0,0.3),0px_2px_3px_rgba(0,0,0,0.15)]"
      onMouseEnter={() => { setPlayKey((k) => k + 1); setHovered(true); }}
      onMouseLeave={() => setHovered(false)}
    >
      {/* GIF — always in DOM to preserve layout; key forces restart on each hover */}
      <img key={playKey} src={src} alt={alt} className="w-full block" />

      {/* Full dark overlay with play button — covers GIF completely when not hovered */}
      <div
        className="absolute inset-0 bg-[#1a3020]/80 flex flex-col items-center justify-center gap-3 transition-opacity duration-200"
        style={{ opacity: hovered ? 0 : 1, pointerEvents: hovered ? "none" : "auto" }}
      >
        <div className="bg-[#d4f34a] rounded-full w-12 h-12 flex items-center justify-center shadow-lg">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M8 5L19 12L8 19V5Z" fill="#1a3020" />
          </svg>
        </div>
        <span className="font-['Manrope',sans-serif] font-semibold text-white text-[13px]">
          Hover to play
        </span>
      </div>
    </div>
  );
}

// ─── GreenCard ───────────────────────────────────────────────────────────────

function GreenCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="bg-[rgba(188,203,164,0.8)] rounded-[16px] p-4 flex flex-col gap-2">
      <p className="font-['Manrope',sans-serif] font-bold text-[#1a3020] text-[16px] leading-[1.4]">
        {title}
      </p>
      <p className="font-['Manrope',sans-serif] font-normal text-[#283d2e] text-[14px] leading-[1.6]">
        {body}
      </p>
    </div>
  );
}

function YellowCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="bg-[#eefab7] rounded-[16px] p-4 flex flex-col gap-2">
      <p className="font-['Manrope',sans-serif] font-bold text-[#1a3020] text-[16px] leading-[1.4]">
        {title}
      </p>
      <p className="font-['Manrope',sans-serif] font-normal text-[#283d2e] text-[14px] leading-[1.6]">
        {body}
      </p>
    </div>
  );
}

function OutlinedCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="bg-[#f8f9f5] rounded-[16px] p-[17px] flex flex-col gap-2 border border-[rgba(40,61,46,0.5)]">
      <p className="font-['Manrope',sans-serif] font-bold text-[#283d2e] text-[16px] leading-[1.4]">
        {title}
      </p>
      <p className="font-['Manrope',sans-serif] font-normal text-[#283d2e] text-[14px] leading-[1.6]">
        {body}
      </p>
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function handleContactClick(event: React.MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white w-full sticky top-0 z-50 border-b border-[#e8eae4]">
      <div className="flex items-center justify-between px-6 py-4 md:px-11 md:py-6 desk:px-20">
        <Link
          to="/"
          className="font-['Manrope',sans-serif] font-semibold text-[#212121] text-[16px] py-2 relative flex items-center gap-1.5
            after:absolute after:bottom-0 after:left-0 after:h-[4px] after:w-0 after:bg-[#d4f34a]
            after:transition-all after:duration-200 hover:text-[#1a3020] hover:after:w-full transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 10.5L12 3L21 10.5M5.5 8.5V20H18.5V8.5M9.5 20V13H14.5V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Home
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <Link
            to="/#about"
            className="font-['Manrope',sans-serif] font-semibold text-[#212121] text-[16px] py-2 relative
              after:absolute after:bottom-0 after:left-0 after:h-[4px] after:w-0 after:bg-[#d4f34a]
              after:transition-all after:duration-200 hover:text-[#1a3020] hover:after:w-full transition-colors"
          >
            About me
          </Link>
          <a
            href="/case-study/act#contact"
            onClick={handleContactClick}
            className="font-['Manrope',sans-serif] font-semibold text-[#212121] text-[16px] py-2 relative
              after:absolute after:bottom-0 after:left-0 after:h-[4px] after:w-0 after:bg-[#d4f34a]
              after:transition-all after:duration-200 hover:text-[#1a3020] hover:after:w-full transition-colors"
          >
            Connect
          </a>
        </div>
        <button
          className="md:hidden p-1 -mr-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            {open ? (
              <path d="M18 6L6 18M6 6L18 18" stroke="#264D32" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M3 18V16H21V18H3ZM3 13V11H21V13H3ZM3 8V6H21V8H3Z" fill="#264D32" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t border-[#e8eae4] px-6 py-4 flex flex-col gap-4">
          <Link
            to="/#about"
            onClick={() => setOpen(false)}
            className="font-['Manrope',sans-serif] font-semibold text-[#212121] text-[16px] py-2 relative w-fit
              after:absolute after:bottom-0 after:left-0 after:h-[4px] after:w-0 after:bg-[#d4f34a]
              after:transition-all after:duration-200 hover:text-[#1a3020] hover:after:w-full transition-colors"
          >
            About me
          </Link>
          <a
            href="/case-study/act#contact"
            onClick={(event) => {
              handleContactClick(event);
              setOpen(false);
            }}
            className="font-['Manrope',sans-serif] font-semibold text-[#212121] text-[16px] py-2 relative w-fit
              after:absolute after:bottom-0 after:left-0 after:h-[4px] after:w-0 after:bg-[#d4f34a]
              after:transition-all after:duration-200 hover:text-[#1a3020] hover:after:w-full transition-colors"
          >
            Connect
          </a>
        </div>
      )}
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative w-full">
      <img
        src={imgHeroBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      <div className="backdrop-blur-[3px] bg-black/25 relative w-full flex flex-col items-center justify-center pb-12 pt-[100px] md:pb-16 md:pt-[120px]">
        <div className="backdrop-blur-[4px] bg-black/60 rounded-[20px] border-2 border-[#323d50] flex flex-col gap-8 md:gap-10 p-6 md:p-8 w-full max-w-[calc(100%-32px)] md:max-w-[700px] desk:max-w-[800px]">
          {/* Badge */}
          <div className="flex flex-col gap-6">
            <div className="bg-white/10 border border-white/20 rounded-full flex items-center gap-2 px-4 py-2 self-start">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
                <rect x="1" y="1" width="14" height="14" rx="2" stroke="white" strokeWidth="1.33" />
                <path d="M6 1.33V2.67M10 1.33V2.67M1.33 10H2.67M1.33 6H2.67M13.33 10H14.67M13.33 6H14.67M6 13.33V14.67M10 13.33V14.67" stroke="white" strokeWidth="1.33" strokeLinecap="round" />
              </svg>
              <span className="font-['Manrope',sans-serif] font-normal text-white text-[13px] md:text-[14px] whitespace-nowrap">
                ENTERPRISE UX CASE STUDY
              </span>
            </div>
            <h1
              className="font-['Roboto_Slab',sans-serif] font-bold text-white text-[36px] md:text-[52px] desk:text-[64px] leading-[1.1] md:leading-[90px]"
            >
              Application Configuration Tool
            </h1>
          </div>
          <p className="font-['Manrope',sans-serif] font-medium text-white text-[16px] md:text-[18px] desk:text-[20px] leading-[1.6]">
            Modernizing critical infrastructure configuration for power system engineers, transforming a 15-year legacy desktop tool into an intuitive web-based platform.
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── Content wrapper ─────────────────────────────────────────────────────────

function ContentSection({ children, noBorderTop }: { children: React.ReactNode; noBorderTop?: boolean }) {
  return (
    <div className={`w-full flex justify-center px-6 md:px-11 desk:px-20 ${noBorderTop ? "" : "border-t border-[#e8eae4]"}`}>
      <div className="w-full max-w-[800px] py-10 md:py-[40px] flex flex-col gap-8">
        {children}
      </div>
    </div>
  );
}

// ─── Section 1 – What was this project? ─────────────────────────────────────

function WhatWasThis() {
  return (
    <ContentSection noBorderTop>
      <SectionHeader title="What was this project?" />

      <div className="font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[14px] leading-[1.6]">
        <span className="font-semibold text-[#556b5d]">Application Configuration Tool (ACT</span>
        {`) is the core workspace of a next-generation web platform that replaces a 15 year old desktop application used by power system engineers to configure and monitor `}
        <span className="font-semibold text-[#556b5d]">Intelligent Electronic Devices (IEDs).</span>
        <br /><br />
        Since these devices are critical to protecting and controlling power networks, the redesign focused on modernizing a complex engineering workflow without compromising the speed, accuracy, and efficiency that experienced engineers depended on.
      </div>

      {/* Project metadata card */}
      <div className="bg-[#f8f9f5] rounded-[16px] p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { icon: "building", label: "Industry", value: "Power Systems & Electrification" },
            { icon: "target", label: "Product Goal", value: "Modernize a legacy desktop application into a scalable web platform" },
            { icon: "user", label: "My Role", value: "UX/UI Designer" },
            { icon: "users", label: "Primary users", value: "Power System Engineers" },
            { icon: "search", label: "Scope of Case Study", value: "Designing the core Application Configuration workflow" },
          ].map((item) => (
            <div key={item.label} className="flex gap-3 items-start">
              <MetaIcon type={item.icon} />
              <div className="flex flex-col gap-0.5">
                <p className="font-['Manrope',sans-serif] font-bold text-[#1a3020] text-[16px] leading-[24px]">
                  {item.label}
                </p>
                <p className="font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[14px] leading-[20px]">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Engineer photo */}
      <div className="w-full h-[220px] md:h-[320px] rounded-[16px] overflow-hidden">
        <img src={imgEngineer} alt="Engineer using PCE" className="w-full h-full object-cover" />
      </div>
    </ContentSection>
  );
}

function MetaIcon({ type }: { type: string }) {
  const icons: Record<string, React.ReactNode> = {
    building: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0 mt-1">
        <path d="M3 18V4a1 1 0 011-1h12a1 1 0 011 1v14M1 18h18M8 18v-4h4v4" stroke="#556B5D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    target: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0 mt-1">
        <circle cx="10" cy="10" r="8" stroke="#556B5D" strokeWidth="2" />
        <circle cx="10" cy="10" r="4" stroke="#556B5D" strokeWidth="2" />
        <circle cx="10" cy="10" r="1" fill="#556B5D" />
      </svg>
    ),
    user: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0 mt-1">
        <path d="M10 10a4 4 0 100-8 4 4 0 000 8zM3 18a7 7 0 0114 0" stroke="#556B5D" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    users: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0 mt-1">
        <path d="M14 10a3 3 0 100-6 3 3 0 000 6zM6 10a3 3 0 100-6 3 3 0 000 6zM1 17a5 5 0 0110 0M9 17a5 5 0 0110 0" stroke="#556B5D" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    search: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0 mt-1">
        <circle cx="8.5" cy="8.5" r="5.5" stroke="#556B5D" strokeWidth="2" />
        <path d="M17 17l-3.5-3.5" stroke="#556B5D" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  };
  return <>{icons[type] ?? null}</>;
}

// ─── Section 2 – What did I work on? ─────────────────────────────────────────

function WhatDidIWorkOn() {
  const roleTags = [
    "Understanding engineering workflows",
    "End-to-end UX & UI Design",
    "Design System Extension",
    "Collaboration with Engineers",
    "Prototype & Validation",
  ];
  return (
    <ContentSection>
      <SectionHeader title="What did I work on?" />
      <div className="font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[14px] leading-[1.6]">
        While the overall platform included multiple workflows, this case study focuses on the Application Configuration Tool (ACT), the primary workspace where
        <span className="font-semibold"> engineers create, inspect, validate, and manage relay logic</span>
        . Although it appears as a single feature, it brings together several interconnected tasks that support accurate decision making in a safety-critical environment.
      </div>

      {/* Role card */}
      <div className="bg-[#f8f9f5] rounded-[16px] p-6 flex flex-col gap-4">
        <SubHeader title="What was my role?" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {roleTags.map((tag) => (
            <div key={tag} className="bg-[rgba(188,203,164,0.8)] rounded-[16px] px-4 py-2">
              <p className="font-['Manrope',sans-serif] font-medium text-[#1a3020] text-[15px] leading-[22.5px]">
                {tag}
              </p>
            </div>
          ))}
        </div>
      </div>
    </ContentSection>
  );
}

// ─── Section 3 – Why did this workflow need a redesign? ──────────────────────

function WhyRedesign() {
  return (
    <ContentSection>
      <SectionHeader title="Why did this workflow need a redesign?" />

      <div className="font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[14px] leading-[1.6]">
        The legacy application had evolved over more than 15 years to support
        <span className="font-semibold"> increasingly complex engineering workflows.</span>
        {` While powerful, it had become difficult to `}
        <span className="font-bold text-[#556b5d]">learn, navigate, and maintain.</span>
        {` Through discussions with engineers, workflow analysis, and usability observations, I identified several recurring challenges that shaped the redesign.`}
      </div>

      {/* Primary Users card */}
      <div className="bg-[#f8f9f5] rounded-[16px] p-6 flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <SubHeader title="Who are the Primary Users?" />
          <div className="font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[14px] leading-[1.6]">
            This workflow was primarily used by{" "}
            <span className="font-semibold">Power System Engineers</span>
            {` working with Intelligent Electronic Devices (IEDs).`}
            <br />
            Depending on the project stage, they typically worked in one or more of these roles:
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <GreenCard title="Configuration Creators" body="Design and validate device logic off-site" />
          <GreenCard title="Field Engineers" body="Deploy configurations, commission devices, and diagnose live issues" />
          <GreenCard title="Trainers" body="Teach engineers how to use the software effectively" />
        </div>
        <p className="font-['Manrope',sans-serif] font-medium text-[#556b5d] text-[14px] leading-[1.6]">
          Although their responsibilities differed, all of them relied on the same workflow to build, inspect, and validate device logic.
        </p>
      </div>

      {/* Old Tool screenshot */}
      <div className="flex flex-col items-end">
        <div className="bg-[#d4f34a] px-10 pt-2 pb-6 font-['Manrope',sans-serif] font-bold text-[#1a3020] text-[14px] rounded-tl-[20px] rounded-tr-[20px] -mb-[1px] mr-10 self-start">
          Old Tool
        </div>
        <div className="relative w-full rounded-[16px] overflow-hidden border-2 border-[#283d2e]">
          <img
            src={imgOldTool}
            alt="Legacy ACT application screenshot"
            className="w-full block"
            style={{ height: "auto" }}
          />
        </div>
      </div>

      {/* Key challenges */}
      <div className="flex flex-col gap-4">
        <SubHeader title="What were the Key Workflow Challenges?" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <OutlinedCard
            title="01. Limited visibility of signal flow"
            body="Engineers had to switch between multiple tabs to trace how signals propagated through the system, making troubleshooting slow and mentally demanding."
          />
          <OutlinedCard
            title="02. No complete view of the configuration"
            body="The application lacked a unified view of the overall relay logic. Understanding relationships between different logic blocks required constant navigation across separate workspaces."
          />
          <OutlinedCard
            title="03. Inconsistent configuration structure"
            body="Each engineer organized configurations differently, making projects difficult to review, troubleshoot, and hand over across teams."
          />
          <OutlinedCard
            title="04. Heavy reliance on copied configurations"
            body="Since reusable logic patterns were limited, engineers frequently copied and modified existing configurations, increasing the risk of hidden inconsistencies."
          />
          <OutlinedCard
            title="05. Slow validation and diagnosis"
            body="Validating logic and diagnosing issues required navigating across multiple screens, making common engineering tasks slower than necessary."
          />
        </div>

        {/* Dark insight card */}
        <div className="bg-[#1a3020] rounded-[16px] px-5 py-4 flex flex-col gap-4">
          <p className="font-['Roboto_Slab',sans-serif] font-bold text-white text-[18px] leading-[22.5px]">
            What these challenges revealed?
          </p>
          <p className="font-['Manrope',sans-serif] font-medium text-white text-[14px] leading-[1.6]">
            {`The core issue wasn't the domain itself, it was the fragmented workflow. Engineers needed better visibility, traceability, and consistency without disrupting the expert workflows they had built over years of experience.`}
          </p>
        </div>
      </div>
    </ContentSection>
  );
}

// ─── ACT Canvas Proto — three responsive variants from Figma ─────────────────

function ACTCanvasMockup() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    startTransition(() => setReady(true));
  }, []);

  if (!ready) return <div className="w-full" />;

  return (
    <div className="w-full">
      {/* Mobile (<768px): full-width, 282px tall, scrollable canvas */}
      <div className="block md:hidden w-full">
        <Suspense fallback={null}><MobileProto /></Suspense>
      </div>
      {/* Tablet (768–1199px): 680px wide canvas */}
      <div className="hidden md:block desk:hidden overflow-hidden">
        <Suspense fallback={null}><TabletProto /></Suspense>
      </div>
      {/* Desktop (≥1200px): 800px wide canvas, fills content area exactly */}
      <div className="hidden desk:block overflow-hidden">
        <Suspense fallback={null}><DesktopProto /></Suspense>
      </div>
    </div>
  );
}

// ─── Section 4 – What guided my design decisions? ────────────────────────────

function WhatGuidedDecisions() {
  const principles = [
    { n: "01", title: "Preserve System-Level Visibility", body: "Engineers should always be able to understand the overall system logic without losing context." },
    { n: "02", title: "Progressive Disclosure of Complexity", body: "Show high-level information by default while keeping detailed configurations available when needed." },
    { n: "03", title: "Design for Traceability", body: "Make it easy to trace signal flow, inspect relationships, and validate system behaviour." },
    { n: "04", title: "Support Multiple Expert Workflows", body: "Support different working styles without forcing engineers into a single way of configuring devices." },
    { n: "05", title: "Reduce Cognitive Load Through Meaningful Grouping", body: "Organize related logic into meaningful groups that are easier to understand, review, and maintain." },
    { n: "06", title: "Respect Legacy Without Being Constrained by It", body: "Retain familiar interaction patterns where they add value, while modernizing workflows that improve usability and efficiency." },
  ];

  const benefits = [
    { title: "Maintain a complete system view", body: "Understand the overall configuration without constantly switching between tabs." },
    { title: "Trace signal flow with confidence", body: "Follow signal propagation and inspect dependencies with minimal effort." },
    { title: "Reveal details only when needed", body: "Keep the workspace clean while making detailed configurations easy to access." },
    { title: "Reuse logic with consistency", body: "Encourage reusable configuration patterns that reduce setup time and errors." },
  ];

  return (
    <ContentSection>
      <SectionHeader title="What guided my design decisions?" />
      <BodyText>
        {`The goal wasn't to redesign the interface from scratch, it was to improve a workflow that experienced engineers relied on every day. Every design decision needed to simplify complex interactions while preserving familiar mental models and supporting the accuracy required in a safety-critical environment.`}
      </BodyText>

      {/* Principles grid */}
      <div className="flex flex-col gap-4">
        <SubHeader title="The principles that guided every decision" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {principles.map((p) => (
            <YellowCard key={p.n} title={`${p.n}. ${p.title}`} body={p.body} />
          ))}
        </div>
      </div>

      {/* Approach */}
      <div className="flex flex-col gap-4">
        <SubHeader title="What was my approach?" />
        <p className="font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[14px] leading-[1.6]">
          Rather than focusing on individual screens, I rethought how engineers interacted with the entire configuration workflow.
          <br /><br />
          <span className="font-semibold">The objective was to transform a fragmented, tab-based workflow into a unified workspace that improved visibility, traceability, and consistency while preserving the flexibility experienced engineers expected.</span>
        </p>

        {/* Fragmented → Unified */}
        <div className="flex flex-col md:flex-row items-stretch gap-3 md:gap-8 md:items-center">
          <div className="flex-1 bg-[#f8f9f5] rounded-[16px] p-[17px] border border-[rgba(40,61,46,0.5)] flex flex-col gap-2">
            <p className="font-['Manrope',sans-serif] font-bold text-[#1a3020] text-[16px]">Fragmented</p>
            <p className="font-['Manrope',sans-serif] font-normal text-[#283d2e] text-[14px] leading-[1.6]">Tab-based, context-switching workflow</p>
          </div>
          <div className="flex items-center justify-center shrink-0">
            {/* → on md+, ↓ on mobile */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="hidden md:block">
              <path d="M5 12H19M12 5L19 12L12 19" stroke="#283D2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="block md:hidden">
              <path d="M12 5V19M5 12L12 19L19 12" stroke="#283D2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="flex-1 bg-[#d4f34a] rounded-[16px] p-4 flex flex-col gap-2">
            <p className="font-['Manrope',sans-serif] font-bold text-[#1a3020] text-[16px]">Unified</p>
            <p className="font-['Manrope',sans-serif] font-normal text-[#283d2e] text-[14px] leading-[1.6]">Canvas-driven, holistic view</p>
          </div>
        </div>
      </div>

      {/* ACT Canvas mockup */}
      <ACTCanvasMockup />

      {/* Benefits card */}
      <div className="bg-[#f8f9f5] rounded-[16px] p-6 flex flex-col gap-4">
        <SubHeader title="What were the benefits of this Approach?" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {benefits.map((b) => (
            <GreenCard key={b.title} title={b.title} body={b.body} />
          ))}
        </div>
      </div>
    </ContentSection>
  );
}

// ─── Section 5 – How did I arrive at the final solution? ─────────────────────

function HowFinalSolution() {
  const userFeedback = [
    { type: "New Users", body: "Preferred clarity and reduced visual load." },
    { type: "Expert Users", body: "Valued traceability and system visibility." },
    { type: "Veteran Users", body: "Resisted losing tab-based workflows." },
  ];

  return (
    <ContentSection>
      <SectionHeader title="How did I arrive at the final solution?" />
      <BodyText>
        {`There wasn't a single obvious solution to redesigning this workflow. Improving visibility often increased visual complexity, while simplifying the interface could make signal traceability more difficult. Instead of committing to one direction early, I explored multiple approaches and validated them with engineers to understand the trade-offs before arriving at the final design.`}
      </BodyText>

      {/* Concept 01 */}
      <div className="flex flex-col gap-4">
        <SubHeader title="Concept 01 : Complete System Visibility" />
        <BodyText>
          A single canvas displaying all Application Groups and their connections simultaneously, giving engineers a complete overview of signal propagation across the system.
        </BodyText>
        <HoverPlayImage src={imgConcept1} alt="Concept 01 - Complete System Visibility" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#f8f9f5] rounded-[16px] p-[17px] flex flex-col gap-2 border border-[rgba(40,61,46,0.5)]">
            <p className="font-['Manrope',sans-serif] font-bold text-[#283d2e] text-[16px] leading-[22.5px]">Strengths</p>
            <ul className="list-disc pl-5 flex flex-col gap-0.5 font-['Manrope',sans-serif] font-normal text-[#283d2e] text-[14px] leading-[1.6]">
              <li>Best overall visibility</li>
              <li>Easy to trace signal propagation</li>
              <li>Strong support for analysis and troubleshooting</li>
            </ul>
          </div>
          <div className="bg-[rgba(188,203,164,0.8)] rounded-[16px] p-4 flex flex-col gap-2">
            <p className="font-['Manrope',sans-serif] font-bold text-[#1a3020] text-[16px] leading-[22.5px]">Trade-off</p>
            <ul className="list-disc pl-5 flex flex-col gap-0.5 font-['Manrope',sans-serif] font-normal text-[#283d2e] text-[14px] leading-[1.6]">
              <li>Large configurations became visually dense and difficult to navigate.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Concept 02 */}
      <div className="flex flex-col gap-4">
        <SubHeader title="Concept 02 : Focused Configuration" />
        <BodyText>
          Connections remained hidden until selected, reducing visual clutter and allowing engineers to focus on the task at hand.
        </BodyText>
        <HoverPlayImage src={imgConcept2} alt="Concept 02 - Focused Configuration" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#f8f9f5] rounded-[16px] p-[17px] flex flex-col gap-2 border border-[rgba(40,61,46,0.5)]">
            <p className="font-['Manrope',sans-serif] font-bold text-[#283d2e] text-[16px] leading-[22.5px]">Strengths</p>
            <ul className="list-disc pl-5 flex flex-col gap-0.5 font-['Manrope',sans-serif] font-normal text-[#283d2e] text-[14px] leading-[1.6]">
              <li>Cleaner interface</li>
              <li>Lower cognitive load</li>
              <li>Better scalability</li>
            </ul>
          </div>
          <div className="bg-[rgba(188,203,164,0.8)] rounded-[16px] p-4 flex flex-col gap-2">
            <p className="font-['Manrope',sans-serif] font-bold text-[#1a3020] text-[16px] leading-[22.5px]">Trade-off</p>
            <ul className="list-disc pl-5 flex flex-col gap-0.5 font-['Manrope',sans-serif] font-normal text-[#283d2e] text-[14px] leading-[1.6]">
              <li>Reduced awareness of the overall system and required additional interaction to understand signal relationships.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* User feedback */}
      <div className="bg-[#f8f9f5] rounded-[16px] p-6 flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <SubHeader title="What engineers told us?" />
          <p className="font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[14px] leading-[1.6]">
            We evaluated both concepts with engineers across different experience levels. Their feedback revealed distinct priorities, helping us understand what to preserve, what to simplify, and where to find the right balance.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {userFeedback.map((f) => (
            <div key={f.type} className="bg-[rgba(188,203,164,0.8)] rounded-[16px] p-4 flex flex-col gap-2 flex-1 min-w-[140px]">
              <p className="font-['Manrope',sans-serif] font-bold text-[#1a3020] text-[16px] leading-[22.5px]">{f.type}</p>
              <p className="font-['Manrope',sans-serif] font-normal text-[#283d2e] text-[14px] leading-[1.6]">{f.body}</p>
            </div>
          ))}
        </div>
        <div className="bg-[#1a3020] rounded-[16px] p-4">
          <p className="font-['Manrope',sans-serif] font-bold text-white text-[16px] leading-[22.5px]">
            {`There wasn't a perfect solution, only a better balance of competing priorities.`}
          </p>
        </div>
      </div>

      {/* Final direction */}
      <div className="flex flex-col gap-4">
        <SubHeader title="Final Direction : Hybrid Adaptive Canvas" />
        <BodyText>
          The final design combined the best of both concepts — a unified canvas with selective connection visibility. Engineers could see the full system while choosing to reveal connection details on demand, balancing clarity with traceability.
        </BodyText>
        <HoverPlayImage src={imgConcept3} alt="Final Direction - Hybrid Adaptive Canvas" />
        <div className="bg-[#f8f9f5] rounded-[16px] p-[17px] flex flex-col gap-2 relative">
          <div aria-hidden className="absolute border border-[rgba(40,61,46,0.5)] inset-0 rounded-[16px] pointer-events-none" />
          <p className="font-['Manrope',sans-serif] font-bold text-[#283d2e] text-[16px] leading-[22.5px]">Why this worked?</p>
          <div className="flex gap-2">
            <ul className="list-disc pl-5 flex-1 flex flex-col gap-0.5 font-['Manrope',sans-serif] font-normal text-[#283d2e] text-[14px] leading-[1.6]">
              <li>Complete system overview</li>
              <li>Progressive disclosure of complexity</li>
              <li>Familiar interaction patterns</li>
            </ul>
            <ul className="list-disc pl-5 flex-1 flex flex-col gap-0.5 font-['Manrope',sans-serif] font-normal text-[#283d2e] text-[14px] leading-[1.6]">
              <li>Reduced cognitive load</li>
              <li>Better signal traceability</li>
            </ul>
          </div>
        </div>
      </div>
    </ContentSection>
  );
}

// ─── Section 6 – How the solution works? ─────────────────────────────────────

function HowSolutionWorks() {
  const steps = [
    {
      n: "01",
      title: "Finding the right workspace",
      body: "Engineers begin by navigating a familiar plant hierarchy, ensuring continuity with existing workflows while introducing a cleaner, more structured UI.",
      img: imgStep1,
      annotations: [
        { label: "Context-aware selection", left: 488, top: 40 },
        { label: "Structured UI layout", left: 76, top: 36 },
        { label: "Plant hierarchy navigation", left: 9, top: 289 },
      ],
    },
    {
      n: "02",
      title: "Building the configuration",
      body: "Creation tools remain context-aware and unobtrusive, reducing cognitive load during configuration.",
      img: imgStep2,
      annotations: [
        { label: "Drag & drop creation", left: 448, top: 197 },
        { label: "Unobtrusive interface", left: 134, top: 342 },
        { label: "Context-aware toolbar", left: 609, top: 370 },
      ],
    },
    {
      n: "03",
      title: "Understanding connections",
      body: "Once the configuration is complete, engineers can view the entire logic on a single canvas. Selecting any signal highlights its path through connected Application Groups, making relationships easier to understand and significantly improving traceability during validation and troubleshooting.",
      img: imgStep3,
      annotations: [
        { label: "Unified canvas view", left: 276, top: 132 },
        { label: "Application Groups", left: 220, top: 225 },
        { label: "Connection visibility", left: 548, top: 253 },
        { label: "System-level overview", left: 139, top: 347 },
      ],
    },
    {
      n: "04",
      title: "Inspecting configuration details",
      body: "Selecting an Application Group opens a contextual side panel with its parameters and settings. This allows engineers to inspect and edit detailed configurations without leaving the canvas, maintaining focus on the overall system while working on individual components.",
      img: imgStep4,
      annotations: [
        { label: "Canvas remains visible", left: 427, top: 129 },
        { label: "Contextual parameter panel", left: 576, top: 317 },
        { label: "Detailed configuration view", left: 222, top: 377 },
      ],
    },
  ];

  return (
    <ContentSection>
      <SectionHeader title="How the solution works?" />
      <BodyText>
        The redesigned workflow guides engineers from entering the Application Configuration workspace to building, inspecting, and validating complex relay logic, all within a single, connected experience.
      </BodyText>

      {steps.map((step) => (
        <div key={step.n} className="flex flex-col gap-4">
          <SubHeader title={`Step ${step.n}. ${step.title}`} />
          <BodyText>{step.body}</BodyText>
          {/* Mobile: fixed-height scrollable container so the wide image scrolls horizontally */}
          <div className="md:hidden w-full h-[280px] overflow-auto rounded-[12px] shadow-[0px_1px_1px_rgba(0,0,0,0.3),0px_2px_3px_rgba(0,0,0,0.15)]">
            <img src={step.img} alt={`Step ${step.n}`} className="h-full w-auto max-w-none block" />
          </div>
          {/* Tablet/Desktop: full-width annotated image */}
          <div className="hidden md:block">
            <AnnotatedImage src={step.img} alt={`Step ${step.n}`} annotations={step.annotations} />
          </div>
        </div>
      ))}
    </ContentSection>
  );
}

// ─── Section 7 – What changed + What did I learn ─────────────────────────────

function OutcomeSection() {
  return (
    <div className="w-full flex justify-center px-6 md:px-11 desk:px-20 border-t border-[#e8eae4]">
      <div className="w-full max-w-[800px] pt-10 pb-20 md:pt-[40px] md:pb-[80px] flex flex-col gap-8">
        <SectionHeader title="What changed?" />
        <div className="font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[14px] leading-[1.6]">
          The redesign transformed the workflow by:
          <ul className="list-disc pl-5 mt-2 flex flex-col gap-1">
            <li><span className="font-semibold">Bringing fragmented workflows into a single, connected workspace.</span></li>
            <li><span className="font-semibold">Making system relationships easier to understand through improved visibility and signal traceability.</span></li>
            <li><span className="font-semibold">Improving usability while preserving the workflows experienced engineers already relied on.</span></li>
          </ul>
        </div>

        {/* What did I learn card */}
        <div className="bg-[#eefab7] rounded-[16px] p-6 flex flex-col gap-4">
          <SubHeader title="What did I learn?" />
          <div className="font-['Manrope',sans-serif] font-normal text-[#283d2e] text-[14px] leading-[1.6]">
            This project reinforced a few principles that continue to shape how I approach enterprise UX:
            <ul className="list-disc pl-5 mt-2 flex flex-col gap-1">
              <li><span className="font-semibold">{`Enterprise UX isn't about removing complexity—it's about making complexity easier to navigate.`}</span></li>
              <li><span className="font-semibold">{`Respecting users' mental models leads to higher adoption than forcing entirely new workflows.`}</span></li>
              <li><span className="font-semibold">The best solutions emerge through close collaboration with domain experts and continuous validation.</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Contact + Footer ─────────────────────────────────────────────────────────

function ContactBar() {
  return (
    <section className="bg-white w-full border-t border-[#e8eae4]" id="contact">
      <div className="flex flex-col gap-10 items-center px-6 pt-[60px] pb-8 md:px-11 md:pb-10 desk:px-20">
        {/* [The End] — Roboto Slab ExtraBold, light gray, large display text */}
        <p className="font-['Roboto_Slab',sans-serif] font-extrabold text-[#f2f2f2] text-[56px] md:text-[80px] desk:text-[96px] leading-[1.2] whitespace-nowrap text-center w-full max-w-[800px]">
          [The End]
        </p>
        <div className="w-full max-w-[800px] flex flex-col gap-3">
          <p className="font-['Manrope',sans-serif] font-semibold text-[#556b5d] text-[12px] uppercase leading-normal tracking-wide">
            👋 Hi! Like what you see?
          </p>
          <p className="font-['Roboto_Slab',sans-serif] font-extrabold text-[#264d32] text-[28px] md:text-[32px] leading-[1.1]">
            {`Let's Connect!`}
          </p>
          <a href="mailto:gaganmdes15@gmail.com" className="group flex items-center gap-3 mt-1">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="shrink-0">
              <path d="M22 7L13 12.73C12.7 12.9 12.35 13 12 13C11.65 13 11.3 12.9 11 12.73L2 7M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="#1A3020" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="font-['Manrope',sans-serif] font-bold text-[#1a3020] text-[16px] md:text-[20px] leading-normal transition-colors duration-150 group-hover:text-[#264d32]">
              gaganmdes15@gmail.com
            </span>
          </a>
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mt-1">
            {[
              { label: "LinkedIn", href: "https://www.linkedin.com/in/gagan-chandra-design1991/", icon: "li" },
              { label: "Instagram", href: "https://www.instagram.com/gaganchandra2191?igsh=MThlZThnbTJrYWdyYw==", icon: "ig" },
              { label: "WhatsApp", href: "https://wa.me/919643296340?text=%F0%9F%91%8B%20Hello%20Gagan%21", icon: "wa" },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                className="contact-social-link flex w-fit items-center gap-2 font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[16px] leading-normal">
                <SocialIcon type={s.icon} />
                {s.label}
              </a>
            ))}
            <span className="flex items-center gap-2 font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[16px] leading-normal">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.69 13a19.79 19.79 0 01-3.07-8.67A2 2 0 013.6 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.91 9.91a16 16 0 006.18 6.18l.91-.91a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="#1a3020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              +91 9643 296 340
            </span>
          </div>
        </div>
        <div className="w-full max-w-[800px] border-t border-[#e8eae4]" />
      </div>
    </section>
  );
}

function SocialIcon({ type }: { type: string }) {
  if (type === "li") return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="2" y="9" width="4" height="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  if (type === "ig") return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Footer() {
  return (
    <footer className="bg-white w-full">
      <div className="flex flex-col items-center px-6 pt-4 pb-12 md:px-11 desk:px-20">
        <div className="w-full max-w-[800px]">
          <p className="font-['Manrope',sans-serif] font-normal text-[#556b5d] text-[13px] leading-normal text-center">
            © 2025 Gagan Chandra · Made in Figma
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CaseStudyACT() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white flex flex-col min-h-screen hide-scrollbar">
      <Navbar />
      <Hero />
      <WhatWasThis />
      <WhatDidIWorkOn />
      <WhyRedesign />
      <WhatGuidedDecisions />
      <HowFinalSolution />
      <HowSolutionWorks />
      <OutcomeSection />
      <ContactBar />
      <Footer />
    </div>
  );
}
