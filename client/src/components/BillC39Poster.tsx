import { copy } from "@/lib/locale";

const poster = "/bill-c39-vancouver-rally-poster.webp";

export default function BillC39Poster({ className }: { className: string }) {
  return (
    <a href={poster} className="block">
      <img
        src={poster}
        alt={copy("Poster for the December 8 National Day of Action to Stop Bill C-39")}
        width={1152}
        height={1536}
        className={className}
      />
    </a>
  );
}
