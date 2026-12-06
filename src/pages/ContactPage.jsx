import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext.jsx";

const contactOptions = [
  {
    icon: Phone,
    title: "Call Us",
    details: ["+1 (480) 555-0103", "+1 (480) 555-0199"],
    href: "tel:+14805550103",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    details: ["4517 Washington Ave.", "Manchester, Kentucky 39495"],
    href: "https://maps.google.com/?q=4517+Washington+Ave",
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["hello@bandage.example", "We usually reply within a day"],
    href: "mailto:hello@bandage.example",
  },
];

export function ContactPage() {
  const { t } = useLanguage();

  return (
    <main className="flex w-full flex-1 flex-col">
      <section className="flex w-full bg-slate-50">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-10 lg:px-10">
          <h1 className="text-2xl font-bold text-slate-800">{t("Contact")}</h1>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-3 text-sm font-bold"
          >
            <Link className="text-slate-800 hover:text-sky-500" to="/">
              {t("Home")}
            </Link>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span aria-current="page" className="text-slate-400">
              {t("Contact")}
            </span>
          </nav>
        </div>
      </section>

      <section className="flex w-full">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:flex-row lg:gap-16 lg:px-10 lg:py-20">
          <div className="flex w-full flex-col gap-6 lg:w-2/5">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-500">
              {t("Get in touch")}
            </p>
            <h2 className="text-4xl font-bold leading-tight text-slate-800 sm:text-5xl">
              {t("We'd love to hear from you.")}
            </h2>
            <p className="max-w-lg text-base leading-7 text-slate-500">
              {t("Questions about an order or need a hand finding something? Our friendly team is ready to help.")}
            </p>

            <div className="flex flex-col gap-5 pt-2">
              {contactOptions.map(({ icon: Icon, title, details, href }) => (
                <a
                  className="flex items-start gap-4 rounded-lg border border-slate-100 p-4 transition hover:border-sky-200"
                  href={href}
                  key={title}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  target={href.startsWith("http") ? "_blank" : undefined}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sky-50 text-sky-500">
                    <Icon aria-hidden="true" size={20} />
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="font-bold text-slate-800">{t(title)}</span>
                    {details.map((detail) => (
                      <span className="text-sm text-slate-500" key={detail}>
                        {t(detail)}
                      </span>
                    ))}
                  </span>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-5 pt-2 text-sky-500">
              <span className="text-sm font-bold text-slate-700">{t("Follow us")}</span>
              <a aria-label="Facebook" href="#contact-social">
                <Facebook aria-hidden="true" size={19} />
              </a>
              <a aria-label="Instagram" href="#contact-social">
                <Instagram aria-hidden="true" size={19} />
              </a>
              <a aria-label="Twitter" href="#contact-social">
                <Twitter aria-hidden="true" size={19} />
              </a>
            </div>
          </div>

          <div className="flex w-full flex-col gap-6 rounded-xl bg-slate-50 p-5 sm:p-8 lg:w-3/5 lg:p-10">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-bold text-slate-800">{t("Send us a message")}</h2>
              <p className="text-sm leading-6 text-slate-500">
                {t("Fill out the form and your email app will open with your message ready to send.")}
              </p>
            </div>

            <form
              action="mailto:hello@bandage.example"
              className="flex flex-col gap-5"
              encType="text/plain"
              method="post"
            >
              <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
                {t("Your name")}
                <input
                  autoComplete="name"
                  className="h-12 w-full rounded-md border border-slate-200 bg-white px-4 font-normal outline-none transition placeholder:text-slate-400 focus:border-sky-400"
                  name="Name"
                  placeholder={t("Enter your name")}
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
                {t("Email address")}
                <input
                  autoComplete="email"
                  className="h-12 w-full rounded-md border border-slate-200 bg-white px-4 font-normal outline-none transition placeholder:text-slate-400 focus:border-sky-400"
                  name="Email"
                  placeholder="you@example.com"
                  required
                  type="email"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
                {t("Subject")}
                <input
                  className="h-12 w-full rounded-md border border-slate-200 bg-white px-4 font-normal outline-none transition placeholder:text-slate-400 focus:border-sky-400"
                  name="Subject"
                  placeholder={t("How can we help?")}
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
                {t("Message")}
                <textarea
                  className="min-h-36 w-full resize-y rounded-md border border-slate-200 bg-white p-4 font-normal outline-none transition placeholder:text-slate-400 focus:border-sky-400"
                  name="Message"
                  placeholder={t("Write your message here...")}
                  required
                  rows={5}
                />
              </label>
              <button
                className="flex min-h-12 w-full items-center justify-center rounded-md bg-sky-500 px-6 text-sm font-bold text-white transition hover:bg-sky-400 sm:w-fit"
                type="submit"
              >
                {t("Send message")}
              </button>
            </form>
          </div>
        </div>
      </section>

      <section
        aria-label="Store location"
        className="flex w-full bg-slate-50"
        id="contact-social"
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-3 px-5 py-12 text-center sm:px-8 sm:py-16 lg:px-10">
          <MapPin aria-hidden="true" className="text-sky-500" size={28} />
          <h2 className="text-2xl font-bold text-slate-800">{t("Come say hello")}</h2>
          <p className="text-sm text-slate-500">
            4517 Washington Ave., Manchester, Kentucky 39495
          </p>
          <a
            className="mt-2 text-sm font-bold text-sky-500 hover:text-slate-800"
            href="https://maps.google.com/?q=4517+Washington+Ave"
            rel="noreferrer"
            target="_blank"
          >
            {t("Get directions")}
          </a>
        </div>
      </section>
    </main>
  );
}
