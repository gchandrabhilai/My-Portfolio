function NavLinks() {
  return (
    <div className="content-stretch flex font-['Manrope:SemiBold',sans-serif] font-semibold gap-[32px] items-center justify-center leading-[normal] overflow-clip py-[8px] relative shrink-0 text-[#212121] text-[16px]" data-name="nav-links">
      <p className="relative shrink-0">About me</p>
      <p className="relative shrink-0">Resume</p>
      <p className="relative shrink-0">Connect</p>
    </div>
  );
}

export default function Navbar() {
  return (
    <div className="[word-break:break-word] bg-white content-stretch flex items-center justify-between px-[80px] py-[24px] relative size-full whitespace-nowrap" data-name="navbar">
      <p className="font-['Bricolage_Grotesque:Bold',sans-serif] font-bold leading-[0] relative shrink-0 text-[#1a3020] text-[0px]" style={{ fontVariationSettings: '"opsz" 14, "wdth" 100' }}>
        <span className="leading-[normal] text-[20px]">Gagan Chandra</span>
        <span className="font-['Manrope:Regular',sans-serif] font-normal leading-[normal] text-[#556b5d] text-[14px]">{` `}</span>
      </p>
      <NavLinks />
    </div>
  );
}