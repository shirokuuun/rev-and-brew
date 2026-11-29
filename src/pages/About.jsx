import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import scooterLogo from "../assets/revandbrew-scooter.png";
import { storyChapters } from "../data/story";

export default function About() {
  const storyRef = useRef(null);

  useEffect(() => {
    const root = storyRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!root || !("IntersectionObserver" in window)) return;

    const reveals = [...root.querySelectorAll("[data-story-reveal]")];
    let observer;
    const configure = () => {
      observer?.disconnect();
      root.dataset.motion = motion.matches ? "reduced" : "enabled";
      if (motion.matches) return;

      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.dataset.visible = "true";
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
      reveals.forEach((element) => observer.observe(element));
    };
    configure();
    motion.addEventListener("change", configure);
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", configure);
      delete root.dataset.motion;
    };
  }, []);

  return (
    <main ref={storyRef} className="about-story bg-paper text-ink">
      <section className="story-intro page-container">
        <div className="relative z-10 max-w-[1050px]">
          <p className="label mb-5 text-stone-700">Rev &amp; Brew · Our story</p>
          <h1 className="display-heading max-w-[13ch]">Every ride starts somewhere.</h1>
          <p className="body-copy mt-7 max-w-md text-stone-700">
            A little coffee. A little company. A reason to make one more stop.
            Get to know your evening pop-up in Padre Garcia.
          </p>
          <a href="#the-beginning" className="text-link mt-8">
            Scroll into our story <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="story-intro__mark" aria-hidden="true">
          <img src={scooterLogo} alt="" width={493} height={506} />
        </div>
      </section>

      {storyChapters.map((chapter, index) => (
        <section key={chapter.id} id={chapter.id} aria-labelledby={`${chapter.id}-title`}
          className={`story-chapter story-chapter--${chapter.tone}`}>
          <div className="story-chapter__visual">
            {chapter.image ? (
              <img src={chapter.image} alt={chapter.alt} loading="lazy" className="story-chapter__photo" />
            ) : (
              <div className="story-photo-placeholder">
                <div className="story-photo-placeholder__ring" aria-hidden="true">
                  <img src={scooterLogo} alt="" width={493} height={506} />
                </div>
              </div>
            )}
            <div className="story-chapter__shade" />
          </div>
          <div className="page-container story-chapter__meta">
            <div>
              <span className="label">{chapter.label}</span>
              {!chapter.image && <p className="label story-chapter__photo-note">{chapter.photoLabel} · Photo coming soon</p>}
            </div>
            <span className="label">0{index + 1} / 0{storyChapters.length}</span>
          </div>
          <div className="page-container story-chapter__copy">
            <div data-story-reveal className="story-chapter__words">
              <h2 id={`${chapter.id}-title`} className="display-heading max-w-[14ch]">{chapter.title}</h2>
              <p className="body-copy mt-6 max-w-lg text-paper/90">{chapter.text}</p>
            </div>
          </div>
        </section>
      ))}

      <section className="page-container section-space">
        <div data-story-reveal className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <p className="label mb-5 text-stone-700">Come be part of it</p>
            <h2 className="display-heading max-w-[11ch]">Your next stop?</h2>
          </div>
          <div>
            <p className="body-copy max-w-md text-stone-700">Find us in Poblacion, Padre Garcia, Batangas. We’ll see you over a cup.</p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Link to="/location" className="story-button">Find the pop-up <ArrowUpRight size={16} aria-hidden="true" /></Link>
              <Link to="/menu" className="text-link">Explore the menu</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
