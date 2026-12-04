/**
 * A stylised illustration of the Inside the GITA verse screen, built in HTML so it stays crisp at any size.
 * It is decorative; the real product lives at insidethegita.com.
 */
export default function GitaMock() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[19rem]">
      <div className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(232,145,58,0.28),transparent_70%)] blur-2xl" />
      <div className="relative rounded-[2.4rem] border-[10px] border-[#1A1626] bg-[#FBF5EA] p-6 shadow-[0_40px_120px_-40px_rgba(232,145,58,0.45)]">
        <p className="text-[12px] text-[#5B4A3C]">Chapter 2 · Verse 47</p>
        <p className="mt-3 inline-block rounded-full bg-[#E8913A] px-3 py-0.5 text-[12px] font-bold text-[#1A1626]">Krishna</p>
        <p className="mt-4 font-serif text-[1.55rem] leading-snug text-[#2A1E16]">
          You have a right to your actions, never to their fruits.
        </p>
        <p className="mt-3 text-[13px] leading-relaxed text-[#5B4A3C]">
          Do the work fully. Let go of worrying about the result.
        </p>
        <div className="mt-8 space-y-2.5">
          <p className="rounded-full bg-[#1A1626] py-2 text-center text-[13px] font-bold text-[#E8913A]">ॐ Sanskrit</p>
          <p className="rounded-full border-2 border-[#A4511A] py-1.5 text-center text-[13px] font-bold text-[#A4511A]">Read more</p>
        </div>
      </div>
    </div>
  );
}
