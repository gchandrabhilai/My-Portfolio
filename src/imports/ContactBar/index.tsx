import svgPaths from "./svg-ws3f8vysg7";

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
      <p className="[word-break:break-word] font-['Manrope:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#1a3020] text-[20px] whitespace-nowrap">gaganmdes15@gmail.com</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Manrope:Regular',sans-serif] font-normal items-center justify-between leading-[normal] relative shrink-0 text-[#556b5d] text-[16px] w-[800px] whitespace-nowrap">
      <p className="relative shrink-0">LinkedIn</p>
      <p className="relative shrink-0">Instagram</p>
      <p className="relative shrink-0">WhatsApp</p>
      <p className="relative shrink-0">+91 9643 296 340</p>
    </div>
  );
}

export default function ContactBar() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[16px] items-center pb-[80px] pt-[60px] px-[80px] relative size-full" data-name="contact-bar">
      <p className="[word-break:break-word] font-['Manrope:SemiBold',sans-serif] font-semibold leading-[0] relative shrink-0 text-[#556b5d] text-[12px] uppercase w-[800px]">
        <span className="leading-[normal]">👋</span>
        <span className="leading-[normal]">{` Hi! Like what you see?`}</span>
      </p>
      <p className="[word-break:break-word] font-['Roboto_Slab:ExtraBold',sans-serif] font-extrabold leading-[1.1] relative shrink-0 text-[#264d32] text-[32px] w-[800px]">Let’s Connect!</p>
      <MailRow />
      <Frame />
    </div>
  );
}