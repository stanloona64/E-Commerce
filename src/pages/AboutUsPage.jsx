import { ArrowRight, HeartHandshake, Lightbulb, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext.jsx";

const values = [
  {
    icon: HeartHandshake,
    title: "People first",
    description:
      "We make the shopping experience friendlier, clearer, and more useful for everyone.",
  },
  {
    icon: Lightbulb,
    title: "Thoughtful choices",
    description:
      "We focus on the details that make discovering everyday favorites feel effortless.",
  },
  {
    icon: ShieldCheck,
    title: "Trust in every step",
    description:
      "Helpful service and a dependable experience are at the heart of what we do.",
  },
];

export function AboutUsPage() {
  const { t } = useLanguage();

  return (
    <main className="flex w-full flex-1 flex-col">
      <section className="flex w-full bg-slate-50">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-10 lg:px-10">
          <h1 className="text-2xl font-bold text-slate-800">{t("About Us")}</h1>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-3 text-sm font-bold"
          >
            <Link className="text-slate-800 hover:text-sky-500" to="/">
              {t("Home")}
            </Link>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span aria-current="page" className="text-slate-400">
              {t("About Us")}
            </span>
          </nav>
        </div>
      </section>

      <section className="flex w-full">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:flex-row lg:gap-16 lg:px-10 lg:py-20">
          <div className="flex w-full flex-col items-start gap-5 lg:w-1/2">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-500">
              {t("Our story")}
            </p>
            <h2 className="text-4xl font-bold leading-tight text-slate-800 sm:text-5xl">
              {t("Making everyday shopping feel better.")}
            </h2>
            <p className="text-base leading-7 text-slate-500">
              {t("Bandage is built around a simple idea: finding the things you need should be easy, inspiring, and enjoyable. We bring everyday essentials and thoughtful finds together in one welcoming place.")}
            </p>
            <p className="text-base leading-7 text-slate-500">
              {t("Our team combines careful planning with full-stack craftsmanship to create a store that puts people first, from the first browse to the final delivery.")}
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <Link
                className="flex min-h-11 items-center justify-center rounded-md bg-sky-500 px-6 text-sm font-bold text-white transition hover:bg-sky-400"
                to="/shop"
              >
                {t("Explore the shop")}
              </Link>
              <Link
                className="flex min-h-11 items-center gap-2 rounded-md border border-slate-200 px-5 text-sm font-bold text-slate-700 transition hover:border-sky-300 hover:text-sky-500"
                to="/team"
              >
                {t("Meet our team")}
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>
          <div className="relative flex min-h-[300px] w-full overflow-hidden rounded-lg bg-slate-100 sm:min-h-[420px] lg:w-1/2">
            <img
              alt="Fresh produce selected for everyday meals"
              className="absolute inset-0 h-full w-full object-cover"
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=85"
            />
            <div className="absolute inset-0 bg-slate-900/10" />
          </div>
        </div>
      </section>

      <section className="flex w-full bg-slate-50">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-500">
              {t("What matters to us")}
            </p>
            <h2 className="text-3xl font-bold text-slate-800 sm:text-4xl">
              {t("The values behind every visit")}
            </h2>
            <p className="text-base leading-7 text-slate-500">
              {t("We keep the experience simple and useful by focusing on the things that matter most.")}
            </p>
          </div>
          <div className="flex flex-wrap gap-5">
            {values.map(({ icon: Icon, title, description }) => (
              <article
                className="flex w-full flex-col items-start gap-4 rounded-lg border border-slate-100 bg-white p-6 sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.875rem)]"
                key={title}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-50 text-sky-500">
                  <Icon aria-hidden="true" size={22} />
                </span>
                <h3 className="text-lg font-bold text-slate-800">{t(title)}</h3>
                <p className="text-sm leading-6 text-slate-500">{t(description)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="flex w-full">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-5 px-5 py-14 text-center sm:px-8 sm:py-20 lg:px-10">
          <h2 className="text-3xl font-bold text-slate-800">
            {t("Get to know the team")}
          </h2>
          <p className="max-w-xl text-base leading-7 text-slate-500">
            {t("Meet the people bringing the Bandage experience to life.")}
          </p>
          <Link
            className="mt-2 flex min-h-11 items-center gap-2 rounded-md bg-sky-500 px-6 text-sm font-bold text-white transition hover:bg-sky-400"
            to="/team"
          >
            {t("Meet our team")}
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
