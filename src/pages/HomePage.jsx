import { ArrowRight, Star } from "lucide-react";
import { HeroSlider } from "../components/HeroSlider.jsx";
import { ProductCard } from "../components/ProductCard.jsx";
import { products } from "../data/products.js";

const categories = [
  {
    eyebrow: "Your space",
    title: "Unique Life",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85",
  },
  {
    eyebrow: "Ends today",
    title: "Elements Style",
    image:
      "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?auto=format&fit=crop&w=900&q=85",
  },
  {
    eyebrow: "Ends today",
    title: "Fresh Favorites",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
  },
];

const posts = [
  {
    category: "Google",
    title: "Loudest à la Madison #1 (L'integral)",
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85",
  },
  {
    category: "Trending",
    title: "The little things that make a house a home",
    image:
      "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&w=900&q=85",
  },
  {
    category: "News",
    title: "A brighter, more colorful kind of everyday",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85",
  },
];

function CategoryCard({ category }) {
  return (
    <a
      className="relative flex min-h-52 w-full items-center overflow-hidden bg-slate-100 p-6 sm:w-[calc(50%-0.625rem)] sm:min-h-60 lg:w-[calc(33.333%-0.875rem)]"
      href="#products"
    >
      <img
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
        src={category.image}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 to-transparent" />
      <div className="relative flex max-w-36 flex-col items-start gap-3">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          {category.eyebrow}
        </p>
        <h3 className="text-2xl font-bold text-slate-800">{category.title}</h3>
        <span className="text-xs font-semibold text-slate-700">Explore Items</span>
      </div>
    </a>
  );
}

function BestsellerSection({
  imageSide,
  id,
  items = products,
  fourColumns = false,
}) {
  const imageOnRight = imageSide === "right";

  return (
    <section className="flex w-full" id={id}>
      <div
        className={`mx-auto flex w-full max-w-[1200px] flex-col gap-8 px-5 py-14 sm:px-8 lg:px-10 lg:py-20 ${
          imageOnRight ? "lg:flex-row-reverse" : "lg:flex-row"
        }`}
      >
        {!fourColumns && (
          <aside className="relative flex min-h-[300px] overflow-hidden bg-sky-100 sm:min-h-[360px] lg:w-[30%]">
            <img
              alt="A colorful selection of fresh market ingredients"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85"
            />
            <div className="relative flex flex-col gap-2 p-6 text-slate-800">
              <h2 className="text-sm font-bold uppercase tracking-wider">Furniture</h2>
              <p className="text-xs">5 Items</p>
            </div>
          </aside>
        )}

        <div className={`flex flex-1 flex-col ${fourColumns ? "gap-5" : "gap-8"}`}>
          <div className={`flex flex-col gap-5 ${fourColumns ? "" : "border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between"}`}>
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-800">
              Bestseller Products
            </h2>
            {!fourColumns && <div className="flex flex-wrap gap-5 text-sm font-medium">
              <a className="text-sky-500" href="#products">Men</a>
              <a className="text-slate-600 hover:text-sky-500" href="#products">Women</a>
              <a className="text-slate-600 hover:text-sky-500" href="#products">Accessories</a>
            </div>}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-10 sm:gap-x-6">
            {items.map((product) => (
              <div
                className={
                  fourColumns
                    ? "w-[calc(50%-0.5rem)] sm:w-[calc(25%-1.125rem)]"
                    : "w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-1rem)]"
                }
                key={product.name}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PopularFeature({ imageSide, image }) {
  const imageOnRight = imageSide === "right";

  return (
    <section className="flex w-full">
      <div
        className={`mx-auto flex w-full max-w-[1200px] flex-col px-5 py-12 sm:px-8 sm:py-16 lg:px-10 ${
          imageOnRight ? "lg:flex-row" : "lg:flex-row-reverse"
        }`}
      >
        <div className="flex flex-col items-center justify-center gap-6 bg-slate-50 px-6 py-10 text-center sm:px-12 lg:w-2/5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-500">
            Editor&apos;s choice
          </p>
          <h2 className="text-3xl font-bold uppercase text-slate-800">
            Most Popular
          </h2>
          <p className="max-w-sm text-sm leading-6 text-slate-500">
            We focus on ergonomics and meeting you where you work. It&apos;s only a
            keystroke away.
          </p>
          <img
            alt="A colorful snack mix"
            className="aspect-[4/3] w-full max-w-sm object-cover"
            loading="lazy"
            src={image}
          />
          <div className="flex flex-col items-center gap-2">
            <h3 className="font-bold text-slate-800">English Department</h3>
            <p className="text-sm text-slate-500">15 Sales</p>
            <p className="flex gap-2 text-sm font-bold">
              <span className="text-slate-400">16,48 ₺</span>
              <span className="text-emerald-600">6,48 ₺</span>
            </p>
            <div aria-label="Available in four colors" className="mt-1 flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-sky-500" />
              <span className="h-3 w-3 rounded-full bg-emerald-500" />
              <span className="h-3 w-3 rounded-full bg-orange-500" />
              <span className="h-3 w-3 rounded-full bg-slate-800" />
            </div>
          </div>
        </div>
        <div className="flex min-h-[360px] flex-1 overflow-hidden bg-amber-100 sm:min-h-[480px]">
          <img
            alt="A fresh meal made with seasonal ingredients"
            className="h-full min-h-[360px] w-full object-cover sm:min-h-[480px]"
            loading="lazy"
            src={imageOnRight
              ? "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?auto=format&fit=crop&w=1400&q=85"
              : "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1400&q=85"}
          />
        </div>
      </div>
    </section>
  );
}

function BlogCard({ post }) {
  return (
    <article className="flex flex-col border border-slate-100 bg-white shadow-sm">
      <div className="relative flex aspect-[1.4] overflow-hidden">
        <img
          alt=""
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
          loading="lazy"
          src={post.image}
        />
        <span className="absolute left-4 top-4 rounded bg-rose-500 px-3 py-1 text-xs font-bold uppercase text-white">
          New
        </span>
      </div>
      <div className="flex flex-1 flex-col items-start gap-3 p-5">
        <div className="flex gap-3 text-xs text-slate-500">
          <span className="text-sky-500">{post.category}</span>
          <span>Trending</span>
          <span>New</span>
        </div>
        <h3 className="text-lg font-medium leading-6 text-slate-800">
          {post.title}
        </h3>
        <p className="text-sm leading-6 text-slate-500">
          We focus on ergonomics and meeting you where you work. It&apos;s only a
          keystroke away.
        </p>
        <div className="mt-auto flex w-full items-center justify-between pt-2 text-xs text-slate-500">
          <span>22 April 2025</span>
          <span>10 comments</span>
        </div>
        <a
          className="flex items-center gap-1 pt-1 text-sm font-bold text-slate-800 transition hover:text-sky-500"
          href="#journal"
        >
          Learn More
          <ArrowRight aria-hidden="true" className="text-sky-500" size={16} />
        </a>
      </div>
    </article>
  );
}

export function HomePage() {
  return (
    <main className="flex w-full flex-col">
      <HeroSlider />

      <section
        aria-label="Featured categories"
        className="flex w-full bg-slate-50"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-wrap gap-5 px-5 py-10 sm:px-8 lg:px-10">
          {categories.map((category) => (
            <CategoryCard category={category} key={category.title} />
          ))}
        </div>
      </section>

      <BestsellerSection
        id="products"
        imageSide="left"
      />
      <PopularFeature
        image="https://images.unsplash.com/photo-1599599810694-b5ac4ddf2de0?auto=format&fit=crop&w=900&q=85"
        imageSide="left"
      />
      <PopularFeature
        image="https://images.unsplash.com/photo-1599599810694-b5ac4ddf2de0?auto=format&fit=crop&w=900&q=85"
        imageSide="right"
      />

      <BestsellerSection
        fourColumns
        items={products.slice(0, 4)}
      />

      <section aria-label="Trusted brands" className="flex w-full bg-slate-50">
        <div className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-center gap-x-12 gap-y-7 px-6 py-10 text-2xl font-bold text-slate-400 sm:justify-between sm:px-10 sm:py-14">
          <span>Hooli</span>
          <span>lyft</span>
          <span className="italic">Leaf</span>
          <span className="tracking-tight">stripe</span>
          <span className="font-medium">aws</span>
          <span className="flex items-center gap-1">
            <Star aria-hidden="true" className="fill-current" size={22} />
            reddit
          </span>
        </div>
      </section>

      <section className="flex w-full" id="journal">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="mb-9 flex flex-col items-center gap-3 text-center">
            <p className="text-xs font-semibold text-sky-500">Practice Advice</p>
            <h2 className="text-3xl font-bold text-slate-800">Featured Posts</h2>
            <p className="max-w-lg text-sm leading-6 text-slate-500">
              Discover fresh ideas, thoughtful finds, and inspiration for every day.
            </p>
          </div>
          <div className="flex flex-wrap gap-6">
            {posts.map((post) => (
              <div
                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                key={post.title}
              >
                <BlogCard post={post} />
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
