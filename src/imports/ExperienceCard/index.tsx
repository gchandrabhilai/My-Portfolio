import svgPaths from "./svg-izoc4iqc9a";

function Paragraph() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Bricolage_Grotesque:Bold',sans-serif] font-bold leading-[21.25px] relative shrink-0 text-[#1a3020] text-[17px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}>
          Sr UI UX Designer
        </p>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[19.5px] relative shrink-0 text-[#556b5d] text-[13px] whitespace-nowrap">GND Solutions India Pvt Ltd</p>
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Manrope:Medium',sans-serif] font-medium leading-[18px] relative shrink-0 text-[#264d32] text-[12px] whitespace-nowrap">Client: ABB</p>
      </div>
    </div>
  );
}

function IconPin() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="IconPin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
        <g id="IconPin">
          <path d={svgPaths.p30e8c980} id="Vector" stroke="var(--stroke-0, #556B5D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08063" />
          <path d={svgPaths.p19412380} id="Vector_2" stroke="var(--stroke-0, #556B5D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08063" />
        </g>
      </svg>
    </div>
  );
}

function Text() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <IconPin />
        <p className="[word-break:break-word] font-['Manrope:Medium',sans-serif] font-medium leading-[18px] relative shrink-0 text-[#556b5d] text-[12px] whitespace-nowrap">Bengaluru</p>
      </div>
    </div>
  );
}

function IconCalendar() {
  return (
    <div className="relative shrink-0 size-[13px]" data-name="IconCalendar">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
        <g id="IconCalendar">
          <path d={svgPaths.p2aba6640} id="Vector" stroke="var(--stroke-0, #556B5D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08063" />
          <path d={svgPaths.p2e5d81c0} id="Vector_2" stroke="var(--stroke-0, #556B5D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08063" />
          <path d="M1.625 5.41937H11.375" id="Vector_3" stroke="var(--stroke-0, #556B5D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08063" />
        </g>
      </svg>
    </div>
  );
}

function Text1() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <IconCalendar />
        <p className="[word-break:break-word] font-['Manrope:Medium',sans-serif] font-medium leading-[18px] relative shrink-0 text-[#556b5d] text-[12px] whitespace-nowrap">Dec 2024 – Feb 2026</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <Text />
      <Text1 />
    </div>
  );
}

function ContainerMargin() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2px] relative size-full">
        <Container2 />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="relative shrink-0 w-[162px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Paragraph />
        <Paragraph1 />
        <Paragraph2 />
        <ContainerMargin />
      </div>
    </div>
  );
}

function ChevronIcon() {
  return (
    <div className="absolute flex items-center justify-center left-0 size-[18px] top-0">
      <div className="flex-none rotate-180">
        <div className="relative size-[18px]" data-name="ChevronIcon">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
            <g id="ChevronIcon">
              <path d="M4.5 6.75L9 11.25L13.5 6.75" id="Vector" stroke="var(--stroke-0, #264D32)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function ChevronIconTransform() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="ChevronIcon:transform">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <ChevronIcon />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute content-stretch flex items-start justify-between left-0 p-[16px] top-0 w-[704px]" data-name="Container">
      <Container1 />
      <ChevronIconTransform />
    </div>
  );
}

function ExperienceCard1() {
  return (
    <div className="bg-[#d4f34a] h-[122.75px] relative shrink-0 w-full" data-name="ExperienceCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[22.1px] relative shrink-0 text-[#556b5d] text-[13px] whitespace-nowrap">Leading UX for a domain-heavy enterprise B2B SaaS platform focused on data-intensive workflows.</p>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="absolute h-[18px] left-[-18px] top-[2px] w-[13px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-full [word-break:break-word] absolute font-['Manrope:Regular',sans-serif] font-normal leading-[22.1px] left-[13px] text-[#556b5d] text-[13px] text-right top-[-2px] whitespace-nowrap">•</p>
      </div>
    </div>
  );
}

function ListItem() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container5 />
        <Text2 />
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[22.1px] relative shrink-0 text-[#556b5d] text-[13px] whitespace-nowrap">Planned and conducted usability testing to validate complex task flows and optimise cognitive load.</p>
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="absolute h-[18px] left-[-18px] top-[2px] w-[13px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-full [word-break:break-word] absolute font-['Manrope:Regular',sans-serif] font-normal leading-[22.1px] left-[13px] text-[#556b5d] text-[13px] text-right top-[-2px] whitespace-nowrap">•</p>
      </div>
    </div>
  );
}

function ListItem1() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container6 />
        <Text3 />
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[22.1px] relative shrink-0 text-[#556b5d] text-[13px] whitespace-nowrap">Designed scalable user flows and modular interfaces aligned with WCAG accessibility standards.</p>
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="absolute h-[18px] left-[-18px] top-[2px] w-[13px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-full [word-break:break-word] absolute font-['Manrope:Regular',sans-serif] font-normal leading-[22.1px] left-[13px] text-[#556b5d] text-[13px] text-right top-[-2px] whitespace-nowrap">•</p>
      </div>
    </div>
  );
}

function ListItem2() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container7 />
        <Text4 />
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[22.1px] relative shrink-0 text-[#556b5d] text-[13px] whitespace-nowrap">Implemented structured accessibility annotations (visual order, screen-reader guidance, semantic clarity).</p>
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="absolute h-[18px] left-[-18px] top-[2px] w-[13px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-full [word-break:break-word] absolute font-['Manrope:Regular',sans-serif] font-normal leading-[22.1px] left-[13px] text-[#556b5d] text-[13px] text-right top-[-2px] whitespace-nowrap">•</p>
      </div>
    </div>
  );
}

function ListItem3() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container8 />
        <Text5 />
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[22.094px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Manrope:Regular',sans-serif] font-normal leading-[22.1px] left-0 text-[#556b5d] text-[13px] top-0 whitespace-nowrap">Led contributions to the centralised Design System:</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[22.1px] relative shrink-0 text-[#556b5d] text-[13px] whitespace-nowrap">{`Reusable components & interaction patterns`}</p>
      </div>
    </div>
  );
}

function Text6() {
  return (
    <div className="absolute h-[18px] left-[-18px] top-[2px] w-[13px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-full [word-break:break-word] absolute font-['Manrope:Regular',sans-serif] font-normal leading-[22.1px] left-[13px] text-[#556b5d] text-[13px] text-right top-[-2px] whitespace-nowrap">•</p>
      </div>
    </div>
  );
}

function ListItem5() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container11 />
        <Text6 />
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[22.1px] relative shrink-0 text-[#556b5d] text-[13px] whitespace-nowrap">Data visualisation components for analytical interfaces</p>
      </div>
    </div>
  );
}

function Text7() {
  return (
    <div className="absolute h-[18px] left-[-18px] top-[2px] w-[13px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-full [word-break:break-word] absolute font-['Manrope:Regular',sans-serif] font-normal leading-[22.1px] left-[13px] text-[#556b5d] text-[13px] text-right top-[-2px] whitespace-nowrap">•</p>
      </div>
    </div>
  );
}

function ListItem6() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container12 />
        <Text7 />
      </div>
    </div>
  );
}

function ExperienceCard2() {
  return (
    <div className="h-[54px] relative shrink-0 w-[652px]" data-name="ExperienceCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start pl-[20px] pt-[4px] relative size-full">
        <ListItem5 />
        <ListItem6 />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container10 />
        <ExperienceCard2 />
      </div>
    </div>
  );
}

function Text8() {
  return (
    <div className="absolute h-[18px] left-[-18px] top-[2px] w-[13px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-full [word-break:break-word] absolute font-['Manrope:Regular',sans-serif] font-normal leading-[22.1px] left-[13px] text-[#556b5d] text-[13px] text-right top-[-2px] whitespace-nowrap">•</p>
      </div>
    </div>
  );
}

function ListItem4() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container9 />
        <Text8 />
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[22.1px] relative shrink-0 text-[#556b5d] text-[13px] whitespace-nowrap">Collaborated cross-functionally across product, engineering, and stakeholders.</p>
      </div>
    </div>
  );
}

function Text9() {
  return (
    <div className="absolute h-[18px] left-[-18px] top-[2px] w-[13px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-full [word-break:break-word] absolute font-['Manrope:Regular',sans-serif] font-normal leading-[22.1px] left-[13px] text-[#556b5d] text-[13px] text-right top-[-2px] whitespace-nowrap">•</p>
      </div>
    </div>
  );
}

function ListItem7() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container13 />
        <Text9 />
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[22.1px] relative shrink-0 text-[#556b5d] text-[13px] whitespace-nowrap">Supported development with detailed specifications and foundational HTML/CSS guidance.</p>
      </div>
    </div>
  );
}

function Text10() {
  return (
    <div className="absolute h-[18px] left-[-18px] top-[2px] w-[13px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-full [word-break:break-word] absolute font-['Manrope:Regular',sans-serif] font-normal leading-[22.1px] left-[13px] text-[#556b5d] text-[13px] text-right top-[-2px] whitespace-nowrap">•</p>
      </div>
    </div>
  );
}

function ListItem8() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container14 />
        <Text10 />
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[22.1px] relative shrink-0 text-[#556b5d] text-[13px] whitespace-nowrap">{`Leveraged AI & low-code prototyping (Figma Make) for rapid validation and concept exploration.`}</p>
      </div>
    </div>
  );
}

function Text11() {
  return (
    <div className="absolute h-[18px] left-[-18px] top-[2px] w-[13px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-full [word-break:break-word] absolute font-['Manrope:Regular',sans-serif] font-normal leading-[22.1px] left-[13px] text-[#556b5d] text-[13px] text-right top-[-2px] whitespace-nowrap">•</p>
      </div>
    </div>
  );
}

function ListItem9() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container15 />
        <Text11 />
      </div>
    </div>
  );
}

function List() {
  return (
    <div className="relative shrink-0 w-full" data-name="List">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start pl-[20px] relative size-full">
        <ListItem />
        <ListItem1 />
        <ListItem2 />
        <ListItem3 />
        <ListItem4 />
        <ListItem7 />
        <ListItem8 />
        <ListItem9 />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div aria-hidden className="absolute border-[#e8eae4] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[16px] pt-[13px] px-[16px] relative size-full">
        <List />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="max-h-[800px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start max-h-[inherit] overflow-clip relative rounded-[inherit] size-full">
        <Container4 />
      </div>
    </div>
  );
}

export default function ExperienceCard() {
  return (
    <div className="bg-white relative rounded-[16px] size-full" data-name="ExperienceCard">
      <div className="content-stretch flex flex-col items-start overflow-clip p-[2px] relative rounded-[inherit] size-full">
        <ExperienceCard1 />
        <Container3 />
      </div>
      <div aria-hidden className="absolute border-2 border-[#d4f34a] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}