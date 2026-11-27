import { Facebook, Instagram, Mail, MapPin, Phone, Twitter } from "lucide-react";

const footerGroups = [
  { title: "Company Info", links: ["About Us", "Careers", "We are hiring", "Blog"] },
  { title: "Legal", links: ["About Us", "Carrier", "Terms & Conditions", "Privacy Policy"] },
  { title: "Features", links: ["Business Marketing", "User Analytics", "Live Chat", "Unlimited Support"] },
  { title: "Resources", links: ["iOS & Android", "Watch a Demo", "Customers", "API"] },
];

export function Footer() {
  return (
    <footer className="flex w-full bg-slate-800 text-white" id="contact">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col px-6 py-12 sm:px-10">
        <div className="flex flex-col gap-6 border-b border-white/15 pb-9 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-bold">Consulting Agency For Your Business</h2>
            <p className="text-sm text-white/70">The quick fox jumps over the lazy dog</p>
          </div>
          <a
            className="flex w-fit items-center justify-center rounded-md bg-sky-500 px-7 py-3 text-sm font-bold text-white transition hover:bg-sky-400"
            href="mailto:hello@bandage.example"
          >
            Contact Us
          </a>
        </div>

        <div className="flex flex-col gap-9 py-10 sm:flex-row sm:flex-wrap sm:justify-between lg:flex-nowrap">
          {footerGroups.map((group) => (
            <div className="flex flex-col gap-4" key={group.title}>
              <h3 className="font-bold">{group.title}</h3>
              <div className="flex flex-col gap-3">
                {group.links.map((link, index) => (
                  <a
                    className="text-sm text-white/75 transition hover:text-sky-300"
                    href="#about"
                    key={`${link}-${index}`}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
          <div className="flex flex-col gap-4">
            <h3 className="font-bold">Get In Touch</h3>
            <a className="flex items-center gap-3 text-sm text-white/75" href="tel:+18005550103">
              <Phone aria-hidden="true" size={17} />
              (480) 555-0103
            </a>
            <p className="flex items-center gap-3 text-sm text-white/75">
              <MapPin aria-hidden="true" size={17} />
              4517 Washington Ave.
            </p>
            <a className="flex items-center gap-3 text-sm text-white/75" href="mailto:hello@bandage.example">
              <Mail aria-hidden="true" size={17} />
              hello@bandage.example
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/70">
            Made With Love By Bandage All Right Reserved
          </p>
          <div className="flex items-center gap-5 text-sky-400">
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
      </div>
    </footer>
  );
}
