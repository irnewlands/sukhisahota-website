import { copy, localizedHref } from "@/lib/locale";

export default function BillC39Banner() {
  return (
    <a
      href={localizedHref("/bill-c-39")}
      className="group block w-full border-y border-white/15 bg-[#273f35] px-4 py-3 text-white no-underline transition-colors hover:bg-[#344f42] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-5px] focus-visible:outline-white"
    >
      <span className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-1 text-center md:justify-between md:text-left">
        <span className="text-base font-semibold leading-snug">
          {copy("Bill C-39 would weaken the right to strike, environmental review and First Nations consultation.")}
        </span>
        <span className="text-sm font-bold underline underline-offset-4 group-hover:no-underline md:text-base">
          {copy("See what’s at stake and take action")}
        </span>
      </span>
    </a>
  );
}
