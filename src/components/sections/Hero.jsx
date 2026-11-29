import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import heroImg from "../../assets/heroimg.jpg";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-ink text-paper">
      <img
        src={heroImg}
        alt="Food and drinks on a wooden table"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-ink/45" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/55 to-transparent" />

      <div className="page-container hero-content relative z-10 flex min-h-[100svh] flex-col justify-end gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-20">
        <div className="max-w-2xl">
          <p className="label mb-3 text-paper/75 md:mb-4">
            Rev &amp; Brew · Pop-up café
          </p>
          <h1 className="display-heading text-paper">
            Rev up.
            <br />
            Brew. <br />
            <em className="font-main">Repeat.</em>
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <Link to="/menu" className="story-button">
              Explore the menu <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <a href="#home-menu" className="text-link text-paper">
              Find your cup <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="section-subheading max-w-[14rem] self-end text-right text-paper/90 lg:mb-1">
          Pull up.
          <br />
          Grab a cup.
          <br />
          Stay for a while.
        </p>
      </div>
    </section>
  );
}
