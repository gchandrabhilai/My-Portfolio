import { Fragment, useEffect } from "react";
import { Navbar, ContactBar, Footer } from "./CaseStudyShared";
import reportingHero from "@/imports/LandingPageDesktop/68cbdf0453a9f2574f3d880ec8d5759b1bb4aeae.png";
import finalReportType from "@/imports/Reporting/final-report-type-hd.png";
import finalFilterSelection from "@/imports/Reporting/final-filter-selection-hd.png";
import finalGeneratedReport from "@/imports/Reporting/final-generated-report-hd.png";
import finalSchedule from "@/imports/Reporting/final-schedule-details-hd.png";
import finalSavedReports from "@/imports/Reporting/final-saved-reports-hd.png";
import finalSchedulePane from "@/imports/Reporting/final-schedule-pane-hd.png";
import earlyStartingPoint from "@/imports/Reporting/early-starting-point.png";
import earlyChoiceNarrowing from "@/imports/Reporting/early-choice-narrowing.png";
import earlyPreview from "@/imports/Reporting/early-preview.png";
import solutionScreen from "@/imports/Reporting/solution-report-highres.png";
import informationArchitecture from "@/imports/Reporting/208-80045_icon5.svg";
import problemIcon from "@/imports/Reporting/tag-problem-exact.svg";
import usersIcon from "@/imports/Reporting/206-77506_icon1.svg";
import approachIcon from "@/imports/Reporting/206-76154_icon1.svg";
import solutionIcon from "@/imports/Reporting/tag-solution-exact.svg";
import explorationIcon from "@/imports/Reporting/206-76264_icon1.svg";
import finalIcon from "@/imports/Reporting/final-design-tag-icon.svg";
import prototypeIcon from "@/imports/Reporting/final-prototype-icon.svg";
import validationIcon from "@/imports/Reporting/206-79163_icon1.svg";
import caseStudyIcon from "@/imports/Reporting/banner-case-study-icon.svg";
import sourceCloudIcon from "@/imports/Reporting/source-cloud.svg";
import sourceVirtualIcon from "@/imports/Reporting/source-virtual.svg";
import sourceFileIcon from "@/imports/Reporting/source-file.svg";
import sourceDatabaseIcon from "@/imports/Reporting/source-database.svg";
import jobReportsIcon from "@/imports/Reporting/job-reports-correct.svg";
import restoreIcon from "@/imports/Reporting/restore.svg";
import replicateIcon from "@/imports/Reporting/replicate.svg";
import copyIcon from "@/imports/Reporting/copy.svg";
import deduplicationIcon from "@/imports/Reporting/deduplication.svg";
import moreIcon from "@/imports/Reporting/more.svg";
import flowAssetIcon from "@/imports/Reporting/flow-asset-selection.svg";
import flowStatusIcon from "@/imports/Reporting/flow-job-status.svg";
import flowDurationIcon from "@/imports/Reporting/flow-duration.svg";
import flowFiltersIcon from "@/imports/Reporting/flow-filters.svg";
import flowCalendarIcon from "@/imports/Reporting/flow-calendar.svg";
import flowFrequencyIcon from "@/imports/Reporting/flow-frequency.svg";
import flowRecipientIcon from "@/imports/Reporting/flow-recipient.svg";
import tabletTaskFlow from "@/imports/Reporting/task-flow-tablet.svg";
import mobileTaskFlow from "@/imports/Reporting/task-flow-mobile.svg";
import mobileInformationArchitecture from "@/imports/Reporting/ia-mobile.svg";
import mobileHero from "@/imports/Reporting/hero-mobile.png";
import mobileProblemDiagram from "@/imports/Reporting/problem-diagram-mobile.png";

const prototypeUrl = "https://www.figma.com/proto/nZgbAvGHEunFpt4Xqq89WG/Current-Works?page-id=0%3A1&node-id=238-39247&viewport=3443%2C-1638%2C0.11&t=0x7nlbV8XIb1qW6C-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=238%3A39247&show-proto-sidebar=1";

function SectionTag({ children, icon }: { children: string; icon: string }) {
  return <span className="inline-flex w-fit shrink-0 items-center gap-[8px] bg-[#d4f34a] px-[20px] py-[10px] font-['Roboto_Slab',serif] text-[14px] font-bold leading-[20px] text-[#364153] whitespace-nowrap"><img src={icon} alt="" className="h-[16px] w-[16px] shrink-0" />{children}</span>;
}

function SectionTitle({ children }: { children: string }) {
  return <h2 className="font-['Roboto_Slab',serif] text-[28px] font-bold leading-normal text-[#0076ce]">{children}</h2>;
}

function Copy({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`font-['Manrope',sans-serif] text-[14px] font-normal leading-[1.6] text-[#364153] ${className}`}>{children}</p>;
}

const sourceCards = [
  { title: "Cloud", detail: "Data", icon: sourceCloudIcon },
  { title: "Virtual", detail: "Machines", icon: sourceVirtualIcon },
  { title: "File", detail: "System", icon: sourceFileIcon },
  { title: "Application", detail: "& Database", icon: sourceDatabaseIcon },
];

const jobTypes = [
  { label: "Restore", icon: restoreIcon, width: "flex-1 desk:flex-1" },
  { label: "Replicate", icon: replicateIcon, width: "w-[147.222px] desk:w-[147.222px] desk:flex-none" },
  { label: "Copy", icon: copyIcon, width: "flex-1 desk:flex-1" },
  { label: "Deduplication", icon: deduplicationIcon, width: "w-[179.167px] desk:w-[179.167px] desk:flex-none" },
  { label: "More", icon: moreIcon, width: "w-[126.345px] desk:w-[126.345px] desk:flex-none" },
];

function DataSourceDiagram() {
  return <>
  <img src={mobileProblemDiagram} alt="Data sources feed the data protection platform, which runs reports and jobs" className="block h-auto w-full md:hidden" />
  <div className="hidden w-full flex-col items-center md:flex">
    <div className="w-full rounded-[22.222px] border-[1.389px] border-[#bedbff] p-[16.667px] md:p-6 desk:p-[16.667px]">
      <h3 className="mb-4 font-['Manrope',sans-serif] text-[16.667px] font-bold leading-[22.222px] text-[#0072ce]">Data Sources</h3>
      <div className="grid h-[127.778px] grid-cols-4 gap-[16.667px] md:h-auto md:grid-cols-2 md:auto-rows-[127.778px] desk:h-[127.778px] desk:grid-cols-4">
        {sourceCards.map(({ title, detail, icon }) => <div key={title} className="flex min-w-0 flex-col rounded-[16.667px] bg-[#0076ce] px-[22.22px] pt-[22.22px] text-white md:px-6 md:pt-6 desk:px-[22.22px] desk:pt-[22.22px]">
          <img src={icon} alt="" className="mb-[10px] h-[33.333px] w-[33.333px]" />
          <b className="font-['Manrope',sans-serif] text-[13.889px] font-bold leading-[19.444px]">{title}</b>
          <span className="font-['Manrope',sans-serif] text-[12.5px] font-normal leading-[19.444px] opacity-90">{detail}</span>
        </div>)}
      </div>
    </div>

    <div aria-hidden className="h-[55.556px] w-[1.389px] bg-[#bedbff]" />
      <div className="flex h-[105.556px] w-[450.694px] max-w-full items-center justify-center rounded-[16.667px] bg-[#0076ce] px-11 text-center font-['Manrope',sans-serif] text-[20.833px] font-bold leading-[25px] text-white">
      Enterprise Data Protection Platform
    </div>
    <div aria-hidden className="h-[55.556px] w-[1.389px] bg-[#bedbff]" />

    <div className="w-full rounded-[22.222px] border-[1.389px] border-[#bedbff] px-[16.667px] pb-[16.667px] pt-[16.667px] md:p-6 desk:px-[16.667px] desk:pb-[16.667px] desk:pt-[16.667px]">
      <h3 className="font-['Manrope',sans-serif] text-[16.667px] font-bold leading-[22.222px] text-[#0072ce]">Jobs</h3>
      <div className="mt-[16.667px] flex w-full items-center gap-[11.111px] md:grid md:grid-cols-3 md:gap-3 desk:flex desk:gap-[11.111px]">
        {jobTypes.map(({ label, icon, width }) => <div key={label} className={`flex h-[75px] min-w-0 md:w-auto md:flex-none ${width} items-center gap-[5.556px] rounded-[16.667px] border-[1.389px] border-[#0072ce] px-[23.611px] text-[#0072ce] md:justify-center md:px-6 desk:px-[23.611px]`}>
          <img src={icon} alt="" className="h-[27.778px] w-[27.778px] shrink-0" />
          <span className="font-['Manrope',sans-serif] text-[16.667px] font-normal leading-[22.222px]">{label}</span>
        </div>)}
      </div>
      <div className="mt-[22.222px] flex justify-center">
        <div className="flex h-[72.222px] w-[173.166px] items-center gap-[11.111px] rounded-[16.667px] bg-[#d4f34a] px-[22.222px] text-[#0076ce]">
          <img src={jobReportsIcon} alt="" className="h-[27.778px] w-[27.778px] shrink-0" />
          <span className="font-['Manrope',sans-serif] text-[16.667px] font-bold leading-[22.222px]">Job Reports</span>
        </div>
      </div>
    </div>
  </div>
  </>;
}

function ContentSection({ children, tint = false, mobileWhite = false, spacing = "standard" }: { children: React.ReactNode; tint?: boolean; mobileWhite?: boolean; spacing?: "standard" | "exploration" }) {
  const verticalPadding = spacing === "exploration" ? "py-32 md:py-20 desk:py-32" : "py-20 md:py-20 desk:py-32";
  const background = tint ? (mobileWhite ? "bg-white md:bg-gradient-to-b md:from-[#f8fafc] md:to-white" : "bg-gradient-to-b from-[#f8fafc] to-white") : "bg-white";
  return <section className={`flex w-full justify-center px-4 md:px-11 ${background}`}><div className={`flex w-full max-w-[328px] flex-col items-start gap-6 md:max-w-[680px] desk:max-w-[800px] ${verticalPadding}`}>{children}</div></section>;
}

function Intro() {
  return <ContentSection>
    <Copy className="font-normal">A large-scale data protection platform runs thousands of long-running jobs a day, backups, replications, restores. Different teams needed different reports from that data, on different schedules, but getting them there meant doing it by hand, every single time.<br /><br />My job was to design a system where setting a report up once meant it kept running, correctly, without anyone having to remember to send it again.</Copy>
    <div className="relative h-[295px] w-full overflow-hidden rounded-[24px] shadow-[0_25px_50px_-12px_#1018281a] md:h-[421px] desk:h-[495px]"><img src={mobileHero} alt="A laptop displaying the reporting interface" className="absolute left-[-33px] top-0 h-[298px] w-[522px] max-w-none object-cover md:hidden" /><img src={reportingHero} alt="A laptop displaying the reporting interface" className="hidden h-full w-full object-cover md:block" /></div>
  </ContentSection>;
}

function Problem() {
  return <ContentSection tint>
    <div className="flex flex-col gap-6"><SectionTag icon={problemIcon}>The Problem</SectionTag><SectionTitle>Reports Nobody Should Have to Send Manually</SectionTitle></div>
    <Copy>The platform runs thousands of backup, replication, restore, and copy jobs a day. Every job produces execution data, and different people needed to see different slices of it, on different days, at different frequencies.</Copy>
    <DataSourceDiagram />
    <Copy>As systems scale, making sense of this data becomes increasingly challenging.</Copy>
    <Copy>A single engineer might need one report going out daily to their internal team, another going weekly to a compliance stakeholder, and a third on a custom monthly cycle to leadership, each with different content, format, and recipients. Doing this by hand meant manually generating and sending the same reports over and over, with no way to set it once and trust it would keep happening correctly.</Copy>
    <Copy>The problem wasn’t just building a report. It was making sure the right report reached the right people, on its own, every time.</Copy>
  </ContentSection>;
}

const profileCards = [
  { type: "Primary User", name: "Data Protection Engineer", profile: "Configures and manages every report and schedule. Needed to set up recurring reports once, across different formats, frequencies, and recipients, without repeating the same manual work for every cycle.", characteristics: ["Works daily with complex systems and long-running jobs.", "Balances operational tasks with reporting responsibilities.", "Often manages multiple stakeholders with different reporting needs."], needs: ["Quickly create and customize reports.", "Schedule recurring reports with confidence.", "Reuse, duplicate, and modify existing reports without starting from scratch.", "Maintain accuracy while minimizing manual effort."] },
  { type: "Secondary User", name: "Product Owner / Stakeholder", profile: "Depends entirely on reports arriving reliably to track compliance, health, and performance. Needed consistent, trustworthy delivery, without needing to know, or care, how it got there.", characteristics: ["Does not configure reports themselves.", "Depends on engineers for accurate and timely data.", "Uses reports for decision-making and accountability."], needs: ["Reliable and timely delivery of reports.", "Clear, relevant, and trustworthy information.", "Consistency across reporting cycles."] },
];

function Users() {
  return <ContentSection tint>
    <div className="flex flex-col gap-6"><SectionTag icon={usersIcon}>The Users</SectionTag><SectionTitle>Two People, One Recurring Headache</SectionTitle></div>
    <Copy>The engineer sets reports up. The stakeholder just needs them to arrive, correctly, and on time.</Copy>
    <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">{profileCards.map(card => <article key={card.type} className="flex flex-col gap-4 rounded-2xl border-2 border-[#bedbff] p-4 md:gap-5 md:p-6 desk:p-8 font-['Manrope',sans-serif] text-[#364153]"><b className="text-sm text-[#0076ce]">{card.type}</b><h3 className="text-xl font-bold">{card.name}</h3><div><b className="text-sm">Profile</b><Copy className="mt-2">{card.profile}</Copy></div><div><b className="text-sm">Key Characteristics</b><ul className="mt-2 list-disc pl-5 text-[14px] leading-[1.6]">{card.characteristics.map(x=><li key={x}>{x}</li>)}</ul></div><div><b className="text-sm">Core Needs</b><ul className="mt-2 list-disc pl-5 text-[14px] leading-[1.6]">{card.needs.map(x=><li key={x}>{x}</li>)}</ul></div></article>)}</div>
    <h3 className="mt-4 font-['Roboto_Slab',serif] text-[18px] font-bold leading-[22.5px] text-[#364153] md:mt-0 desk:font-['Manrope',sans-serif] desk:text-base desk:leading-normal">User Pain Points</h3>
    <div className="flex w-full flex-col gap-4">{[ ["Manual, repetitive delivery", "Every recurring report had to be regenerated and sent by hand, again and again, for every audience and cycle."], ["Rigid customization", "Modifying an existing report’s content or format meant starting over rather than adjusting what already existed."], ["Error-prone scheduling at scale", "Juggling different reports, frequencies, and recipients manually made mistakes and missed deliveries common."] ].map(([title, body])=><div key={title} className="w-full rounded-2xl bg-[#bedbff4d] p-4 md:rounded-xl md:bg-[#eaf4ff] md:p-6"><b className="font-['Manrope',sans-serif] text-[16px] font-bold leading-6 text-[#364153] md:text-sm">{title}</b><Copy className="mt-2">{body}</Copy></div>)}</div>
  </ContentSection>;
}

function Approach() {
  const points = [["Automate the repetition, not the judgment", "Scheduling had to remove manual, recurring effort, while still giving engineers full control over what each report contained and who received it."], ["Predictability builds trust", "With reports running unattended, people needed to always know what would happen, when, clear status, clear timing, no surprises."], ["Reuse over rebuilding", "Creating a new report or schedule should never mean starting from zero; templates, duplication, and edits kept it fast."]];
  return <ContentSection>
    <div className="flex flex-col gap-6"><SectionTag icon={approachIcon}>The Approach</SectionTag><SectionTitle>Designing for Set-It-and-Trust-It</SectionTitle></div>
    <Copy>I owned this module end-to-end, from early stakeholder conversations through final validation, working closely with product and engineering. Talking to engineers and stakeholders surfaced a clear pattern: people needed reports tailored to different audiences, but they needed the repetition, the sending, the scheduling, the re-sending, handled automatically, not by hand.</Copy>
    <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3">{points.map(([title,body])=><div key={title} className="min-h-0 rounded-2xl bg-[#bedbff4d] p-4 md:min-h-[220px] md:bg-[#eaf4ff] md:p-6"><h3 className="mb-2 font-['Manrope',sans-serif] font-bold text-[#364153] md:mb-3">{title}</h3><Copy>{body}</Copy></div>)}</div>
    <div className="flex w-full flex-col gap-4 md:gap-6"><h3 className="font-['Roboto_Slab',serif] text-lg font-bold text-[#101828]">The result</h3><Copy>A system where setting up a report once meant it kept working correctly, daily, weekly, or on whatever schedule each audience needed, without anyone having to remember to do it again.</Copy></div>
  </ContentSection>;
}

function FlowCallout({ number, title, body, className }: { number: string; title: string; body: string; className: string }) {
  return <div className={`absolute flex flex-col gap-[6px] rounded-[8px] border-[1.611px] border-[#ffb900] bg-[#fef3c6] p-[12.89px] shadow-[0_3.223px_2.417px_#0000001a,0_1.611px_1.611px_#0000001a] md:gap-3 md:p-4 desk:gap-[6px] desk:p-[12.89px] ${className}`}>
    <div className="flex items-center gap-2">
      <span className="flex h-[25.78px] w-[25.78px] shrink-0 items-center justify-center rounded-full bg-[#fe9a00] font-['Manrope',sans-serif] text-[11.279px] font-bold leading-[16.113px] text-white">{number}</span>
      <b className="font-['Manrope',sans-serif] text-[11.279px] font-bold leading-[16.113px] text-[#101828] md:text-[14px] md:leading-5 desk:text-[11.279px] desk:leading-[16.113px]">{title}</b>
    </div>
    <p className="font-['Manrope',sans-serif] text-[9.668px] font-normal leading-[15.71px] text-[#364153] md:text-[13px] md:leading-[1.5] desk:text-[9.668px] desk:leading-[15.71px]">{body}</p>
  </div>;
}

function TaskFlowDiagram() {
  const connector = <div aria-hidden className="h-[77.341px] w-[2px] shrink-0 bg-[#d4f34a]" />;
  const flowBox = "flex shrink-0 items-center justify-center rounded-[8px] border-[3.223px] border-[#0076ce] bg-white px-4 text-center font-['Manrope',sans-serif] text-[14.502px] font-bold leading-[22.558px] text-[#101828] shadow-[0_3.223px_2.417px_#0000001a,0_1.611px_1.611px_#0000001a]";

  return <>
  <div className="flex h-[1378px] w-full flex-col items-center justify-end overflow-hidden md:hidden"><img src={mobileTaskFlow} alt="Task flow diagram showing report selection, configuration, scheduling, review, and explanatory notes" className="h-[1471px] w-full shrink-0" /></div>
  <img src={tabletTaskFlow} alt="Task flow diagram showing report selection, configuration, scheduling, review, and explanatory notes" className="hidden h-auto w-full md:block desk:hidden" />
  <div className="relative hidden h-[1044.109px] w-full max-w-[800px] desk:block desk:h-[1044.109px]">
    <div aria-hidden className="absolute left-[480.16px] top-[155.49px] w-[93.454px] border-t border-dashed border-[#d4f34a] md:hidden desk:block" />
    <div aria-hidden className="absolute left-[482.58px] top-[712.01px] w-[91.84px] border-t border-dashed border-[#d4f34a] md:hidden desk:block" />
    <div aria-hidden className="absolute left-[225.58px] top-[884.01px] w-[93.454px] border-t border-dashed border-[#d4f34a] md:hidden desk:block" />

    <div className="absolute left-1/2 top-0 flex w-[230.488px] -translate-x-1/2 flex-col items-center md:relative md:left-auto md:top-auto md:mx-auto md:translate-x-0 desk:absolute desk:left-1/2 desk:top-0 desk:-translate-x-1/2">
      <div className="flex h-[54.783px] w-[159.718px] shrink-0 items-center justify-center rounded-[8px] border-[3.223px] border-[#1447e6] bg-[#0076ce] font-['Manrope',sans-serif] text-[14.502px] font-bold leading-[22.558px] text-white shadow-[0_8.056px_6.042px_#0000001a,0_3.223px_2.417px_#0000001a]">Report Browser</div>
      {connector}
      <div className={`${flowBox} h-[54.783px] w-[180.979px]`}>Select Report Type</div>
      {connector}
      <div className="flex h-[151.46px] w-[171.828px] shrink-0 flex-col items-start gap-[9.668px] rounded-[8px] border-[3.223px] border-[#0076ce] bg-white px-[29.003px] pb-[3.223px] pt-[22.558px] text-[#101828] shadow-[0_3.223px_2.417px_#0000001a,0_1.611px_1.611px_#0000001a]">
        <div className="relative h-[22.558px] w-full shrink-0"><p className="absolute left-1/2 top-[-0.81px] -translate-x-1/2 whitespace-nowrap font-['Manrope',sans-serif] text-[14.502px] font-bold leading-[22.558px] text-[#101828]">Configure Report</p></div>
        <ul className="flex h-[74.119px] flex-col gap-[3.223px] font-['Manrope',sans-serif] text-[11.279px] font-normal leading-[16.113px] text-[#364153]">
          {[["Asset Selection", flowAssetIcon], ["Job Status", flowStatusIcon], ["Duration", flowDurationIcon], ["Filters", flowFiltersIcon]].map(([item, icon]) => <li key={item} className="flex h-[16.113px] shrink-0 items-center gap-[6.445px]"><img src={icon} alt="" className="h-[12.89px] w-[12.89px] shrink-0" /><span className="whitespace-nowrap">{item}</span></li>)}
        </ul>
      </div>
      {connector}
      <div className="flex h-[77.341px] w-[230.488px] shrink-0 flex-col items-center gap-[6.445px] rounded-[8px] border-[3.223px] border-[#8ec5ff] bg-[#eff6ff] px-[29.003px] pb-[3.223px] pt-[16.113px] text-center shadow-[0_3.223px_2.417px_#0000001a,0_1.611px_1.611px_#0000001a]"><b className="whitespace-nowrap font-['Manrope',sans-serif] text-[14.502px] font-bold leading-[22.558px] text-[#101828]">Optional Customization</b><span className="whitespace-nowrap font-['Manrope',sans-serif] text-[11.279px] font-normal leading-[16.113px] text-[#364153]">Naming, Advanced Filters, Settings</span></div>
      {connector}
      <div className="flex h-[132.125px] w-[213.671px] shrink-0 flex-col items-start gap-[9.668px] rounded-[8px] border-[3.223px] border-[#0076ce] bg-white px-[29.003px] pb-[3.223px] pt-[22.558px] text-[#101828] shadow-[0_3.223px_2.417px_#0000001a,0_1.611px_1.611px_#0000001a]">
        <div className="relative h-[22.558px] w-full shrink-0"><p className="absolute left-1/2 top-[-0.81px] -translate-x-1/2 whitespace-nowrap font-['Manrope',sans-serif] text-[14.502px] font-bold leading-[22.558px] text-[#101828]">Schedule Setup</p></div>
        <ul className="flex h-[54.783px] flex-col gap-[3.223px] font-['Manrope',sans-serif] text-[11.279px] font-normal leading-[16.113px] text-[#364153]">
          {[["Calendar-based Scheduling", flowCalendarIcon], ["Frequency Selection", flowFrequencyIcon], ["Recipient Management", flowRecipientIcon]].map(([item, icon]) => <li key={item} className="flex h-[16.113px] shrink-0 items-center gap-[6.445px]"><img src={icon} alt="" className="h-[12.89px] w-[12.89px] shrink-0" /><span className="whitespace-nowrap">{item}</span></li>)}
        </ul>
      </div>
      {connector}
      <div className={`${flowBox} h-[54.783px] w-[171.098px]`}>Review Summary</div>
      {connector}
      <div className="flex h-[54.783px] w-[220.116px] shrink-0 items-center justify-center gap-3 rounded-[8px] border-[3.223px] border-[#008236] bg-[#00a63e] font-['Manrope',sans-serif] text-[14.502px] font-bold leading-[22.558px] text-white shadow-[0_8.056px_6.042px_#0000001a,0_3.223px_2.417px_#0000001a]"><span aria-hidden className="flex h-5 w-5 items-center justify-center rounded-full border border-white">✓</span>Schedule Confirmed</div>
    </div>

    <FlowCallout number="1" title="Guided, not overwhelming" body="Report type came first, so filters and settings only appeared once they were relevant." className="left-[574.42px] top-[89.43px] h-[110.783px] w-[225.579px] md:static md:mt-4 md:h-auto md:w-full desk:absolute desk:left-[574.42px] desk:top-[89.43px] desk:mt-0 desk:h-[110.783px] desk:w-[225.579px]" />
    <FlowCallout number="2" title="Scheduling built with confidence in mind" body="Calendar-based frequency and recipient selection made recurring delivery feel familiar, not risky." className="left-[574.42px] top-[653.81px] h-[118.003px] w-[225.579px] md:static md:mt-4 md:h-auto md:w-full desk:absolute desk:left-[574.42px] desk:top-[653.81px] desk:mt-0 desk:h-[118.003px] desk:w-[225.579px]" />
    <FlowCallout number="3" title="Nothing shipped without a check" body="A final summary let users confirm exactly what would run, and when, before committing." className="left-0 top-[825.81px] h-[118.003px] w-[225.579px] md:static md:mt-4 md:h-auto md:w-full desk:absolute desk:left-0 desk:top-[825.81px] desk:mt-0 desk:h-[118.003px] desk:w-[225.579px]" />
  </div>
  </>;
}

function Solution() {
  return <ContentSection tint mobileWhite>
    <div className="flex flex-col gap-6"><SectionTag icon={solutionIcon}>The Solution</SectionTag><SectionTitle>From One-Off Reports to Reports That Run Themselves</SectionTitle></div>
    <Copy>The module let engineers generate reports, schedule them to run automatically, and have them delivered to the right people, without touching the existing platform’s structure. Reports Browser, Saved Reports, and a Reporting Engine slotted into the platform’s existing navigation, so users could create new reports or manage existing ones without relearning the system.</Copy>
    <div className="relative h-[184.511px] w-full overflow-hidden rounded-[16.667px] border border-[#0076ce80] bg-white shadow-[0px_17.361px_34.722px_-8.333px_#1018281a] md:hidden"><img src={solutionScreen} alt="Report browser with the report details and schedule panel" className="absolute left-[-1px] top-[-1px] h-[248.534px] w-[441.812px] max-w-none object-cover" /></div>
    <img src={solutionScreen} alt="Report browser with the report details and schedule panel" className="hidden w-full rounded-2xl border border-[#0076ce80] shadow-xl md:block" />
    <h3 className="mt-4 font-['Roboto_Slab',serif] text-lg font-bold text-[#101828] md:mt-0">Information Architecture</h3>
    <img src={mobileInformationArchitecture} alt="Information architecture for the reporting and scheduling module" className="block h-auto w-full md:hidden" />
    <img src={informationArchitecture} alt="Information architecture for the reporting and scheduling module" className="hidden w-full bg-transparent md:block" />
    <Copy>New reports and existing schedules live side by side, quick to create, just as quick to find again.</Copy>
    <div className="mt-4 flex w-full flex-col gap-4 md:mt-0">
      <h3 className="font-['Roboto_Slab',serif] text-[18px] font-bold leading-[22.5px] text-[#101828]">Task flow</h3>
      <Copy>Creating and scheduling a report followed one predictable path, whether it was a daily internal summary or a custom monthly report for leadership.</Copy>
    </div>
    <TaskFlowDiagram />
    <div className="mt-4 flex w-full flex-col gap-4 md:mt-0">
      <h3 className="font-['Roboto_Slab',serif] text-[18px] font-bold leading-[22.5px] text-[#101828]">Supporting Flows</h3>
      <Copy>Beyond creation, users could view and manage saved reports, share one-off exports, edit or delete existing schedules, and clean up outdated reports, all from the same place.</Copy>
    </div>
  </ContentSection>;
}

function Exploration() {
  const cardBase = "flex w-full flex-col items-start gap-4 rounded-2xl p-4 md:flex-row md:gap-6 md:p-6 desk:flex-row desk:p-8";
  const textBase = "w-full shrink-0 md:w-[152px] md:flex-none desk:w-[152px]";
  const imageBase = "h-full w-[204%] max-w-none shrink-0 bg-white object-fill md:aspect-auto md:h-[420px] md:w-0 md:flex-1 md:object-cover desk:h-[420px] desk:w-[560px] desk:flex-none";
  const imageFrame = "h-[336px] w-full overflow-hidden rounded-[14px] bg-white md:contents";
  return <ContentSection tint spacing="exploration">
    <div className="flex flex-col gap-6"><SectionTag icon={explorationIcon}>Early Explorations</SectionTag><SectionTitle>Testing the Flow Before Testing the Visuals</SectionTitle></div>
    <Copy>With a mature design system already in place, exploration focused on the shape of the flow itself, sequencing, hierarchy, and where complexity should show up, rather than low-fidelity screens.</Copy>
    <div className="flex w-full flex-col gap-16">
    <article className={`${cardBase} bg-[#bedbff4d]`}>
      <div className={textBase}>
        <h3 className="font-['Manrope',sans-serif] text-[16px] font-bold leading-6 text-[#364153]">One clear starting point</h3>
        <Copy className="mt-2">Report Browser as the single entry point, so users always knew where to begin, whether creating new or revisiting existing reports.</Copy>
      </div>
      <div className={`${imageFrame} desk:order-2`}><img src={earlyStartingPoint} alt="Early Report Browser exploration with a New Report entry point" className={imageBase} /></div>
    </article>
    <article className={`${cardBase} border-2 border-[#bedbff] bg-white`}>
      <div className={`${imageFrame} desk:order-1`}><img src={earlyChoiceNarrowing} alt="Early Report Browser exploration with report types presented in sequence" className={imageBase} /></div>
      <div className={`${textBase} desk:order-2`}>
        <h3 className="font-['Manrope',sans-serif] text-[16px] font-bold leading-6 text-[#364153]">Choices narrowed in order</h3>
        <Copy className="mt-2">Report type came before filters or settings, so users weren’t asked to decide everything at once.</Copy>
      </div>
    </article>
    <article className={`${cardBase} bg-[#bedbff4d]`}>
      <div className={textBase}>
        <h3 className="font-['Manrope',sans-serif] text-[16px] font-bold leading-6 text-[#364153]">Preview before commitment</h3>
        <Copy className="mt-2">A visible preview of report content, before scheduling or exporting, let users validate their setup before acting on it.</Copy>
      </div>
      <div className={`${imageFrame} desk:order-2`}><img src={earlyPreview} alt="Early report preview exploration with report content and chart placeholders" className={imageBase} /></div>
    </article>
    </div>
    <Copy>These explorations shaped the flow early, saving rework once high-fidelity design began.</Copy>
  </ContentSection>;
}

function FinalDesign() {
  const screens = [
    { title: "Report Type Selection", body: "Predefined report types up front, so users start from a clear choice, not a blank page.", image: finalReportType, height: "h-[379px]", position: "left-[-1px] w-[656px]" },
    { title: "Filter Selection", body: "Control exactly what data goes into the report before it is ever generated.", image: finalFilterSelection, height: "h-[413.35px]", position: "left-[-407.65px] w-[734.65px]" },
    { title: "Generated Report", body: "A scannable view of complex job data, mixing charts and tables without demanding configuration.", image: finalGeneratedReport, height: "h-[369.022px]", position: "left-[-1px] w-[656px]" },
    { title: "Schedule Details", body: "Set frequency, day, and recipients once, the report handles the rest.", image: finalSchedule, height: "h-[410.079px]", position: "left-[-78px] w-[656px]" },
    { title: "Saved Reports", body: "One place to find, reuse, or manage every report already created.", image: finalSavedReports, height: "h-[368.849px]", position: "left-[-1px] w-[656px]" },
    { title: "Schedule Pane", body: "Full visibility and control over every active schedule tied to a single report.", image: finalSchedulePane, height: "h-[380.603px]", position: "left-[-349.6px] w-[676.597px]" },
  ];
  return <ContentSection>
    <div className="flex flex-col gap-6"><SectionTag icon={finalIcon}>Final Design</SectionTag><SectionTitle>The Finished Flow</SectionTitle></div>
    <Copy>A look at the key screens in the reporting and scheduling experience, from picking a report type to confirming a recurring schedule.</Copy>
    <div className="flex w-full flex-col gap-10">
      {screens.map(({ title, body, image, height, position }, i) => <Fragment key={title}>
        <article className="flex w-full flex-col gap-6">
          <div className={`relative w-full overflow-auto rounded-[16.667px] border border-[#0076ce80] bg-white shadow-[0px_17.361px_34.722px_-8.333px_#1018281a] ${height} md:h-auto md:overflow-hidden`}>
            <img src={image} alt={title + " screen"} className={`relative top-[-1px] block h-full max-w-none object-cover ${position} md:static md:h-auto md:w-full md:max-w-full`} />
          </div>
          <div className="flex w-full flex-col gap-2">
            <h3 className="font-['Manrope',sans-serif] text-[16px] font-bold leading-6 text-[#364153]">{title}</h3>
            <Copy>{body}</Copy>
          </div>
        </article>
        {i < screens.length - 1 && <div aria-hidden className="h-px w-full bg-[#bedbff]" />}
      </Fragment>)}
    </div>
    <div className="flex min-h-[362.5px] w-full items-center justify-center">
      <div className="w-full rounded-[16px] border-2 border-[#bedbff] py-8 md:p-6 desk:py-8">
        <div className="flex w-full flex-col gap-4 px-6 md:px-0 desk:px-6">
          <h3 className="font-['Roboto_Slab',serif] text-[18px] font-bold leading-[22.5px] text-[#101828]">Interactive Prototype</h3>
          <a href={prototypeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#0076ce] px-6 py-[15px] font-['Manrope',sans-serif] text-[18px] font-bold leading-7 text-white shadow-[0px_10px_7.5px_#0000001a,0px_4px_3px_#0000001a] transition-colors hover:bg-[#005a9c] md:px-8">
            <img src={prototypeIcon} alt="" width="20" height="20" className="shrink-0" />
            <span className="min-w-0 flex-1 break-words text-center md:flex-none md:shrink-0 md:whitespace-nowrap">Click to Explore Full Prototype</span>
          </a>
          <Copy className="md:hidden"><span className="font-bold">Note:</span> Best viewed on a tablet or desktop for the full prototype experience.</Copy>
          <Copy>The full prototype covers report creation, customization, scheduling, and automated delivery. During interviews, I typically walk through key scenarios rather than every possible path.</Copy>
        </div>
      </div>
    </div>
  </ContentSection>;
}

function Validation() {
  return <ContentSection tint>
    <div className="flex flex-col gap-6"><SectionTag icon={validationIcon}>Did It Work?</SectionTag><SectionTitle>Tested with Users</SectionTitle></div>
    <Copy>12 users tested the two moments that mattered most: setting up a new scheduled report from scratch, and modifying an existing one.</Copy>
    <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 md:gap-x-4 md:gap-y-8">
      {[
        ["Task 1", 'Create and schedule a "Backup Job Summary" report', "97.1%", "11/12 users succeeded in creating and scheduling a new report."],
        ["Task 2", "Modify the schedule of an existing report", "83.3%", "10/12 users succeeded in modifying an existing report schedule."],
      ].map(([task, title, rate, body]) => <article key={task} className="rounded-2xl bg-[#bedbff4d] p-4 md:p-6 desk:p-8">
        <b className="font-['Manrope',sans-serif] text-sm text-[#0076ce]">{task}</b>
        <h3 className="mt-2 font-['Manrope',sans-serif] text-xl font-bold text-[#364153]">{title}</h3>
        <div className="mt-4 text-center font-['Manrope',sans-serif] text-[40px] font-extrabold text-[#0076ce] md:mt-8">{rate}</div>
        <b className="mt-2 block text-center font-['Manrope',sans-serif] md:mt-0">Success Rate</b>
        <Copy className="mt-2">{body}</Copy>
      </article>)}
    </div>
    <div className="w-full rounded-2xl border-2 border-[#bedbff] bg-white p-4 md:p-6 desk:p-8">
      <h3 className="font-['Manrope',sans-serif] font-bold leading-6">Test Conclusion</h3>
      <Copy className="mt-2">A few users hesitated on format selection, and some struggled navigating back to scheduling from saved reports. Both were addressed with clearer visual hierarchy on format controls and more direct navigation between saved reports and their schedules.</Copy>
    </div>
    <div className="flex w-full flex-col gap-6">
      <h3 className="font-['Roboto_Slab',serif] text-[18px] font-bold leading-[22.5px] text-[#101828]">Impact</h3>
      <div className="flex w-full flex-col gap-6">
        <div className="w-full rounded-2xl bg-[#e9f3fe] p-4 md:p-6 desk:p-8">
          <b className="font-['Manrope',sans-serif]">The result</b>
          <Copy className="mt-3">Engineers could generate, schedule, and share reports with minimal setup, manual reporting effort dropped significantly, and the system was built to extend cleanly as reporting needs grew.</Copy>
        </div>
        <div className="w-full rounded-2xl bg-[#d4f34a] p-4 md:p-6 desk:p-8">
          <b className="font-['Manrope',sans-serif]">Final Takeaway</b>
          <Copy className="mt-3">Designing for a system where reports run unattended taught me how much clarity and predictability matter when people aren't watching every step. The goal was never more features; it was a system people could set up once and trust.</Copy>
        </div>
      </div>
    </div>
  </ContentSection>;
}

export default function CaseStudyReporting() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return <div className="flex min-h-screen flex-col bg-white">
    <Navbar />
    <section className="flex min-h-0 w-full items-center justify-center bg-gradient-to-b from-[#0076ce] to-[#005a9c] px-[10px] pb-20 pt-36 md:px-11 md:pb-16 md:pt-[120px] desk:min-h-[629px] desk:px-[10px] desk:pb-20 desk:pt-36">
      <div className="flex w-full max-w-[328px] flex-col items-start gap-7 md:max-w-[680px] desk:max-w-[800px]">
        <div className="w-full">
          <div className="flex h-5 items-center gap-2 opacity-90"><img src={caseStudyIcon} alt="" className="h-4 w-4 shrink-0" /><span className="font-['Manrope',sans-serif] text-sm font-semibold uppercase leading-5 tracking-[0.7px] text-white">UX/UI Case Study</span></div>
          <h1 className="mt-4 font-['Roboto_Slab',serif] text-[40px] font-bold leading-[1.4] text-white md:text-[52px] md:leading-[1.1] desk:text-[72px] desk:leading-[90px]">Automated Reporting &amp; Scheduling</h1>
        </div>
        <p className="font-['Manrope',sans-serif] text-[16px] font-normal leading-[1.4] text-white opacity-95 md:text-[18px] md:leading-[1.6] desk:text-[20px] desk:leading-[39px]">Turning manual, repetitive reporting into something people could set up once, and trust.</p>
        <div className="w-full border-t border-white pt-4 text-center font-['Roboto_Slab',serif] text-[18px] font-bold leading-[39px] text-white opacity-95 md:text-xl md:leading-[1.4] desk:text-2xl desk:leading-[39px]">Senior UX Specialist&nbsp; · &nbsp;3 Months&nbsp; · &nbsp;End-to-End Ownership</div>
      </div>
    </section>
    <Intro /><Problem /><Users /><Approach /><Solution /><Exploration /><FinalDesign /><Validation />
    <div className="w-full md:mx-auto md:max-w-[768px] desk:mx-0 desk:max-w-none"><ContactBar /><Footer /></div>
  </div>;
}
