import { useEffect, useRef, useState } from "react";
import { MessageCircleMore, Send, UserRoundPlus } from "lucide-react";
import { useReducedMotion } from "framer-motion";

function SharedConversation() {
  const noteRef = useRef(null);
  const [stage, setStage] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      setStage(4);
      return undefined;
    }

    const note = noteRef.current;
    if (!note) return undefined;
    if (!("IntersectionObserver" in window)) {
      setStage(4);
      return undefined;
    }
    let timers = [];
    let started = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return;
      started = true;
      setStage(1); // Jules starts typing
      timers = [
        window.setTimeout(() => setStage(2), 760), // Jules sends
        window.setTimeout(() => setStage(3), 1320), // Ada starts typing
        window.setTimeout(() => setStage(4), 2080), // Ada sends
      ];
      observer.disconnect();
    }, { threshold: 0.25 });

    observer.observe(note);
    return () => {
      observer.disconnect();
      timers.forEach(window.clearTimeout);
    };
  }, [reduceMotion]);

  return (
    <div ref={noteRef} className="shared-note" aria-label="Example shared-memory conversation: Jules says, I forgot how clear the water was that day. Ada replies, I still have the photos from the way home." role="img">
      <div className="shared-note__header"><div className="avatar-stack" aria-hidden="true"><span>J</span><span>A</span><span>L</span></div><div><strong>Weekend by the lake</strong><p>Shared with 3 people</p></div><span className="shared-note__private">private</span></div>
      <div className="shared-note__thread" aria-hidden="true">
        {stage >= 2 && (
          <div className="shared-note__message shared-note__message--arrive">
            <span className="avatar avatar--jade">J</span><p><strong>Jules</strong>I forgot how clear the water was that day.</p>
          </div>
        )}
        {stage === 1 && <TypingNote name="Jules" avatar="J" color="jade" />}
        {stage >= 4 && (
          <div className="shared-note__message shared-note__message--reply shared-note__message--arrive">
            <span className="avatar avatar--lilac">A</span><p><strong>Ada</strong>I still have the photos from the way home.</p>
          </div>
        )}
        {stage === 3 && <TypingNote name="Ada" avatar="A" color="lilac" reply />}
        {stage === 0 && <span className="shared-note__loading">A little note is on its way</span>}
      </div>
      <div className="shared-note__composer"><span>Leave a little note...</span><Send size={17} aria-hidden="true" /></div>
    </div>
  );
}

function TypingNote({ name, avatar, color, reply = false }) {
  return (
    <div className={`shared-note__message ${reply ? "shared-note__message--reply" : ""} shared-note__typing`}>
      <span className={`avatar avatar--${color}`}>{avatar}</span>
      <p><strong>{name} is typing</strong><span className="shared-note__typing-dots" aria-hidden="true"><i /><i /><i /></span></p>
    </div>
  );
}

const SharedCircle = () => (
  <section id="shared" className="home-section home-section--shared" aria-labelledby="shared-title">
      <div className="shared-layout" data-reveal="section">
      <div className="shared-copy">
        <h2 id="shared-title">Share memories with people you trust.</h2>
        <p>Send a time capsule, share a page, or keep a note for someone. You choose what stays private.</p>
        <ul className="shared-points">
          <li><UserRoundPlus size={18} aria-hidden="true" /> Invite a trusted circle</li>
          <li><Send size={18} aria-hidden="true" /> Send a time capsule to a friend</li>
          <li><MessageCircleMore size={18} aria-hidden="true" /> Add notes to shared memories</li>
        </ul>
      </div>

      <SharedConversation />
    </div>
  </section>
);

export default SharedCircle;
