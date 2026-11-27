import { chapters } from "../../data/chapters";

export default function StorySection() {
  return (
    <section
      className="bg-[#eee6da] px-[max(7vw,24px)] py-27.5 max-[760px]:py-19.5"
      id="story"
    >
      <div className="mb-13.75 text-center">
        <span className="text-[10px] font-bold tracking-[0.23em] text-[#9a7b43]">
          THE STORY SO FAR
        </span>

        <h2 className="mt-5 font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] text-wine">
          A life beautifully
          <br />
          <em>written by grace.</em>
        </h2>

        <p className="mx-auto mt-5 max-w-137.5 text-sm leading-[1.9] text-[#776e61]">
          Every photograph holds a memory. Every season tells a story. Walk with
          us through the years.
        </p>
      </div>

      <div className="mx-auto max-w-300">
        {chapters.map((chapter, index) => (
          <article
            key={chapter.id}
            className={`mb-18.75 grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-[7vw] ${
              index % 2 ? "md:[&>div:first-child]:order-2" : ""
            }`}
          >
            <div className="relative h-155 overflow-hidden bg-linear-to-br from-[#bca98d] to-[#75634f] max-[760px]:h-95">
              <img
                src={chapter.image}
                alt={`${chapter.title} photograph`}
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

              <span className="absolute bottom-4 left-4 font-display text-3xl italic text-white">
                {chapter.number}
              </span>
            </div>

            <div className="py-5">
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#9a7b43]">
                CHAPTER {chapter.number}
              </span>

              <h3 className="mt-4 font-display text-4xl leading-tight text-wine">
                {chapter.title}
              </h3>

              <h4 className="mt-3 font-display text-xl italic text-[#94743b]">
                {chapter.subtitle}
              </h4>

              <p className="mt-5 max-w-112.5 text-sm leading-[1.9] text-[#776e61]">
                {chapter.note}
              </p>

              <span className="mt-7 block text-xl text-[#b99a55]">✦</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
