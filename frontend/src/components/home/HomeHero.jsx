import { ArrowUpRight, CalendarDays, Heart, LockKeyhole } from "lucide-react";
import memoryCard from "../../assets/memory-card.png";

const HomeHero = () => (
  <section className="home-hero" aria-labelledby="hero-title">
    <div className="home-hero__copy" data-reveal="hero">
      <p className="home-hero__eyebrow"><span className="home-hero__flower" aria-hidden="true"><svg viewBox="0 0 42 42" fill="none"><path d="M20.8 21.3c-3.9 5.4-4.4 10.1-2.2 15.1M20.2 28.7c-4.2-3.3-7.4-3.4-10.2-1.9 1.1 4.2 4.4 6.2 10.2 4.1M19.8 24.9c3.9-3.3 7-3.4 9.8-1.7-.8 3.8-3.9 5.8-9.8 4.1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/><path d="M21 8.3c1.4-3.6 5.9-2.4 5.6 1.1 3.9-1.3 5.3 3.2 1.8 5.1 3.1 2.6.2 6.2-3.2 4.5-1 4-5.7 3.6-5.9-.5-3.8 1.9-6-2.2-2.8-4.7-3.2-2.5-.5-6.2 3-4.5C18 5.8 20.2 4.2 21 8.3Z" fill="#F4C9D9" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><circle cx="21.3" cy="13.6" r="2" fill="#C88AA9"/></svg></span>A soft place to keep your days</p>
      <h1 id="hero-title">Keep the little things <span>close.</span></h1>
      <p className="home-hero__lede">
        A cozy corner for the days you want to remember. Save a note, a photo, or a feeling and find it waiting for you later.
      </p>
      <div className="home-hero__actions">
        <a className="button button--primary" href="/register">
          Create account <ArrowUpRight size={18} aria-hidden="true" />
        </a>
        <a className="button button--quiet" href="#how-it-works">How it works</a>
      </div>
      <p className="home-hero__privacy">
        <LockKeyhole size={16} aria-hidden="true" />
        <span>Your private entries are only visible to you.</span>
      </p>
    </div>

    <div className="archive-window" aria-label="An example of a memory saved in Memora" data-reveal="hero">
      <span className="archive-window__tape" aria-hidden="true" />
      <span className="archive-window__doodle" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none"><path d="M31.8 39.4c-1.7 8.1-1 13.2 2.8 18.1M32.3 48.5c-6.3-4.4-10.6-4.5-14.1-2 1.3 5.2 5.3 7.5 14 5.2M32.9 43.1c5.3-4.6 10.2-4.9 14.2-2.2-1.1 5-4.9 7.5-14.2 5.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/><path d="M32 12c1.6-4.2 6.9-2.8 6.5 1.3 4.6-1.5 6.2 3.8 2.1 6 3.6 3 .2 7.2-3.7 5.2-1.2 4.7-6.6 4.2-6.9-.6-4.4 2.2-7-2.6-3.3-5.5-3.7-2.9-.6-7.2 3.5-5.2C28.5 9 31 7.2 32 12Z" fill="#F5D2DF" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><circle cx="32" cy="18.1" r="2.2" fill="#D18AA8"/></svg></span>
      <div className="archive-window__bar">
        <span>Today</span>
        <span className="archive-window__status"><i aria-hidden="true" /> Saved</span>
      </div>
      <article className="memory-postcard">
        <div className="memory-postcard__photo">
          <img src={memoryCard} alt="Coffee, an open notebook, and flowers on a quiet morning" width="800" height="1000" />
          <span>09:16</span>
        </div>
        <div className="memory-postcard__content">
          <p className="memory-postcard__date"><CalendarDays size={15} aria-hidden="true" /> Thursday, November 20</p>
          <h2>Coffee before work.</h2>
          <p>A quiet start to the day.</p>
          <div className="memory-postcard__footer">
            <span><Heart size={15} fill="currentColor" aria-hidden="true" /> Grateful</span>
            <span>Diary entry</span>
          </div>
        </div>
      </article>
      <div className="archive-window__note archive-window__note--top"><span>Time capsule</span><strong>Opens Dec 2031</strong></div>
      <div className="archive-window__note archive-window__note--bottom"><span>This week</span><strong>4 new memories</strong></div>
    </div>
  </section>
);

export default HomeHero;
