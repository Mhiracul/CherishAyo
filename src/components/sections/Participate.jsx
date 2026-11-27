import { Mic, Heart, BookHeart, Gift } from "lucide-react";

import FeatureCard from "../ui/FeatureCard";

export default function Participate({ setActiveModal, scrollTo }) {
  return (
    <section className="bg-[#eee6da] px-[max(7vw,24px)] py-27.5 text-center">
      <span className="text-[10px] font-bold tracking-[0.23em] text-[#9a7b43]">
        YOUR PRESENCE, YOUR VOICE, YOUR LOVE
      </span>

      <h2 className="my-5.5 font-display text-[clamp(42px,6vw,66px)] font-medium leading-[1.03] text-wine">
        Be part of the <em className="font-normal text-[#9a7b43]">story.</em>
      </h2>

      <p className="mx-auto max-w-160 text-sm leading-[1.8] text-[#766d61]">
        Whether near or far, there is a place for you in this celebration.
      </p>

      <div className="mx-auto mt-13.75 grid max-w-300 grid-cols-1 gap-4.25 text-left sm:grid-cols-2 lg:grid-cols-4">
        <FeatureCard
          icon={<Mic />}
          number="01"
          title="40 Voices"
          text="Record a personal birthday tribute and let him hear your voice."
          action="Record a message"
          onClick={() => setActiveModal("voice")}
        />

        <FeatureCard
          icon={<Heart />}
          number="02"
          title="The Wall of Love"
          text="Leave a heartfelt message, a memory or a word of encouragement."
          action="Write a wish"
          onClick={() => scrollTo("wishes")}
        />

        <FeatureCard
          icon={<BookHeart />}
          number="03"
          title="The Prayer Room"
          text="Share a prayer, a Scripture or a blessing for the next chapter."
          action="Leave a prayer"
          onClick={() => setActiveModal("prayer")}
        />

        <FeatureCard
          icon={<Gift />}
          number="04"
          title="A Gift of Love"
          text="If you wish, honour this milestone with a gift to the couple."
          action="Send a gift"
          onClick={() => scrollTo("gift")}
        />
      </div>
    </section>
  );
}
