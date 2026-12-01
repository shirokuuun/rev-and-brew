import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Coffee, ChevronLeft, ChevronRight } from "lucide-react";
import { coffeeMenu, featuredCoffeeIds } from "../../data/coffee";
import { business } from "../../data/business";

const featuredCoffee = featuredCoffeeIds.map((id) =>
  coffeeMenu.find((item) => item.id === id),
);

const SLIDE_FRACTION = 0.5;
const STEP_FRACTION = 0.24;
const ACTIVE_SCALE = 1.45;
const ACTIVE_SCALE_MOBILE = 1.8;

export default function MenuPreview() {
  const [index, setIndex] = useState(0);
  const [trackWidth, setTrackWidth] = useState(0);
  const trackRef = useRef(null);
  const dragRef = useRef({ startX: 0, dragging: false });

  const items = featuredCoffee;
  const active = items[index];

  useEffect(() => {
    const measure = () => {
      if (trackRef.current) setTrackWidth(trackRef.current.offsetWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const goTo = (i) => {
    const clamped = Math.max(0, Math.min(items.length - 1, i));
    setIndex(clamped);
  };

  const handlePointerDown = (e) => {
    dragRef.current = { startX: e.clientX, dragging: true };
  };

  const handlePointerUp = (e) => {
    if (!dragRef.current.dragging) return;
    const delta = e.clientX - dragRef.current.startX;
    dragRef.current.dragging = false;
    const threshold = 40;
    if (delta > threshold) goTo(index - 1);
    else if (delta < -threshold) goTo(index + 1);
  };

  const slideWidth = trackWidth * SLIDE_FRACTION;
  const step = trackWidth * STEP_FRACTION;
  const center = (trackWidth - slideWidth) / 2;
  const activeScale =
    trackWidth && trackWidth < 768 ? ACTIVE_SCALE_MOBILE : ACTIVE_SCALE;

  return (
    <section id="home-menu" className="section-space scroll-mt-20 bg-primary overflow-x-hidden">
      <div className="page-container">
        {/* Heading */}
        <div className="text-center mb-10">
          <span className="label text-stone-800!">On the menu</span>
          <h2 className="display-heading mx-auto max-w-[14ch] text-ink mt-5">
            Find your next go-to cup
          </h2>
          <p className="body-copy mx-auto mt-6 max-w-lg text-stone-700">
            Explore coffee classics, signature drinks, matcha, and ube. Follow{" "}
            <a
              href={business.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              our Facebook page
            </a>{" "}
            for the latest from the pop-up.
          </p>
        </div>

        {/* Carousel */}
        <div
          ref={trackRef}
          className="relative z-0 w-full h-56 md:h-80 select-none touch-pan-y overflow-visible"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          {items.map((item, i) => {
            const offset = i - index;
            const abs = Math.abs(offset);
            const visible = abs <= 2;

            const left = center + offset * step;
            const scale = abs === 0 ? activeScale : abs === 1 ? 1.05 : 0.85;
            const opacity =
              abs === 0 ? 1 : abs === 1 ? 0.55 : abs === 2 ? 0.25 : 0;
            const zIndex = 10 - abs;

            return (
              <button
                key={item.id}
                onClick={() => goTo(i)}
                aria-label={item.name}
                aria-pressed={i === index}
                tabIndex={visible ? 0 : -1}
                style={{
                  left: `${left}px`,
                  width: `${slideWidth}px`,
                  transform: `scale(${scale})`,
                  zIndex,
                  opacity: visible ? opacity : 0,
                  pointerEvents: visible ? "auto" : "none",
                }}
                className="absolute top-0 h-full transition-all duration-500 ease-out cursor-pointer"
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    draggable={false}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center overflow-hidden">
                    <Coffee
                      className="text-ash-light"
                      size={40}
                      strokeWidth={1.2}
                    />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Prev / Next controls */}
        <div className="relative z-30 flex items-center justify-center gap-5 mt-2 md:mt-0">
          <button
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label="Previous item"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/85 text-stone-800 shadow-sm ring-1 ring-stone-800/10 backdrop-blur transition-opacity hover:bg-paper/80 disabled:opacity-25"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-1.5">
            {items.map((item, i) => (
              <span
                key={item.id}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  i === index ? "bg-ink" : "bg-ash-light"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => goTo(index + 1)}
            disabled={index === items.length - 1}
            aria-label="Next item"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/85 text-stone-800 shadow-sm ring-1 ring-stone-800/10 backdrop-blur transition-opacity hover:bg-paper/80 disabled:opacity-25"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Focused item details */}
        <div key={active?.id} className="text-center mt-6 animate-fade-in-up">
          <h3 className="section-subheading text-stone-800 mb-2">
            {active?.name}
          </h3>
          <p className="body-copy text-stone-700 mb-3 max-w-md mx-auto">
            {active?.description}
          </p>
          <span className="body-copy font-semibold text-stone-800">
            ₱{active?.price}
          </span>
        </div>

        <div className="text-center mt-8">
          <Link
            to="/menu"
            className="story-button"
          >
            View full menu
          </Link>
        </div>
      </div>
    </section>
  );
}
