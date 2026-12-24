import { CalendarClock, Heart, PenLine, ShieldCheck } from "lucide-react";
import { createElement } from "react";
import { useState } from "react";

const steps = [
  { icon: PenLine, title: "Add a note or photo", text: "Write a few words or add a photo from your day." },
  { icon: CalendarClock, title: "Set a date", text: "Keep it in your timeline or make it a time capsule for later." },
  { icon: ShieldCheck, title: "Come back anytime", text: "Everything stays organised and easy to find." },
];

const VaultSection = () => {
  const [noteOpen, setNoteOpen] = useState(false);
  return (
  <section id="how-it-works" className="home-section home-section--process" aria-labelledby="process-title">
    <div className="section-heading section-heading--narrow" data-reveal="section">
      <h2 id="process-title">Saving a memory is simple.</h2>
      <p>Add a note or a photo. It will be there whenever you want to look back.</p>
    </div>

    <div className="process-layout">
      <ol className="process-list">
        {steps.map(({ icon: Icon, title, text }, index) => (
          <li key={title} className="process-step" data-reveal="step">
            <span className="process-step__number">{index + 1}</span>
            <div className="process-step__icon">{createElement(Icon, { size: 20, "aria-hidden": true })}</div>
            <div><h3>{title}</h3><p>{text}</p></div>
          </li>
        ))}
      </ol>

      <button
        type="button"
        className={`capsule-illustration${noteOpen ? " is-open" : ""}`}
        data-reveal="note"
        aria-label={noteOpen ? "Close the peek at a note for future me" : "Peek at a note for future me"}
        aria-pressed={noteOpen}
        onClick={() => setNoteOpen((open) => !open)}
      >
        <span className="capsule-illustration__letter" aria-hidden="true">
          <span className="capsule-illustration__paperclip" />
          <span className="capsule-illustration__letter-label">A note for</span>
          <span className="capsule-illustration__letter-title">future me</span>
          <span className="capsule-illustration__scribble" />
          <span className="capsule-illustration__letter-date">Saved on November 20</span>
        </span>
        <span className="capsule-illustration__envelope" aria-hidden="true">
          <span className="capsule-illustration__envelope-seam" />
          <span className="capsule-illustration__flap" />
          <span className="capsule-illustration__seal"><Heart size={19} fill="currentColor" /></span>
        </span>
        <span className="capsule-illustration__caption"><strong>A little time capsule</strong><small>Hover or tap to peek</small></span>
      </button>
    </div>
  </section>
  );
};

export default VaultSection;
