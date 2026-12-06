import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext.jsx";

const teamMembers = [
  {
    name: "Gökhan Özdemir",
    role: "Project Manager",
    image:
      "https://i.ibb.co/M5BnJPmP/g-khan.jpg",
    bio: "Keeps the team aligned and turns ideas into thoughtful experiences.",
  },
  {
    name: "Beyza Önal",
    role: "Full Stack Developer",
    image:
      "https://i.ibb.co/KjbMvcHT/beyzaonal.png",
    bio: "Builds polished, reliable experiences from the interface to the server.",
  },
];

function TeamMemberCard({ member }) {
  const { t } = useLanguage();

  return (
    <article className="flex w-full flex-col overflow-hidden rounded-lg border border-slate-100 bg-white text-center shadow-sm sm:w-[calc(50%-0.75rem)]">
      <div className="flex aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          alt={member.name}
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
          loading="lazy"
          src={member.image}
        />
      </div>
      <div className="flex flex-col items-center gap-3 px-5 py-6">
        <h2 className="text-xl font-bold text-slate-800">{member.name}</h2>
        <p className="text-sm font-bold text-sky-500">{t(member.role)}</p>
        <p className="max-w-sm text-sm leading-6 text-slate-500">{t(member.bio)}</p>
        <div className="flex items-center gap-5 pt-1 text-sky-500">
          <a aria-label={`${member.name} on Facebook`} href="#team-social">
            <Facebook aria-hidden="true" size={18} />
          </a>
          <a aria-label={`${member.name} on Instagram`} href="#team-social">
            <Instagram aria-hidden="true" size={18} />
          </a>
          <a aria-label={`${member.name} on Twitter`} href="#team-social">
            <Twitter aria-hidden="true" size={18} />
          </a>
          <a aria-label={`${member.name} on LinkedIn`} href="#team-social">
            <Linkedin aria-hidden="true" size={18} />
          </a>
        </div>
      </div>
    </article>
  );
}

export function TeamPage() {
  const { t } = useLanguage();

  return (
    <main className="flex w-full flex-1 flex-col">
      <section className="flex w-full bg-slate-50">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-10 lg:px-10">
          <h1 className="text-2xl font-bold text-slate-800">{t("Our Team")}</h1>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-3 text-sm font-bold"
          >
            <Link className="text-slate-800 hover:text-sky-500" to="/">
              {t("Home")}
            </Link>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span aria-current="page" className="text-slate-400">
              {t("Team")}
            </span>
          </nav>
        </div>
      </section>

      <section className="flex w-full">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="flex max-w-2xl flex-col items-center gap-4 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-500">
              {t("Meet the people behind Bandage")}
            </p>
            <h2 className="text-3xl font-bold text-slate-800 sm:text-4xl">
              {t("A small team with big ideas")}
            </h2>
            <p className="text-base leading-7 text-slate-500">
              {t("We bring thoughtful planning and full-stack craftsmanship together to make shopping feel simple.")}
            </p>
          </div>

          <div className="flex w-full flex-wrap justify-center gap-6">
            {teamMembers.map((member) => (
              <TeamMemberCard key={member.name} member={member} />
            ))}
          </div>

          <div
            className="flex flex-col items-center gap-4 pt-4 text-center"
            id="team-social"
          >
            <h2 className="text-2xl font-bold text-slate-800">
              {t("Want to work with us?")}
            </h2>
            <p className="max-w-lg text-sm leading-6 text-slate-500">
              {t("We're always happy to hear from people who care about building useful, welcoming experiences.")}
            </p>
            <Link
              className="mt-2 flex min-h-11 items-center justify-center rounded-md bg-sky-500 px-6 text-sm font-bold text-white transition hover:bg-sky-400"
              to="/contact"
            >
              {t("Get in touch")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
