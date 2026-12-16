import svgPaths from "./svg-e4gum061sv";

function ArrowUpRight() {
  return (
    <div className="flex items-center justify-center relative shrink-0">
      <div className="flex-none rotate-180">
        <div className="relative size-[14px]" data-name="arrow-up-right">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
            <g id="arrow-up-right">
              <path d={svgPaths.p1908cf00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="2" />
            </g>
          </svg>
        </div>
      </div>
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

function Tag() {
  return (
    <div className="bg-white content-stretch flex items-start px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="tag">
      <div aria-hidden className="absolute border border-[#e8eae4] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Manrope:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#556b5d] text-[11px] whitespace-nowrap">Mobile App UI</p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Tag />
      <p className="[word-break:break-word] font-['Bricolage_Grotesque:Bold',sans-serif] font-bold leading-[1.2] relative shrink-0 text-[#1a3020] text-[20px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}>
        DIGI KISAAN
      </p>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame9 />
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#556b5d] text-[14px] w-full">Mobile app to help farmers get guidance and connect with other farmers.</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame />
    </div>
  );
}

function MainProjectCardDefault() {
  return (
    <div className="bg-[#f8f9f5] relative rounded-[16px] shrink-0 w-full" data-name="Main Project Card/Default">
      <div className="content-stretch flex flex-col items-start p-[24px] relative size-full">
        <Frame1 />
      </div>
    </div>
  );
}

function SmallCard() {
  return (
    <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch pt-[8px] relative row-1 self-start shrink-0" data-name="SmallCard">
      <MainProjectCardDefault />
    </div>
  );
}

function Tag1() {
  return (
    <div className="bg-white content-stretch flex items-start px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="tag">
      <div aria-hidden className="absolute border border-[#e8eae4] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Manrope:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#556b5d] text-[11px] whitespace-nowrap">Branding</p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Tag1 />
      <p className="[word-break:break-word] font-['Bricolage_Grotesque:Bold',sans-serif] font-bold leading-[1.2] relative shrink-0 text-[#1a3020] text-[20px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}>
        Branding Design
      </p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame10 />
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#556b5d] text-[14px] w-full">Branding work for Product company focused on Special Children.</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame4 />
    </div>
  );
}

function MainProjectCardDefault1() {
  return (
    <div className="bg-[#f8f9f5] relative rounded-[16px] shrink-0 w-full" data-name="Main Project Card/Default">
      <div className="content-stretch flex flex-col items-start p-[24px] relative size-full">
        <Frame3 />
      </div>
    </div>
  );
}

function SmallCard1() {
  return (
    <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch pt-[8px] relative row-1 self-start shrink-0" data-name="SmallCard">
      <MainProjectCardDefault1 />
    </div>
  );
}

function Tag2() {
  return (
    <div className="bg-white content-stretch flex items-start px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="tag">
      <div aria-hidden className="absolute border border-[#e8eae4] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Manrope:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#556b5d] text-[11px] whitespace-nowrap">UX/UI Design</p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Tag2 />
      <p className="[word-break:break-word] font-['Bricolage_Grotesque:Bold',sans-serif] font-bold leading-[1.2] relative shrink-0 text-[#1a3020] text-[20px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}>
        Relaxi
      </p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame12 />
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#556b5d] text-[14px] w-full">Customer feedback analytical platform for business owner.</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame6 />
    </div>
  );
}

function MainProjectCardDefault2() {
  return (
    <div className="bg-[#f8f9f5] relative rounded-[16px] shrink-0 w-full" data-name="Main Project Card/Default">
      <div className="content-stretch flex flex-col items-start p-[24px] relative size-full">
        <Frame5 />
      </div>
    </div>
  );
}

function SmallCard2() {
  return (
    <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch pt-[8px] relative row-2 self-start shrink-0" data-name="SmallCard">
      <MainProjectCardDefault2 />
    </div>
  );
}

function Tag3() {
  return (
    <div className="bg-white content-stretch flex items-start px-[12px] py-[4px] relative rounded-[100px] shrink-0" data-name="tag">
      <div aria-hidden className="absolute border border-[#e8eae4] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Manrope:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#556b5d] text-[11px] whitespace-nowrap">E Commerce</p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Tag3 />
      <p className="[word-break:break-word] font-['Bricolage_Grotesque:Bold',sans-serif] font-bold leading-[1.2] min-w-full relative shrink-0 text-[#1a3020] text-[20px] w-[min-content]" style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}>
        Accessories Ordering
      </p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame13 />
      <p className="[word-break:break-word] font-['Manrope:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#556b5d] text-[14px] w-full">User experience design for ordering TV accessories from TV Management App itself.</p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame8 />
    </div>
  );
}

function MainProjectCardDefault3() {
  return (
    <div className="bg-[#f8f9f5] relative rounded-[16px] shrink-0 w-full" data-name="Main Project Card/Default">
      <div className="content-stretch flex flex-col items-start p-[24px] relative size-full">
        <Frame7 />
      </div>
    </div>
  );
}

function SmallCard3() {
  return (
    <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch pt-[8px] relative row-2 self-start shrink-0" data-name="SmallCard">
      <MainProjectCardDefault3 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] justify-self-stretch relative self-start shrink-0">
      <SmallCard />
      <SmallCard1 />
      <SmallCard2 />
      <SmallCard3 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="gap-x-[8px] gap-y-[8px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] relative shrink-0 w-full">
      <Frame2 />
    </div>
  );
}

export default function Frame14() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[24px] items-start relative size-full">
      <ActionBar />
      <Frame11 />
    </div>
  );
}