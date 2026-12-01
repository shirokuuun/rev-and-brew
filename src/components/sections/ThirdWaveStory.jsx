import { Link } from "react-router-dom";
import ThirdWaveImg from "../../assets/thirdwaveimg.jpg";

export default function ThirdWaveStory() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-ink">
      <img
        src={ThirdWaveImg}
        alt="Coffee brewing detail"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/35 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />

      <div className="page-container section-space relative flex min-h-[100svh] items-center">
        <div className="max-w-[1000px] text-paper">
          <span className="label text-primary">03 - Your evening coffee stop</span>
          <h2 className="display-heading mt-5 max-w-[12ch]">
            Take the coffee detour
          </h2>
          <p className="body-copy mt-6 max-w-md text-paper/85">
            Meet us at the pop-up in Poblacion, Padre Garcia. Whether you're
            heading out or winding down, there's always time for a coffee run
            and a little good company.
          </p>
          <Link
            to="/about"
            className="story-button mt-7"
          >
            Read our story
          </Link>
        </div>
      </div>
    </section>
  );
}
