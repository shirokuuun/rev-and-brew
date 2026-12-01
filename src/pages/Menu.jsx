import { Coffee, Plus } from "lucide-react";
import { business } from "../data/business";
import { coffeeMenu, coffeeCategories, coffeeAddons } from "../data/coffee";
import {
  pasta,
  riceBowls,
  sandwiches,
  snacks,
  wraps,
} from "../data/food";

const featuredDrinks = ["spanish-latte", "vietnamese-egg-coffee", "strawberry-matcha"]
  .map((id) => coffeeMenu.find((item) => item.id === id));

const foodGroups = [
  { title: "Rice bowls", items: riceBowls },
  { title: "Pasta", items: pasta },
  { title: "Sandwiches and wraps", items: [...sandwiches, ...wraps] },
  { title: "Snacks", items: snacks },
];

function foodPrice(item) {
  if (item.price) return `₱${item.price}`;
  if (item.solo && item.family) return `₱${item.solo} / ₱${item.family}`;
  if (item.solo) return `₱${item.solo}`;
  return `₱${item.family}`;
}

function MenuRow({ item, price }) {
  return (
    <li className="grid grid-cols-[1fr_auto] gap-5 border-b border-ink/10 py-4">
      <div>
        <div className="flex flex-wrap items-baseline gap-2">
          <h3 className="font-main text-xl leading-tight text-ink">
            {item.name}
          </h3>
          {item.note && (
            <span className="label text-[8px] text-ash">{item.note}</span>
          )}
        </div>
        <p className="mt-1 max-w-xl text-sm leading-relaxed text-ash">
          {item.description}
        </p>
      </div>
      <span className="pt-1 text-sm font-semibold text-ink">{price}</span>
    </li>
  );
}

export default function Menu() {
  return (
    <main className="bg-paper text-ink">
      <section className="pt-28 md:pt-32">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-14 md:grid-cols-[0.9fr_1.1fr] md:px-10">
          <div className="flex flex-col justify-end">
            <span className="label text-stone-700">Rev &amp; Brew · Menu</span>
            <h1 className="mt-4 max-w-xl font-main text-5xl font-bold leading-none text-ink md:text-7xl">
              Your next coffee run starts here.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ash">
              A quick cup, a catch-up with friends, or another round before
              heading home. Make a stop at Rev &amp; Brew.
            </p>
            <p className="mt-5 max-w-md border-l-2 border-ink/30 pl-4 text-sm leading-relaxed text-stone-700">
              Coffee classics, signature drinks, matcha, and more. For today's
              availability,{" "}
              <a
                href={business.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                message us on Facebook
              </a>
              .
            </p>
          </div>

          <div className="grid min-h-[320px] grid-cols-3 gap-3">
            {featuredDrinks.map((item, index) => (
              <div
                key={item.id}
                className={`relative overflow-hidden bg-primary ${
                  index === 1 ? "mt-8" : index === 2 ? "mt-16" : ""
                }`}
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="absolute inset-0 h-full w-full object-contain p-5"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-4 p-3 text-center">
                    <Coffee size={32} strokeWidth={1.2} className="text-ash" aria-hidden="true" />
                    <span className="font-main text-sm text-ink md:text-lg">{item.name}</span>
                    <span className="text-xs text-stone-700">₱{item.price}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-14 md:py-20">
        <div className="mx-auto max-w-6xl space-y-12 px-6 md:px-10">
          {coffeeCategories.map((category) => (
            <section key={category.id} className="grid gap-6 md:grid-cols-[220px_1fr] md:gap-10">
              <div>
                <h2 className="font-main text-2xl text-stone-700">{category.title}</h2>
                {category.isNew && <span className="label mt-2 inline-block text-stone-700">New</span>}
              </div>
              <ul className="grid gap-x-10 md:grid-cols-2">
                {category.items.map((item) => (
                  <MenuRow key={item.id} item={item} price={`₱${item.price}`} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="label text-stone-700">Draft food menu</span>
              <h2 className="mt-3 font-main text-4xl font-bold text-ink md:text-5xl">
                Something for the coffee run.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ash">
              Food items and prices are draft listings pending confirmation.
              Message us for current food availability.
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            {foodGroups.map((group) => (
              <section key={group.title}>
                <h3 className="label mb-2 text-stone-700">{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <MenuRow key={item.id} item={item} price={foodPrice(item)} />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-12 text-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <span className="label text-ash-light">Drink add-ons</span>
            <div className="mt-4 flex flex-wrap gap-3">
              {coffeeAddons.map((item) => (
                <span
                  key={item.name}
                  className="inline-flex items-center gap-2 border border-white/15 px-4 py-2 text-sm text-white/85"
                >
                  <Plus size={14} /> {item.name} ₱{item.price}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm text-white/80">
            <Coffee size={18} />
            <span>Prices are in Philippine peso.</span>
          </div>
        </div>
      </section>
    </main>
  );
}
