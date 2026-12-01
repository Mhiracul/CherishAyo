import React, { useEffect, useRef, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import MusicPlayer from "./components/layout/MusicPlayer";
import Modal from "./components/ui/Modal";
import Toast from "./components/ui/Toast";

import Hero from "./components/sections/Hero";
import Intro from "./components/sections/Intro";
import StorySection from "./components/sections/StorySection";
import LoveStory from "./components/sections/LoveStory";
import Wishes from "./components/sections/Wishes";
import GiftSection from "./components/sections/GiftSection";
import PrayerSection from "./components/sections/PrayerSection";
import RSVPSection from "./components/sections/RSVPSection";
import Celebration from "./components/sections/Celebration";
import Participate from "./components/sections/Participate";
import Voices from "./components/sections/Voices";
import VideoIntro from "./components/VideoIntro";
import AdminApp from "./admin/AdminApp";
import WelcomeScreen from "./components/WelcomeScreen";
import VideoSection from "./components/sections/VideoSection";

function getCountdown() {
  const target = new Date("2026-12-03T17:00:00+01:00").getTime();
  const distance = Math.max(0, target - Date.now());

  return {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance % 86400000) / 3600000),
    minutes: Math.floor((distance % 3600000) / 60000),
    seconds: Math.floor((distance % 60000) / 1000),
  };
}

function PublicWebsite() {
  const [entered, setEntered] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [muted, setMuted] = useState(false);
  const [activeModal, setActiveModal] = useState("");
  const [rsvp, setRsvp] = useState({ name: "", phone: "", response: "yes" });
  const [wish, setWish] = useState({ name: "", message: "" });
  const [prayer, setPrayer] = useState({ name: "", message: "" });
  const [giftAmount, setGiftAmount] = useState("50000");
  const [customGift, setCustomGift] = useState("");
  const [giftName, setGiftName] = useState("");
  const [giftMessage, setGiftMessage] = useState("");
  const [toast, setToast] = useState("");
  const [timeLeft, setTimeLeft] = useState(getCountdown);
  const [screen, setScreen] = useState("video");
  const audioRef = useRef(null);

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => setToast(""), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getCountdown()), 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const submitDemo = (label) =>
    setToast(
      `${label} form is ready for backend connection. No information has been sent yet.`,
    );

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    try {
      if (musicOn) {
        audioRef.current.pause();
        setMusicOn(false);
      } else {
        audioRef.current.volume = muted ? 0 : 0.35;
        await audioRef.current.play();
        setMusicOn(true);
      }
    } catch {
      setToast(
        "Add your licensed worship audio file to public/audio/worship.mp3.",
      );
    }
  };

  const enterExperience = () => {
    setScreen("homepage");

    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.volume = muted ? 0 : 0.35;
        audioRef.current
          .play()
          .then(() => setMusicOn(true))
          .catch(() => {});
      }
    }, 300);
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);

    if (audioRef.current) {
      audioRef.current.volume = next ? 0 : 0.35;
    }
  };

  return (
    <>
      {screen === "video" && (
        <VideoIntro onFinish={() => setScreen("welcome")} />
      )}

      {screen === "welcome" && <WelcomeScreen onEnter={enterExperience} />}

      {screen === "homepage" && (
        <>
          <MusicPlayer
            audioRef={audioRef}
            musicOn={musicOn}
            muted={muted}
            toggleMusic={toggleMusic}
            toggleMute={toggleMute}
          />

          <Navbar
            menuOpen={menuOpen}
            setMenuOpen={setMenuOpen}
            scrollTo={scrollTo}
            openRSVP={() => setActiveModal("rsvp")}
          />

          <main>
            <Hero scrollTo={scrollTo} />
            <Intro />
            <VideoSection />
            <StorySection />
            <LoveStory />
            <Celebration timeLeft={timeLeft} setActiveModal={setActiveModal} />
            <Participate setActiveModal={setActiveModal} scrollTo={scrollTo} />
            <Voices setActiveModal={setActiveModal} />

            <Wishes wish={wish} setWish={setWish} submitDemo={submitDemo} />

            <GiftSection
              giftAmount={giftAmount}
              setGiftAmount={setGiftAmount}
              customGift={customGift}
              setCustomGift={setCustomGift}
              giftName={giftName}
              setGiftName={setGiftName}
              giftMessage={giftMessage}
              setGiftMessage={setGiftMessage}
              submitDemo={submitDemo}
            />

            <PrayerSection setActiveModal={setActiveModal} />
            <RSVPSection setActiveModal={setActiveModal} />
          </main>

          <Footer />

          {activeModal && (
            <Modal
              type={activeModal}
              onClose={() => setActiveModal("")}
              onSubmit={submitDemo}
              rsvp={rsvp}
              setRsvp={setRsvp}
              prayer={prayer}
              setPrayer={setPrayer}
            />
          )}

          <Toast message={toast} onClose={() => setToast("")} />
        </>
      )}
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicWebsite />} />
      <Route path="/admin/*" element={<AdminApp />} />
    </Routes>
  );
}
