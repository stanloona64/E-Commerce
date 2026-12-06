import { useEffect, useState } from "react";
import { ArrowRight, CalendarDays, LoaderCircle, MessageSquare } from "lucide-react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { HeroSlider } from "../components/HeroSlider.jsx";
import { ProductCard } from "../components/ProductCard.jsx";
import { SummerSlider } from "../components/SummerSlider.jsx";
import { fetchProducts } from "../store/thunks.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { fetchFakeStoreProducts } from "../utils/fakeStoreProducts.js";

const editorCategories = [
  {
    name: "Men",
    gender: "erkek",
    image:
      "https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=1000&q=85",
    className: "lg:col-span-2 lg:row-span-2",
  },
  {
    name: "Women",
    gender: "kadin",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=85",
    className: "lg:row-span-2",
  },
  {
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=85",
    className: "",
  },
  {
    name: "Kids",
    image:
      "https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&w=800&q=85",
    className: "",
  },
];

const posts = [
  {
    category: "Google",
    title: "Loudest à la Madison #1 (L'integral)",
    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=900&q=85",
  },
  {
    category: "Trending",
    title: "A colorful city guide for your next weekend",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85",
  },
  {
    category: "News",
    title: "Bright ideas to bring more color into every day",
    image:
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=900&q=85",
  },
];

function EditorCategory({ category }) {
  const { t } = useLanguage();

  return (
    <Link
      className={`group relative flex min-h-56 items-end overflow-hidden bg-slate-100 p-5 sm:min-h-72 lg:min-h-0 ${category.className}`}
      to={category.gender ? `/shop/${category.gender}` : "/shop"}
    >
      <img
        alt=""
        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
        loading="lazy"
        src={category.image}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
      <span className="relative bg-white px-7 py-3 text-xs font-bold uppercase text-slate-800">
        {t(category.name)}
      </span>
    </Link>
  );
}

function HomeProductSection() {
  const dispatch = useDispatch();
  const { t } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [products, setProducts] = useState([]);

  async function loadProducts() {
    setLoading(true);
    setLoadError(false);
    try {
      const results = await Promise.allSettled([
        dispatch(fetchProducts({ limit: 8, offset: 0, sort: "sell_count:desc" })),
        Promise.all([
          fetchFakeStoreProducts("erkek"),
          fetchFakeStoreProducts("kadin"),
        ]).then((groups) => groups.flat()),
      ]);
      const availableProducts = results.flatMap((result, index) => {
        if (result.status === "fulfilled") return result.value;
        console.error(
          index === 0
            ? "Could not load catalog API products."
            : "Could not load Fake Store products.",
          result.reason,
        );
        return [];
      }).flat();
      if (availableProducts.length === 0) {
        throw new Error("Could not load products from either catalog.");
      }

      setProducts(availableProducts.slice(0, 8));
    } catch (error) {
      console.error("Could not load featured Fake Store products.", error);
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <section aria-labelledby="bestseller-title" id="products" className="w-full">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="mb-10 text-center">
          <p className="text-sm text-slate-500">{t("Featured Products")}</p>
          <h2
            className="mt-2 text-xl font-bold uppercase text-slate-800"
            id="bestseller-title"
          >
            {t("Bestseller Products")}
          </h2>
          <p className="mt-2 text-xs text-slate-500">
            {t("Problems trying to resolve the conflict between")}
          </p>
        </div>
        {loading ? (
          <div className="flex min-h-64 items-center justify-center text-sky-500" role="status">
            <LoaderCircle aria-hidden="true" className="animate-spin" size={36} />
            <span className="sr-only">{t("Loading products")}</span>
          </div>
        ) : loadError ? (
          <div className="flex min-h-64 flex-col items-center justify-center gap-4 text-center">
            <p className="text-sm font-semibold text-rose-600">
              {t("Products could not be loaded.")}
            </p>
            <button
              className="rounded-md bg-sky-500 px-5 py-2.5 text-sm font-bold text-white"
              onClick={loadProducts}
              type="button"
            >
              {t("Retry")}
            </button>
          </div>
        ) : products.length === 0 ? (
          <p className="py-16 text-center text-sm text-slate-500">
            {t("No products available.")}
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-12">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
        <Link
          className="mx-auto mt-12 rounded-md border border-sky-500 px-8 py-3 text-sm font-bold uppercase text-sky-500 transition hover:bg-sky-500 hover:text-white"
          to="/shop"
        >
          {t("View all products")}
        </Link>
      </div>
    </section>
  );
}

function BlogCard({ post }) {
  const { t } = useLanguage();
  return (
    <article className="flex flex-col border border-slate-100 bg-white shadow-sm">
      <div className="relative aspect-[1.4] overflow-hidden">
        <img
          alt=""
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
          loading="lazy"
          src={post.image}
        />
        <span className="absolute left-4 top-4 rounded bg-rose-500 px-3 py-1 text-xs font-bold uppercase text-white">
          {t("New")}
        </span>
      </div>
      <div className="flex flex-1 flex-col items-start gap-3 p-5">
        <div className="flex gap-3 text-xs text-slate-500">
          <span className="text-sky-500">{t(post.category)}</span>
          <span>{t("Trending")}</span>
          <span>{t("New")}</span>
        </div>
        <h3 className="text-lg font-medium leading-6 text-slate-800">
          {post.title}
        </h3>
        <p className="text-sm leading-6 text-slate-500">
          {t("We focus on ergonomics and meeting you where you work. It's only a keystroke away.")}
        </p>
        <div className="mt-auto flex w-full items-center justify-between pt-2 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <CalendarDays aria-hidden="true" className="text-sky-500" size={14} />
            {t("22 April 2025")}
          </span>
          <span className="flex items-center gap-1.5">
            <MessageSquare aria-hidden="true" className="text-emerald-500" size={14} />
            {t("10 comments")}
          </span>
        </div>
        <a
          className="flex items-center gap-1 pt-1 text-sm font-bold text-slate-800 transition hover:text-sky-500"
          href="#journal"
        >
          {t("Learn More")}
          <ArrowRight aria-hidden="true" className="text-sky-500" size={16} />
        </a>
      </div>
    </article>
  );
}

export function HomePage() {
  const { t } = useLanguage();

  return (
    <main className="flex w-full flex-col">
      <HeroSlider />

      <section aria-labelledby="editors-pick-title" className="w-full bg-slate-50">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
          <div className="mb-8 text-center">
            <h2
              className="text-sm font-bold uppercase tracking-wide text-slate-800"
              id="editors-pick-title"
            >
              {t("Editor's Pick")}
            </h2>
            <p className="mt-2 text-xs text-slate-500">
              {t("Problems trying to resolve the conflict between")}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:h-[500px] lg:grid-cols-4 lg:grid-rows-2">
            {editorCategories.map((category) => (
              <EditorCategory category={category} key={category.name} />
            ))}
          </div>
        </div>
      </section>

      <HomeProductSection />

      <SummerSlider />

      <section aria-label="Collection story" className="w-full">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:flex-row lg:gap-14 lg:px-10">
          <img
            alt="A couple enjoying a cozy day together"
            className="aspect-[4/3] w-full object-cover sm:max-w-2xl lg:w-1/2"
            loading="lazy"
            src="https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1200&q=85"
          />
          <div className="flex max-w-md flex-col items-start">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
              {t("Summer 2025")}
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-800">
              {t("Part of the Neural Universe")}
            </h2>
            <p className="mt-5 text-sm leading-6 text-slate-500">
              {t("We know how large objects will act, but things on a small scale.")}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                className="rounded-md bg-emerald-500 px-7 py-3 text-xs font-bold uppercase text-white transition hover:bg-emerald-400"
                to="/shop"
              >
                {t("Buy now")}
              </Link>
              <Link
                className="rounded-md border border-emerald-500 px-7 py-3 text-xs font-bold uppercase text-emerald-600 transition hover:bg-emerald-500 hover:text-white"
                to="/about"
              >
                {t("Read more")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full" id="journal">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="mb-9 flex flex-col items-center gap-3 text-center">
            <p className="text-xs font-bold text-sky-500">{t("Practice Advice")}</p>
            <h2 className="text-3xl font-bold text-slate-800">{t("Featured Posts")}</h2>
            <p className="max-w-lg text-sm leading-6 text-slate-500">
              {t("Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics")}
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.title} post={post} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
