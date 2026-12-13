import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Footer } from "@/components/sections/CtaBand";
import { contact } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Contact — Dolf Technologies",
  description: "Email info@dolftech.com or call +966 13 882 9411.",
};

export default function Page() {
  return (
    <>
      <main id="main">
        <Hero
          kicker="Contact"
          title={["Start with", "the challenge."]}
          lead="Tell us what you want to build or change. We will tell you how we would approach it."
        />
        <section className="sec tone-white">
          <div className="w">
            <ul className="contact-list">
              <li data-rise>
                <span>Email</span>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li data-rise>
                <span>Phone</span>
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>
                  {contact.phone}
                </a>
              </li>
              <li data-rise>
                <span>WhatsApp</span>
                <a href={contact.whatsapp.href} rel="noopener noreferrer">
                  {contact.whatsapp.label}
                </a>
              </li>
              <li data-rise>
                <span>Office</span>
                <p>{contact.place}</p>
              </li>
              <li data-rise>
                <span>Hours</span>
                <p>{contact.hours}</p>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <div className="tone-gulf">
        <Footer />
      </div>
    </>
  );
}
