import { Link } from "react-router-dom";
import DisplayImg from "../../assets/display1.jpg";
import DisplayImg2 from "../../assets/display2.jpg";

export default function ShopStory() {
  return (
    <section className="section-space bg-paper">
      <div className="page-container">
        <div className="grid items-end gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div>
            <span className="label text-stone-700">
              The Rev &amp; Brew feeling
            </span>
            <h2 className="display-heading mt-5 max-w-[12ch] text-ink">
              One more stop.
            </h2>
          </div>
          <p className="body-copy max-w-md text-stone-700 lg:pb-1">
            A cup after a long day, a catch-up with the crew, or a quick detour
            that turns into your favorite part of the night.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 md:mt-7 md:gap-5">
          <Link
            to="/location"
            aria-label="Find our pop-up"
            className="group relative aspect-[4/5] overflow-hidden bg-ink"
          >
            <img
              src={DisplayImg}
              alt="Coffee Shop"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </Link>

          <Link
            to="/contact"
            aria-label="Get in touch with Rev & Brew"
            className="group relative aspect-[4/5] overflow-hidden bg-ink"
          >
            <img
              src={DisplayImg2}
              alt="Coffee Shop"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            {/* <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/80 via-ink/10 to-transparent p-4 md:p-7">
              <span className="label text-[8px] text-primary md:text-[9px]">
                Try new flavors first
              </span>
              <p className="mt-2 max-w-[12ch] font-main text-2xl font-semibold leading-[0.92] text-white md:text-5xl">
                Catch up properly.
              </p>
              <span className="mt-3 inline-flex items-center gap-2 label text-[8px] text-white md:mt-5 md:text-[9px]">
                Get in touch <ArrowRight size={13} />
              </span>
            </div> */}
          </Link>
        </div>
      </div>
    </section>
  );
}
