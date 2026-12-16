import svgPaths from "./svg-x7lb2pv5sr";
import imgImageGaganChandra from "./422e911c6e57837b16c7c5dc73cc3a89fd2f9f18.png";
import imgGeminiGeneratedImageTdrrj2Tdrrj2Tdrr1 from "./aaea120791c4a47d96151acd7888755432f99206.png";
import imgGeminiGeneratedImageP71Ky3P71Ky3P71K1 from "./87fc5c821df969fccb19ab69fd42aeb265a14cf9.png";
import imgGeminiGeneratedImageK666Uzk666Uzk6661 from "./68cbdf0453a9f2574f3d880ec8d5759b1bb4aeae.png";
import imgImage2 from "./09fd8159f3d4e8db07c10326ee26a3577607f6c5.png";
import imgHeroHire1 from "./299b88480097c25f41f4c28291b775b102d53736.png";

function NavLinks() {
  return (
    <div className="content-stretch flex font-['Manrope:SemiBold',sans-serif] font-semibold gap-[32px] items-center justify-center leading-[normal] overflow-clip py-[8px] relative shrink-0 text-[#212121] text-[16px]" data-name="nav-links">
      <p className="relative shrink-0">About me</p>
      <p className="relative shrink-0">Connect</p>
    </div>
  );
}

function Navbar() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="navbar">
      <div className="flex flex-row items-center size-full">
        <div className="[word-break:break-word] content-stretch flex items-center justify-between px-[80px] py-[24px] relative size-full whitespace-nowrap">
          <p className="font-['Bricolage_Grotesque:Bold',sans-serif] font-bold leading-[0] relative shrink-0 text-[#1a3020] text-[0px]" style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}>
            <span className="leading-[normal] text-[20px]">Gagan Chandra</span>
            <span className="font-['Manrope:Regular',sans-serif] font-normal leading-[normal] text-[#556b5d] text-[14px]">{` `}</span>
          </p>
          <NavLinks />
        </div>
      </div>
    </div>
  );
}

function ImageGaganChandra() {
  return (
    <div className="absolute h-[376px] left-[-86px] top-[-121px] w-[283px]" data-name="Image (Gagan Chandra)">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[100.3%] left-[2.99%] max-w-none top-[1.07%] w-full" src={imgImageGaganChandra} />
      </div>
    </div>
  );
}

function Photo() {
  return (
    <div className="bg-[#d4f34a] overflow-clip relative rounded-[101px] shrink-0 size-[120px]" data-name="Photo">
      <ImageGaganChandra />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[24px] items-center justify-center relative shrink-0 w-full">
      <Photo />
      <p className="[word-break:break-word] font-['Bricolage_Grotesque:96pt_ExtraBold',sans-serif] font-extrabold leading-[0] relative shrink-0 text-[#1a3020] text-[54px] text-center whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 96, "wdth" 100' }}>
        <span className="font-['Roboto_Slab:Regular',sans-serif] font-normal leading-[1.1]">Hi, I am</span>
        <span className="font-['Roboto_Slab:ExtraBold',sans-serif] leading-[1.1]">{` `}</span>
        <span className="font-['Roboto_Slab:ExtraBold',sans-serif] leading-[1.1] text-[#264d32]">Gagan Chandra</span>
      </p>
    </div>
  );
}

function HeroContent() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-[800px]" data-name="hero-content">
      <Frame />
      <p className="[word-break:break-word] font-['Roboto_Slab:SemiBold',sans-serif] font-semibold leading-[normal] min-w-full relative shrink-0 text-[#1a3020] text-[20px] text-center w-[min-content]">UX Designer | Certified Usability Analyst (CUA™)</p>
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#556b5d] text-[16px] text-center w-[560px]">{`I design product experiences that feel clear, useful, and intuitive, backed by thorough research and deliberate usability guidelines. `}</p>
    </div>
  );
}

function HeroSection() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="hero-section">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center p-[80px] relative size-full">
          <HeroContent />
        </div>
      </div>
    </div>
  );
}

function SectionHeader() {
  return (
    <div className="content-stretch flex items-baseline justify-between relative shrink-0 w-[800px]" data-name="section-header">
      <p className="[word-break:break-word] font-['Roboto_Slab:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#1a3020] text-[28px] whitespace-nowrap">Featured Works</p>
    </div>
  );
}

function MockupFrame() {
  return (
    <div className="bg-white h-[360px] relative rounded-[16px] shrink-0 w-[480px]" data-name="mockup-frame">
      <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute h-[749.474px] left-[-21px] top-[-297.44px] w-[499.847px]" data-name="Gemini_Generated_Image_tdrrj2tdrrj2tdrr 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgGeminiGeneratedImageTdrrj2Tdrrj2Tdrr1} />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#e8eae4] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Tag() {
  return (
    <div className="bg-white content-stretch flex items-start px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="tag">
      <div aria-hidden className="absolute border border-[#e8eae4] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Manrope:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#556b5d] text-[11px] whitespace-nowrap">UX Design</p>
    </div>
  );
}

function Tag1() {
  return (
    <div className="bg-white content-stretch flex items-start px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="tag">
      <div aria-hidden className="absolute border border-[#e8eae4] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Manrope:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#556b5d] text-[11px] whitespace-nowrap">Enterprise Software</p>
    </div>
  );
}

function Tags() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="tags">
      <Tag />
      <Tag1 />
    </div>
  );
}

function ProjectInfo() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative" data-name="project-info">
      <p className="[word-break:break-word] font-['Manrope:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#556b5d] text-[12px] uppercase whitespace-nowrap">Enterprise UX Case Study</p>
      <p className="[word-break:break-word] font-['Bricolage_Grotesque:Bold',sans-serif] font-bold leading-[1.2] min-w-full relative shrink-0 text-[#1a3020] text-[24px] w-[min-content]" style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}>
        Application Configuration Tool
      </p>
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[1.6] min-w-full relative shrink-0 text-[#556b5d] text-[14px] w-[min-content]">Redesigning a complex enterprise application to help engineers configure, validate, and troubleshoot IED logic.</p>
      <Tags />
    </div>
  );
}

function LargeCard() {
  return (
    <div className="bg-[#f8f9f5] relative rounded-[24px] shrink-0 w-full" data-name="large-card">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[40px] items-center p-[32px] relative size-full">
          <MockupFrame />
          <ProjectInfo />
        </div>
      </div>
    </div>
  );
}

function MockupFrameSmall() {
  return (
    <div className="bg-white h-[260px] relative rounded-[16px] shrink-0 w-full" data-name="mockup-frame-small">
      <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute h-[754.152px] left-[0.66px] top-[-133.26px] w-[339.344px]" data-name="Gemini_Generated_Image_p71ky3p71ky3p71k 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgGeminiGeneratedImageP71Ky3P71Ky3P71K1} />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#e8eae4] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Tag2() {
  return (
    <div className="bg-white content-stretch flex items-start px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="tag">
      <div aria-hidden className="absolute border border-[#e8eae4] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Manrope:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#556b5d] text-[11px] whitespace-nowrap">{` Role-Based Architecture`}</p>
    </div>
  );
}

function Tag3() {
  return (
    <div className="bg-white content-stretch flex items-start px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="tag">
      <div aria-hidden className="absolute border border-[#e8eae4] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Manrope:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#556b5d] text-[11px] whitespace-nowrap">UI Design</p>
    </div>
  );
}

function Tag4() {
  return (
    <div className="bg-white content-stretch flex items-start px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="tag">
      <div aria-hidden className="absolute border border-[#e8eae4] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Manrope:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#556b5d] text-[11px] whitespace-nowrap">Mobile App</p>
    </div>
  );
}

function Tags1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="tags">
      <Tag2 />
      <Tag3 />
      <Tag4 />
    </div>
  );
}

function ProjectInfo1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="project-info">
      <p className="[word-break:break-word] font-['Manrope:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#556b5d] text-[12px] uppercase whitespace-nowrap">Healthcare UX</p>
      <p className="[word-break:break-word] font-['Bricolage_Grotesque:Bold',sans-serif] font-bold leading-[1.3] min-w-full relative shrink-0 text-[#1a3020] text-[24px] w-[min-content]" style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}>
        1Care : Multi-User Healthcare Platform
      </p>
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[1.6] min-w-full relative shrink-0 text-[#556b5d] text-[14px] w-[min-content]">A role-based healthcare platform connecting blue-collar workers, doctors, and clinic operations.</p>
      <Tags1 />
    </div>
  );
}

function SubCardLeft() {
  return (
    <div className="bg-[#f8f9f5] flex-[1_0_0] min-w-px relative rounded-[24px] self-stretch" data-name="sub-card-left">
      <div className="content-stretch flex flex-col gap-[20px] items-start p-[24px] relative size-full">
        <MockupFrameSmall />
        <ProjectInfo1 />
      </div>
    </div>
  );
}

function MockupFrameSmall1() {
  return (
    <div className="bg-white h-[260px] relative rounded-[16px] shrink-0 w-full" data-name="mockup-frame-small">
      <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <div className="aspect-[1344/768] flex-[1_0_0] min-h-px relative" data-name="Gemini_Generated_Image_k666uzk666uzk666 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgGeminiGeneratedImageK666Uzk666Uzk6661} />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#e8eae4] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Tag5() {
  return (
    <div className="bg-white content-stretch flex items-start px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="tag">
      <div aria-hidden className="absolute border border-[#e8eae4] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Manrope:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#556b5d] text-[11px] whitespace-nowrap">UX/UI Design</p>
    </div>
  );
}

function Tags2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="tags">
      <Tag5 />
    </div>
  );
}

function ProjectInfo2() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="project-info">
      <p className="[word-break:break-word] font-['Manrope:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#556b5d] text-[12px] uppercase whitespace-nowrap">Enterprise SaaS</p>
      <p className="[word-break:break-word] font-['Bricolage_Grotesque:Bold',sans-serif] font-bold leading-[1.3] min-w-full relative shrink-0 text-[#1a3020] text-[24px] w-[min-content]" style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}>{`Reporting & Scheduling Module`}</p>
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[1.6] min-w-full relative shrink-0 text-[#556b5d] text-[14px] w-[min-content]">Enabling operations teams to automate, manage, and distribute critical reports across complex data environments in a data protection tool.</p>
      <Tags2 />
    </div>
  );
}

function SubCardRight() {
  return (
    <div className="bg-[#f8f9f5] flex-[1_0_0] min-w-px relative rounded-[24px]" data-name="sub-card-right">
      <div className="content-stretch flex flex-col gap-[20px] items-start p-[24px] relative size-full">
        <MockupFrameSmall1 />
        <ProjectInfo2 />
      </div>
    </div>
  );
}

function CardsRow() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-name="cards-row">
      <SubCardLeft />
      <SubCardRight />
    </div>
  );
}

function MockupFrame1() {
  return (
    <div className="bg-white h-[360px] relative rounded-[16px] shrink-0 w-[480px]" data-name="mockup-frame">
      <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <div className="h-[544.64px] relative shrink-0 w-[777.789px]" data-name="image 2">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
        </div>
        <div className="absolute h-[470.622px] left-[37px] top-[8.7px] w-[371.997px]" data-name="HERO HIRE 1">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-full left-0 max-w-none top-0 w-[111.63%]" src={imgHeroHire1} />
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#e8eae4] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Tag6() {
  return (
    <div className="bg-white content-stretch flex items-start px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="tag">
      <div aria-hidden className="absolute border border-[#e8eae4] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Manrope:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#556b5d] text-[11px] whitespace-nowrap">UX/UI Design</p>
    </div>
  );
}

function Tag7() {
  return (
    <div className="bg-white content-stretch flex items-start px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="tag">
      <div aria-hidden className="absolute border border-[#e8eae4] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Manrope:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#556b5d] text-[11px] whitespace-nowrap">AI Powered</p>
    </div>
  );
}

function Tags3() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="tags">
      <Tag6 />
      <Tag7 />
    </div>
  );
}

function ProjectInfo3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative" data-name="project-info">
      <p className="[word-break:break-word] font-['Manrope:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#556b5d] text-[13px] uppercase whitespace-nowrap">Mobile App</p>
      <p className="[word-break:break-word] font-['Bricolage_Grotesque:Bold',sans-serif] font-bold leading-[1.2] min-w-full relative shrink-0 text-[#1a3020] text-[24px] w-[min-content]" style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}>
        HiRe :AI Assisted Resume Parsing
      </p>
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[1.6] min-w-full relative shrink-0 text-[#556b5d] text-[14px] w-[min-content]">A Recruitment app where Ai helps in streamlining candidate data entry with intelligent automation and intuitive design.</p>
      <Tags3 />
    </div>
  );
}

function LargeCard1() {
  return (
    <div className="bg-[#f8f9f5] relative rounded-[24px] shrink-0 w-full" data-name="large-card">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[40px] items-center p-[32px] relative size-full">
          <MockupFrame1 />
          <ProjectInfo3 />
        </div>
      </div>
    </div>
  );
}

function ArrowUpRight() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="arrow-up-right">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="arrow-up-right">
          <path d={svgPaths.p1908cf00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ArrowCircle() {
  return (
    <div className="bg-[#1a3020] content-stretch flex flex-col items-center justify-center relative rounded-[16px] shrink-0 size-[32px]" data-name="arrow-circle">
      <ArrowUpRight />
    </div>
  );
}

function ActionBar() {
  return (
    <div className="bg-[#d4f34a] relative rounded-[12px] shrink-0 w-full" data-name="action-bar">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[16px] py-[12px] relative size-full">
          <p className="[word-break:break-word] font-['Manrope:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#1a3020] text-[14px] whitespace-nowrap">{`Other Exploratory & Freelance Work `}</p>
          <ArrowCircle />
        </div>
      </div>
    </div>
  );
}

function GridWrapper() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-center justify-center relative shrink-0 w-[800px]" data-name="grid-wrapper">
      <LargeCard />
      <CardsRow />
      <LargeCard1 />
      <ActionBar />
    </div>
  );
}

function FeaturedWork() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="featured-work">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center justify-center p-[80px] relative size-full">
          <SectionHeader />
          <GridWrapper />
        </div>
      </div>
    </div>
  );
}

function NameTitle() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[normal] relative shrink-0 whitespace-nowrap" data-name="name-title">
      <p className="font-['Roboto_Slab:Bold',sans-serif] font-bold relative shrink-0 text-[#1a3020] text-[24px]">Gagan Chandra</p>
      <p className="font-['Manrope:Regular',sans-serif] font-normal relative shrink-0 text-[#556b5d] text-[14px]">UX/UI Designer</p>
    </div>
  );
}

function AboutHeader() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="about-header">
      <NameTitle />
    </div>
  );
}

function AboutContent() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="about-content">
      <div className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#556b5d] text-[14px] w-full whitespace-pre-wrap">
        <p className="font-['Manrope:Bold',sans-serif] font-bold leading-[1.6] mb-0">{`Hey! I'm Designer with over 8 years of experience designing enterprise SaaS, AI-enabled, and mobile products.`}</p>
        <p className="leading-[1.6] mb-0">​</p>
        <p className="leading-[1.6] mb-0">My work revolves around simplifying complex workflows and transforming technical requirements into intuitive, scalable experiences. I enjoy collaborating with product managers, engineers, and business stakeholders to solve real user problems while balancing business goals and technical constraints.</p>
        <p className="leading-[1.6] mb-0">​</p>
        <p className="leading-[1.6]">{`I believe good design begins with understanding people, their goals, behaviors, and frustrations, not just interfaces. Whether I'm conducting usability testing, mapping task flows, or refining interaction patterns, my focus is always on reducing cognitive load and helping users accomplish their tasks with clarity and confidence. To me, design is not about making things look different, it's about making them work better.`}</p>
      </div>
    </div>
  );
}

function AboutContent1() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-24px] relative shrink-0 w-full" data-name="about-content">
      <p className="[word-break:break-word] font-['Manrope:ExtraBold',sans-serif] font-extrabold leading-[0] relative shrink-0 text-[0px] text-[rgba(85,107,93,0.8)] w-full">
        <span className="leading-[1.6] text-[48px] text-[rgba(85,107,93,0.5)]">“</span>
        <span className="leading-[1.6] text-[32px]">{`It doesn't matter how beautiful something `}</span>
      </p>
    </div>
  );
}

function AboutContent2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="about-content">
      <p className="[word-break:break-word] font-['Manrope:ExtraBold',sans-serif] font-extrabold leading-[0] relative shrink-0 text-[0px] text-[rgba(85,107,93,0.8)] w-full">
        <span className="leading-[1.6] text-[32px]">{`looks if it doesn't solve the right problem.`}</span>
        <span className="leading-[1.6] text-[48px] text-[rgba(85,107,93,0.5)]">”</span>
      </p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <AboutContent1 />
      <AboutContent2 />
    </div>
  );
}

function AboutContent3() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="about-content">
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#556b5d] text-[14px] text-right w-full">-Don Norman</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Frame2 />
      <AboutContent3 />
    </div>
  );
}

function ArrowUpRight1() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="arrow-up-right">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="arrow-up-right">
          <path d={svgPaths.p1908cf00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ArrowCircle1() {
  return (
    <div className="bg-[#1a3020] content-stretch flex flex-col items-center justify-center relative rounded-[16px] shrink-0 size-[32px]" data-name="arrow-circle">
      <ArrowUpRight1 />
    </div>
  );
}

function ActionBar1() {
  return (
    <div className="bg-[#d4f34a] relative rounded-[12px] shrink-0 w-full" data-name="action-bar">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[16px] py-[12px] relative size-full">
          <p className="[word-break:break-word] font-['Manrope:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#1a3020] text-[14px] whitespace-nowrap">More About Me</p>
          <ArrowCircle1 />
        </div>
      </div>
    </div>
  );
}

function AboutCard() {
  return (
    <div className="bg-[#f8f9f5] content-stretch flex flex-col gap-[24px] items-start p-[32px] relative rounded-[24px] shrink-0 w-[800px]" data-name="about-card">
      <AboutHeader />
      <AboutContent />
      <Frame1 />
      <ActionBar1 />
    </div>
  );
}

function AboutMe() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="about-me">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center p-[80px] relative size-full">
          <p className="[word-break:break-word] font-['Roboto_Slab:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#1a3020] text-[28px] w-[800px]">About / Approach</p>
          <AboutCard />
        </div>
      </div>
    </div>
  );
}

function Mail() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="mail">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="mail">
          <path d={svgPaths.p3d4f9680} id="Vector" stroke="var(--stroke-0, #1A3020)" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function MailRow() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-[800px]" data-name="mail-row">
      <Mail />
      <p className="[word-break:break-word] font-['Roboto_Slab:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#1a3020] text-[32px] whitespace-nowrap">gaganmdes15@gmail.com</p>
    </div>
  );
}

function ContactBar() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="contact-bar">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center px-[80px] py-[60px] relative size-full">
          <p className="[word-break:break-word] font-['Manrope:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#556b5d] text-[12px] uppercase w-[800px]">{`Yay! We've made it to the finish line. Say 👋 hi!`}</p>
          <MailRow />
          <div className="h-0 relative shrink-0 w-full" data-name="Line">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1040 1">
                <line id="Line" stroke="var(--stroke-0, #E8EAE4)" x2="1040" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Col() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[200px]" data-name="col-1">
      <p className="font-['Manrope:Bold',sans-serif] font-bold relative shrink-0 text-[#1a3020] text-[12px] uppercase">Connect</p>
      <p className="font-['Manrope:Regular',sans-serif] font-normal relative shrink-0 text-[#556b5d] text-[14px]">LinkedIn</p>
      <p className="font-['Manrope:Regular',sans-serif] font-normal relative shrink-0 text-[#556b5d] text-[14px]">Instagram</p>
    </div>
  );
}

function Col1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[200px]" data-name="col-4">
      <p className="font-['Manrope:Bold',sans-serif] font-bold relative shrink-0 text-[#1a3020] text-[12px] uppercase">About This Site</p>
      <p className="font-['Manrope:Regular',sans-serif] font-normal relative shrink-0 text-[#556b5d] text-[14px]">Made in Figma</p>
      <p className="font-['Manrope:Regular',sans-serif] font-normal relative shrink-0 text-[#556b5d] text-[14px]">Type: Bricolage</p>
      <p className="font-['Manrope:Regular',sans-serif] font-normal relative shrink-0 text-[#556b5d] text-[14px]">© 2025 Gagan Chandra</p>
    </div>
  );
}

function FooterColumns() {
  return (
    <div className="[word-break:break-word] content-stretch flex items-start justify-between leading-[normal] relative shrink-0 w-[800px] whitespace-nowrap" data-name="footer-columns">
      <Col />
      <Col1 />
    </div>
  );
}

function Footer() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="footer">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[80px] pt-[40px] px-[80px] relative size-full">
          <FooterColumns />
        </div>
      </div>
    </div>
  );
}

export default function LandingPageDesktop() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="Landing Page - Desktop">
      <Navbar />
      <HeroSection />
      <FeaturedWork />
      <AboutMe />
      <ContactBar />
      <Footer />
    </div>
  );
}