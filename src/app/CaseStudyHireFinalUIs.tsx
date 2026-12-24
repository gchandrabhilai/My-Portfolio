import homeOpenPositions from "@/imports/HiRe/FinalUIs/home-open-positions.png";
import candidateList from "@/imports/HiRe/FinalUIs/candidate-list.png";
import filterSkill from "@/imports/HiRe/FinalUIs/filter-skill.png";
import filterExperience from "@/imports/HiRe/FinalUIs/filter-experience.png";
import filterNoticePeriod from "@/imports/HiRe/FinalUIs/filter-notice-period.png";
import candidateIntake from "@/imports/HiRe/FinalUIs/candidate-intake.png";
import resumeParsing from "@/imports/HiRe/FinalUIs/resume-parsing.png";
import parsingStep1 from "@/imports/HiRe/FinalUIs/parsing-step-1.png";
import parsingStep2 from "@/imports/HiRe/FinalUIs/parsing-step-2.png";
import parsingStep3 from "@/imports/HiRe/FinalUIs/parsing-step-3.png";
import parsingStep4 from "@/imports/HiRe/FinalUIs/parsing-step-4.png";
import parsingStep5 from "@/imports/HiRe/FinalUIs/parsing-step-5.png";
import parsingStep6 from "@/imports/HiRe/FinalUIs/parsing-step-6.png";
import candidateDetail from "@/imports/HiRe/FinalUIs/candidate-detail.png";
import connectActionsPrimary from "@/imports/HiRe/FinalUIs/connect-actions-primary.png";
import connectActionsSecondary from "@/imports/HiRe/FinalUIs/connect-actions-secondary.png";
import designIcon from "@/imports/HiRe/FinalUIs/the-design-icon.svg";
import cyanCheck from "@/imports/HiRe/FinalUIs/check-cyan.svg";
import amberCheck from "@/imports/HiRe/FinalUIs/check-amber.svg";
import navyCheck from "@/imports/HiRe/FinalUIs/check-navy.svg";

type Tone = "navy" | "cyan" | "amber";

const toneStyles: Record<Tone, { tag: string; number: string; callout: string; calloutTitle: string; check: string }> = {
  navy: {
    tag: "bg-[#071e551a] text-[#071e55]",
    number: "bg-[#071e55]",
    callout: "border-[#071e55] bg-[#071e550d]",
    calloutTitle: "text-[#071e55]",
    check: navyCheck,
  },
  cyan: {
    tag: "bg-[#cefafe] text-[#005f78]",
    number: "bg-[#0092b8]",
    callout: "border-[#00b8db] bg-[#00b8db0d]",
    calloutTitle: "text-[#005f78]",
    check: cyanCheck,
  },
  amber: {
    tag: "bg-[#fef3c6] text-[#973c00]",
    number: "bg-[#e17100]",
    callout: "border-[#ffb900] bg-[#ffb9000d]",
    calloutTitle: "text-[#973c00]",
    check: amberCheck,
  },
};

function NumberTag({ number, label, tone }: { number: number; label: string; tone: Tone }) {
  const style = toneStyles[tone];
  return (
    <div className={`inline-flex max-w-full items-center gap-2 rounded-full px-4 py-2 ${style.tag}`}>
      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-['Arial',sans-serif] text-[14px] font-bold leading-5 text-white ${style.number}`}>
        {number}
      </span>
      <span className="font-['Arial',sans-serif] text-[14px] font-bold leading-5">{label}</span>
    </div>
  );
}

function WhyCallout({ title, items, tone }: { title: string; items: string[]; tone: Tone }) {
  const style = toneStyles[tone];
  return (
    <div className={`mt-5 border-l-4 py-3 pl-6 pr-3 ${style.callout}`}>
      <h4 className={`font-['Arial',sans-serif] text-[14px] font-bold leading-5 ${style.calloutTitle}`}>{title}</h4>
      <ul className="mt-2 flex flex-col gap-1">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 font-['Arial',sans-serif] text-[14px] font-normal leading-5 text-[#314158]">
            <img src={style.check} alt="" aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

type FeatureProps = {
  number: number;
  label: string;
  tone: Tone;
  title: string;
  paragraphs: string[];
  image?: string;
  imageAlt?: string;
  imageOnLeft?: boolean;
  calloutTitle?: string;
  calloutItems?: string[];
};

function ScreenImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`h-auto w-full object-contain shadow-[0_17px_68px_0_#00000040] ${className}`}
    />
  );
}

function FeatureCopy({ number, label, tone, title, paragraphs, calloutTitle, calloutItems }: Omit<FeatureProps, "image" | "imageAlt" | "imageOnLeft">) {
  return (
    <div className="min-w-0">
      <NumberTag number={number} label={label} tone={tone} />
      <h3 className="mt-4 font-['Arial',sans-serif] text-[22px] font-bold leading-[30px] text-[#071e55] md:text-[24px] md:leading-8">{title}</h3>
      <div className="mt-3 flex flex-col gap-3 font-['Arial',sans-serif] text-[16px] font-normal leading-[26px] text-[#314158]">
        {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      {calloutTitle && calloutItems && <WhyCallout title={calloutTitle} items={calloutItems} tone={tone} />}
    </div>
  );
}

function FeatureRow(props: FeatureProps) {
  const {
    image,
    imageAlt = "HiRe mobile app screen",
    imageOnLeft = false,
    ...copyProps
  } = props;
  const copy = <FeatureCopy {...copyProps} />;
  const visual = image ? <ScreenImage src={image} alt={imageAlt} className="mx-auto w-[208px] rounded-[12px] md:w-[172px] desk:w-[194px]" /> : null;
  const layout = imageOnLeft
    ? "md:grid-cols-[172px_minmax(0,1fr)] desk:grid-cols-[194px_minmax(0,1fr)]"
    : "md:grid-cols-[minmax(0,1fr)_172px] desk:grid-cols-[minmax(0,1fr)_194px]";

  return (
    <article className={`grid items-center gap-8 md:gap-7 desk:gap-[52px] ${layout}`}>
      {imageOnLeft ? <>
        <div className="order-2 md:order-1">{visual}</div>
        <div className="order-1 md:order-2">{copy}</div>
      </> : <>
        <div className="order-1">{copy}</div>
        <div className="order-2 md:order-2">{visual}</div>
      </>}
    </article>
  );
}

function FilterVisuals() {
  return (
    <div className="order-2 mx-auto grid w-full max-w-[300px] grid-cols-2 items-start gap-x-3 gap-y-2 md:order-1 md:max-w-[246px] desk:max-w-[300px]">
      <ScreenImage src={filterSkill} alt="Candidate filters showing skill set, language, notice period, and referrals" />
      <ScreenImage src={filterExperience} alt="Skill selection list with Photoshop, Figma, Illustrator, UX Design, and UI design" className="mt-8" />
      <ScreenImage src={filterNoticePeriod} alt="Candidate sorting list showing experience, expected CTC, notice period, and stability" className="-mt-3" />
    </div>
  );
}

function ParsingFlowScreens() {
  const screens = [parsingStep1, parsingStep2, parsingStep3, parsingStep4, parsingStep5, parsingStep6];
  return (
    <div className="overflow-x-auto pb-3 md:overflow-visible" aria-label="Six screens in the AI-assisted resume parsing flow">
      <div className="flex w-max items-start pr-4 md:w-full md:pr-0">
        {screens.map((screen, index) => (
          <ScreenImage
            key={screen}
            src={screen}
            alt={`Resume parsing flow screen ${index + 1}`}
            className={`w-[148px] shrink-0 rounded-[12px] md:w-[164px] desk:w-[194px] ${index ? "-ml-[52px] md:-ml-[62px] desk:-ml-[73px]" : ""}`}
          />
        ))}
      </div>
    </div>
  );
}

function CommunicationRow() {
  const copy = (
    <FeatureCopy
      number={7}
      label="Connect Actions (Call, Email, LinkedIn)"
      tone="navy"
      title="Integrated Communication Actions"
      paragraphs={["Direct communication options such as calling, emailing, or messaging via LinkedIn are surfaced contextually, enabling recruiters to act immediately when a decision is made."]}
    />
  );
  const screens = (
    <div className="mx-auto grid w-full max-w-[392px] grid-cols-2 items-center gap-3 md:max-w-[310px] desk:max-w-[392px]">
      <ScreenImage src={connectActionsPrimary} alt="Candidate contact actions including email, phone, WhatsApp, and LinkedIn message" />
      <ScreenImage src={connectActionsSecondary} alt="Candidate menu actions for sharing, updating status, viewing resume, and sending an interview invite" />
    </div>
  );
  return (
    <article className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_310px] md:gap-7 desk:grid-cols-[minmax(0,1fr)_392px] desk:gap-[52px]">
      <div className="order-2 md:order-2">{screens}</div>
      <div className="order-1 md:order-1">{copy}</div>
    </article>
  );
}

export default function CaseStudyHireFinalUIs() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-gradient-to-b from-white to-[#f2fafc] px-4 py-16 md:px-11 md:py-20 desk:px-6">
      <div className="pointer-events-none absolute -left-12 top-[38%] -z-10 h-64 w-64 rounded-full bg-[#7c86ff33] blur-[64px] desk:left-[72%] desk:top-[24%] desk:h-96 desk:w-96" />
      <div className="pointer-events-none absolute -right-20 bottom-[12%] -z-10 h-64 w-64 rounded-full bg-[#fd7cff33] blur-[64px] desk:bottom-[8%] desk:left-[8%] desk:right-auto desk:h-96 desk:w-96" />
      <div className="relative mx-auto flex w-full max-w-[328px] flex-col gap-12 md:max-w-[680px] md:gap-14 desk:max-w-[800px] desk:gap-16">
        <header className="flex flex-col items-start gap-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#e5e7ec] px-4 py-2">
            <img src={designIcon} alt="" aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span className="font-['Arial',sans-serif] text-[14px] font-bold leading-5 text-[#071e55]">The Design</span>
          </div>
          <h2 className="font-['Arial',sans-serif] text-[30px] font-bold leading-9 text-[#071e55] desk:text-[36px] desk:leading-10">Final UIs</h2>
          <p className="font-['Arial',sans-serif] text-[16px] font-normal leading-[26px] text-[#314158] md:text-[18px] md:leading-[29.25px]">
            The final interface brings the key recruitment workflows together, from managing open positions and reviewing candidates to parsing resumes and initiating communication.
          </p>
        </header>

        <div className="flex flex-col gap-12 md:gap-16 desk:gap-[76px]">
          <FeatureRow
            number={1}
            label="Home / Open Positions"
            tone="navy"
            title="Home, Open Positions Overview"
            paragraphs={["The home screen provides a quick overview of all active job positions, highlighting posting date, application volume, and hiring status. This allows recruiters to immediately understand workload and prioritize positions without navigating deeper into the app."]}
            image={homeOpenPositions}
            imageAlt="HiRe home screen listing open positions and hiring status"
            imageOnLeft
          />
          <FeatureRow
            number={2}
            label="Position Detail, Candidate List"
            tone="cyan"
            title="Candidate List with Shortlisting Mechanism"
            paragraphs={[
              "Candidates are presented in a structured list with key attributes surfaced upfront, experience, education, current role, and application date.",
              "A two-list system was introduced to support natural recruiter behavior: quick review in the primary list and effortless shortlisting by marking candidates as favorites, automatically moving them into a focused shortlist.",
            ]}
            image={candidateList}
            imageAlt="HiRe candidate list with candidate details and shortlisting controls"
            calloutTitle="Why this matters"
            calloutItems={["Reduces cognitive load", 'Avoids separate "shortlist" workflows', "Matches real recruiter mental models"]}
          />
          <article className="grid items-center gap-8 md:grid-cols-[246px_minmax(0,1fr)] md:gap-7 desk:grid-cols-[300px_minmax(0,1fr)] desk:gap-[52px]">
            <FilterVisuals />
            <div className="order-1 md:order-2">
              <FeatureCopy
                number={3}
                label="Filters & Sorting"
                tone="amber"
                title="Filtering and Sorting for Faster Decision-Making"
                paragraphs={["Filtering and sorting options were designed to work together, allowing recruiters to narrow down candidates based on skills, notice period, referrals, and language, while also ranking candidates by experience, stability, or expected compensation."]}
                calloutTitle="Key design intent"
                calloutItems={["Speed > completeness", "No advanced filters hidden behind complexity"]}
              />
            </div>
          </article>
          <FeatureRow
            number={4}
            label="Add Candidate, Resume Scan / Upload"
            tone="navy"
            title="Candidate Intake via Resume Scan or Upload"
            paragraphs={["Recruiters can add candidates by scanning a physical resume or uploading a digital file. This supports both field hiring scenarios and desk-based workflows without forcing a single input method."]}
            image={candidateIntake}
            imageAlt="HiRe add candidate screen with resume scan and upload options"
            calloutTitle="Design Considerations"
            calloutItems={["Shows awareness of real-world constraints", 'Not just "happy path" design']}
          />
          <div className="flex flex-col gap-10 md:gap-12 desk:gap-14">
            <FeatureRow
              number={5}
              label="AI-Assisted Resume Parsing (Wizard Flow)"
              tone="cyan"
              title="AI-Assisted Resume Parsing with Human Control"
              paragraphs={[
                "Resume data is parsed using AI and presented in structured sections such as contact information, education, experience, and skills.",
                "Each step pairs extracted data with a contextual view of the resume, allowing recruiters to quickly verify and correct information before moving forward.",
              ]}
              image={resumeParsing}
              imageAlt="HiRe resume parsing wizard with an editable candidate profile and resume preview"
              calloutTitle="Design principle reflected"
              calloutItems={["AI assists, human decides", "Trust through transparency"]}
            />
            <div className="hidden md:block">
              <ParsingFlowScreens />
            </div>
          </div>
          <FeatureRow
            number={6}
            label="Candidate Detail Page"
            tone="amber"
            title="Candidate Profile & Recruitment Progress"
            paragraphs={["The candidate detail screen consolidates profile information, recruitment status, and communication actions into a single view. Recruiters can quickly contact candidates, update progress, or modify details without switching contexts."]}
            image={candidateDetail}
            imageAlt="HiRe candidate detail page showing profile information and recruitment progress"
            imageOnLeft
            calloutTitle="Why this works"
            calloutItems={["Reduces navigation loops", "Supports continuous decision-making"]}
          />
          <CommunicationRow />
        </div>
      </div>
    </section>
  );
}
