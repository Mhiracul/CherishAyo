import { Menu, X, ArrowRight } from "lucide-react";

const links = [
  ["The Story", "story"],
  ["The Love Story", "love-story"],
  ["Celebration", "celebration"],
  ["40 Voices", "voices"],
  ["Wishes", "wishes"],
  ["A Gift of Love", "gift"],
];

export default function Navbar({ menuOpen, setMenuOpen, scrollTo, openRSVP }) {
  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-white/10 bg-transparent px-5 py-5 md:px-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <button
          className="flex items-center gap-3 text-left text-white"
          onClick={() => scrollTo("home")}
        >
          <span className="flex h-11 w-11 items-center justify-center border border-champagne font-display text-xl text-champagne">
            40
          </span>
          <span className="flex flex-col">
            <b className="text-xs tracking-[0.2em]">YEARS OF GRACE</b>
            <small className="mt-1 text-[8px] tracking-[0.2em] text-white/70">
              THE LEGACY EXPERIENCE
            </small>
          </span>
        </button>
        <nav
          className={`${menuOpen ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col gap-5 border-b border-white/10 bg-ink/95 px-6 py-7 backdrop-blur-md md:static md:flex md:w-auto md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map(([label, id]) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-left text-xs tracking-wide text-white/85 transition hover:text-champagne"
            >
              {label}
            </button>
          ))}
          <button
            onClick={openRSVP}
            className="flex items-center justify-center gap-2 bg-champagne px-5 py-3 text-xs font-bold tracking-wider text-ink transition hover:bg-[#ead7a8]"
          >
            RSVP <ArrowRight size={14} />
          </button>
        </nav>
        <button
          className="text-white md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>
    </header>
  );
}
