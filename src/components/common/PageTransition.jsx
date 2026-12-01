import { useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Route, Routes, useLocation } from "react-router-dom";
import BrandMark from "../ui/BrandMark";

const CLOSED = "circle(0% at 50% 50%)";
const COVERED = "circle(75% at 50% 50%)";

export default function PageTransition({ children }) {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [busy, setBusy] = useState(false);
  const displayed = useRef(location);
  const overlay = useRef(null);
  const content = useRef(null);

  useLayoutEffect(() => {
    const layers = [...overlay.current.querySelectorAll(".page-wipe__layer")];
    const mark = overlay.current.querySelector(".page-wipe__mark");
    const animations = [];
    let cancelled = false;

    const reset = () => {
      layers.forEach((layer) => { layer.style.clipPath = CLOSED; });
      mark.style.opacity = "0";
      mark.style.transform = "scale(0.9)";
    };

    // Hash links and the first render don't need a full page transition.
    if (
      location.pathname === displayed.current.pathname ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !Element.prototype.animate
    ) {
      reset();
      displayed.current = location;
      setDisplayLocation(location);
      setBusy(false);
      return;
    }

    const animate = (element, frames, options) => {
      const animation = element.animate(frames, { fill: "forwards", ...options });
      animations.push(animation);
      return animation.finished;
    };

    setBusy(true);

    async function transition() {
      try {
        // Keep the old page mounted until the cream circle fills the viewport.
        await Promise.all([
          ...layers.map((layer, index) => animate(layer, [
            { clipPath: getComputedStyle(layer).clipPath },
            { clipPath: COVERED },
          ], {
            duration: 480,
            delay: index * 65,
            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          })),
          animate(mark, [
            { opacity: getComputedStyle(mark).opacity, transform: getComputedStyle(mark).transform },
            { opacity: 1, transform: "scale(1)" },
          ], { duration: 300, delay: 150, easing: "ease-out" }),
        ]);
        if (cancelled) return;

        flushSync(() => {
          displayed.current = location;
          setDisplayLocation(location);
        });
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });

        await Promise.all([
          ...layers.map((layer, index) => animate(layer, [
            { clipPath: COVERED },
            { clipPath: CLOSED },
          ], {
            duration: 500,
            delay: (layers.length - 1 - index) * 65 + 80,
            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          })),
          animate(mark, [
            { opacity: 1, transform: "scale(1)" },
            { opacity: 0, transform: "scale(0.94)" },
          ], { duration: 200, delay: 80, easing: "ease-in" }),
        ]);
        if (cancelled) return;

        flushSync(() => setBusy(false));
        const heading = content.current.querySelector("h1");
        if (heading) {
          heading.setAttribute("tabindex", "-1");
          heading.focus({ preventScroll: true });
        }
      } catch {
        // Cancellation is expected if browser Back/Forward interrupts a wipe.
        if (!cancelled) {
          reset();
          displayed.current = location;
          setDisplayLocation(location);
          setBusy(false);
        }
      }
    }

    transition();

    return () => {
      cancelled = true;
      // Preserve the current frame so interrupted navigation starts smoothly.
      layers.forEach((layer) => { layer.style.clipPath = getComputedStyle(layer).clipPath; });
      const markStyle = getComputedStyle(mark);
      mark.style.opacity = markStyle.opacity;
      mark.style.transform = markStyle.transform;
      animations.forEach((animation) => animation.cancel());
    };
  }, [location]);

  return (
    <>
      <div ref={content} inert={busy} aria-busy={busy}>
        <Routes location={displayLocation}>
          <Route path="*" element={children} />
        </Routes>
      </div>
      <div ref={overlay} className="page-wipe" data-active={busy} aria-hidden="true">
        <div className="page-wipe__layer page-wipe__layer--brown" />
        <div className="page-wipe__layer page-wipe__layer--orange" />
        <div className="page-wipe__layer page-wipe__layer--cream" />
        <div className="page-wipe__mark">
          <BrandMark className="h-28 w-28 md:h-36 md:w-36" />
          <span className="page-wipe__name">Rev &amp; Brew</span>
        </div>
      </div>
      <span className="sr-only" role="status">{busy ? "Opening page…" : ""}</span>
    </>
  );
}
