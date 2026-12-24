import { Award, Gauge, Smartphone, TrendingUp, Zap } from "lucide-react";

const impactHighlights = [
  {
    title: "Reduced Manual Entry",
    description:
      "AI-assisted parsing is designed to minimise repetitive candidate data entry.",
    icon: Zap,
    accent: "border-[#00d3f3] text-[#00d3f3]",
  },
  {
    title: "Faster Screening",
    description:
      "Position-based candidate organisation and shortlisting help recruiters review applicants more efficiently.",
    icon: Gauge,
    accent: "border-[#ffb900] text-[#ffb900]",
  },
  {
    title: "Mobile-First Flexibility",
    description:
      "A mobile workflow supports candidate review and communication across different work settings.",
    icon: Smartphone,
    accent: "border-[#00d3f3] text-[#00d3f3]",
  },
];

const keyOutcomes = [
  "HiRe explores how AI-assisted resume parsing can reduce repetitive data entry while keeping recruiters responsible for reviewing candidate information.",
  "By organising candidates around positions, shortlists and recruitment progress, the proposed workflow aims to make early-stage screening and communication more straightforward.",
  "The mobile-first approach brings these activities into a single interface, supporting recruiters who need to manage candidates while away from their desks.",
];

export default function CaseStudyHireImpact() {
  return (
    <section className="w-full bg-[#071e55] px-4 py-16 text-white md:px-11 md:py-20 desk:px-6">
      <div className="mx-auto flex w-full max-w-[328px] flex-col gap-10 md:max-w-[680px] md:gap-12 desk:max-w-[800px]">
        <header>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
            <TrendingUp className="h-4 w-4 text-[#cefafe]" aria-hidden="true" />
            <span className="font-['Arial',sans-serif] text-[14px] font-bold leading-5 text-white">
              Results
            </span>
          </div>
          <h2 className="mt-3 font-['Arial',sans-serif] text-[30px] font-bold leading-9 text-white desk:text-[36px] desk:leading-10">
            Expected Impact
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-6 desk:grid-cols-3 desk:gap-8">
          {impactHighlights.map(({ title, description, icon: Icon, accent }, index) => (
            <article
              key={title}
              className={`min-w-0 border-l-4 pl-5 ${
                index === 2 ? "md:col-span-2 desk:col-span-1" : ""
              } ${accent}`}
            >
              <h3 className="flex items-center gap-3 font-['Arial',sans-serif] text-[16px] font-bold leading-6 text-white">
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                {title}
              </h3>
              <p className="mt-3 font-['Arial',sans-serif] text-[14px] leading-[21px] text-[#dbeafe]">
                {description}
              </p>
            </article>
          ))}
        </div>

        <article className="border-l-4 border-[#ffb900] py-2 pl-5 md:pl-7">
          <h3 className="flex items-center gap-3 font-['Arial',sans-serif] text-[20px] font-bold leading-7 text-white md:text-[22px]">
            <Award className="h-6 w-6 shrink-0 text-[#ffb900]" aria-hidden="true" />
            Key Outcomes
          </h3>
          <div className="mt-4 flex flex-col gap-3 font-['Arial',sans-serif] text-[14px] leading-[22px] text-[#dbeafe] md:text-[15px] md:leading-6">
            {keyOutcomes.map((outcome, index) => (
              <p key={index}>{outcome}</p>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
