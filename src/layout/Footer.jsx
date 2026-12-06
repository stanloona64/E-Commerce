import { Facebook, Instagram, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext.jsx";

const footerGroups = [
  { title: "Company Info", links: ["About Us", "Careers", "We are hiring", "Blog"] },
  { title: "Legal", links: ["About Us", "Carrier", "Terms & Conditions", "Privacy Policy"] },
  { title: "Features", links: ["Business Marketing", "User Analytics", "Live Chat", "Unlimited Support"] },
  { title: "Resources", links: ["iOS & Android", "Watch a Demo", "Customers", "API"] },
];

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="flex w-full bg-white text-slate-800" id="contact">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col px-6 py-12 sm:px-10">
        <div className="flex flex-col gap-6 border-b border-slate-200 bg-slate-50 py-6 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-xl font-bold">Bandage</h2>
          <div className="flex items-center gap-5 text-sky-500">
            <a aria-label="Facebook" href="#contact">
              <Facebook aria-hidden="true" size={18} />
            </a>
            <a aria-label="Instagram" href="#contact">
              <Instagram aria-hidden="true" size={18} />
            </a>
            <a aria-label="Twitter" href="#contact">
              <Twitter aria-hidden="true" size={18} />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-9 py-10 sm:flex-row sm:flex-wrap sm:justify-between lg:flex-nowrap">
          {footerGroups.map((group) => (
            <div className="flex flex-col gap-4" key={group.title}>
              <h3 className="font-bold">{t(group.title)}</h3>
              <div className="flex flex-col gap-3">
                {group.links.map((link, index) => (
                  <a
                    className="text-sm text-slate-500 transition hover:text-sky-500"
                    href="#about"
                    key={`${link}-${index}`}
                  >
                    {t(link)}
                  </a>
                ))}
              </div>
            </div>
          ))}
          <div className="flex flex-col gap-4">
            <h3 className="font-bold">{t("Get In Touch")}</h3>
            <a className="flex items-center gap-3 text-sm text-slate-500" href="tel:+18005550103">
              <Phone aria-hidden="true" size={17} />
              (480) 555-0103
            </a>
            <p className="flex items-center gap-3 text-sm text-slate-500">
              <MapPin aria-hidden="true" size={17} />
              4517 Washington Ave.
            </p>
            <a className="flex items-center gap-3 text-sm text-slate-500" href="mailto:hello@bandage.example">
              <Mail aria-hidden="true" size={17} />
              hello@bandage.example
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-slate-200 bg-slate-50 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            {t("Made With Love By Bandage All Right Reserved")}
          </p>
        </div>
      </div>
    </footer>
  );
}
