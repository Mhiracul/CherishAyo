import { ArrowRight } from "lucide-react";
export default function WelcomeScreen({ onEnter }) {
  return (
    <div className="welcome-screen">
      <div className="welcome-ornament top-left" />
      <div className="welcome-ornament bottom-right" />
      <div className="welcome-card">
        <span className="eyebrow">THE LOGIC CHURCH, ABUJA PRESENTS</span>
        <div className="gold-rule">
          <span>✦</span>
        </div>
        <p className="welcome-kicker">A SPECIAL INVITATION</p>
        <h1>
          Before You
          <br />
          <em>Enter...</em>
        </h1>
        <div className="welcome-copy">
          <h2>
            This invitation admits <strong>ONE PERSON ONLY.</strong>
          </h2>
          <p>
            Kindly note that this invitation is strictly for one guest. We
            appreciate your understanding.
          </p>
        </div>
        <div className="welcome-copy welcome-alternative">
          <h2>Oh, and you won't be available?</h2>
          <p>
            That's alright. You can still be part of the celebration. Take a
            journey through the website, share a birthday wish, record a voice
            message, say a prayer and celebrate with us from wherever you are.
          </p>
        </div>
        <button
          className="button button-primary welcome-button"
          onClick={onEnter}
        >
          Tap Here <ArrowRight size={17} />
        </button>
        <span className="welcome-foot">A LIFE · A CALLING · A LEGACY</span>
      </div>
    </div>
  );
}
