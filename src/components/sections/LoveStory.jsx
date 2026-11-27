export default function LoveStory() {
  return (
    <section
      className="grid grid-cols-1 items-center gap-10 bg-ink px-[max(7vw,24px)] py-27.5 text-ivory max-[760px]:py-19.5 md:grid-cols-2 md:gap-[8vw]"
      id="love-story"
    >
      <div className="relative h-70 overflow-hidden bg-linear-to-br from-[#bca98d] to-[#75634f] sm:h-85 md:h-95 lg:h-105">
        <img
          src="/images/couple-hero.jpg"
          alt="Reverend Cherish Ayo and his wife"
          className="h-full w-full object-cover object-center"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>

      <div className="px-1 md:px-0">
        <span className="text-[10px] font-bold tracking-[0.23em] text-[#dfc58e]">
          A STORY SHARED TOGETHER
        </span>

        <h2 className="mt-6 font-display text-[clamp(2.7rem,6vw,4.25rem)] font-medium leading-[0.98] text-white">
          A beautiful journey,
          <br />
          <em className="font-normal text-champagne">shared together.</em>
        </h2>

        <p className="mt-6 max-w-110 text-sm leading-[1.95] text-[#c8bdae]">
          Some of life's greatest blessings are the people we get to walk
          through it with. Today, we celebrate the love, friendship and memories
          that make this journey even more meaningful.
        </p>

        <span className="mt-7 block font-display text-[21px] italic text-champagne">
          A partnership held by grace.
        </span>
      </div>
    </section>
  );
}
