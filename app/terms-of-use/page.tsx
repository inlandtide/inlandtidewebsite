import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../components/SiteChrome";
import { breadcrumbSchema, indexableRobots, siteUrl } from "../data/seo";
import JsonLd from "../components/JsonLd";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Website and customer care text messaging terms for Moulding Saint Louis.",
  alternates: { canonical: "/terms-of-use" },
  robots: indexableRobots,
  openGraph: {
    title: "Terms of Use | Moulding Saint Louis",
    description: "Website and customer care text messaging terms for Moulding Saint Louis.",
    url: `${siteUrl}/terms-of-use`,
    siteName: "Moulding Saint Louis",
  },
};

const sections = [
  { heading: "Use of this website", body: "CKC Manufacturing, Inc., doing business as Moulding Saint Louis, operates mouldingstl.com. By using the website, you agree to these Terms of Use. If you do not agree, please do not use the website." },
  { heading: "Website content", body: "Text, photographs, project images, logos and other content on this website belong to Moulding Saint Louis or its licensors and may not be copied or used without permission." },
  { heading: "Quotes and projects", body: "Information on this website is general and is not an offer or quote. Project pricing, scope and terms are established in a written quote, proposal or contract, which controls." },
  { heading: "External links", body: "This website may link to sites operated by other parties. Moulding Saint Louis is not responsible for their content or privacy practices." },
  { heading: "Disclaimer and limitation of liability", body: "To the extent permitted by law, the website is provided as is and without warranties, and Moulding Saint Louis is not liable for indirect or consequential damages arising from use of this website." },
];

export default function TermsOfUsePage() {
  return (
    <PageShell>
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: siteUrl }, { name: "Terms of Use", url: `${siteUrl}/terms-of-use` }])} />
      <main className="bg-[#FEFAF1]">
        <section className="bg-[#081828] py-20 text-[#FEFAF1]">
          <div className="container-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.42em] text-[#B4904E]">Legal</p>
            <h1 className="mt-5 font-heading text-6xl font-semibold leading-[0.92] text-balance sm:text-7xl">Terms of Use</h1>
            <p className="mt-6 text-lg text-[#FEFAF1]/65">Last updated: December 29, 2026</p>
          </div>
        </section>
        <section className="py-20">
          <div className="container-xl">
            <div className="mx-auto max-w-3xl">
              {sections.map(({ heading, body }) => (
                <section key={heading} className="mb-12">
                  <h2 className="font-heading text-3xl font-semibold text-[#081828] sm:text-4xl">{heading}</h2>
                  <div className="mt-1 h-px w-12 bg-[#B4904E]" />
                  <p className="mt-5 text-lg leading-8 text-[#2E404E]">{body}</p>
                </section>
              ))}
              <section id="sms-terms">
                <h2 className="font-heading text-3xl font-semibold text-[#081828] sm:text-4xl">Text Messaging Terms</h2>
                <div className="mt-1 h-px w-12 bg-[#B4904E]" />
                <div className="mt-5 space-y-5 text-lg leading-8 text-[#2E404E]">
                  <p>By opting in to receive customer care text messages from Moulding Saint Louis, you agree to these Text Messaging Terms and our <Link href="/privacy-policy" className="underline underline-offset-4">Privacy Policy</Link>.</p>
                  <p><strong>Program description.</strong> Once carrier activation is complete, Moulding Saint Louis sends customer care messages about requested quotes, consultations, project scheduling, installations, schedule changes and customer service. We do not send marketing or promotional messages through this program.</p>
                  <p><strong>How to opt in.</strong> Check the optional SMS consent box on our <Link href="/contact" className="underline underline-offset-4">contact form</Link>, text JOIN or send us a question at (314) 818-0815, or give permission by phone after a Moulding Saint Louis team member reads the disclosure. Consent is not a condition of purchase. By opting in, you confirm you are the subscriber or authorized user of the mobile number.</p>
                  <p><strong>Frequency and cost.</strong> Message frequency varies based on your project activity. Message and data rates may apply.</p>
                  <p><strong>How to opt out.</strong> Reply STOP, STOPALL, UNSUBSCRIBE, OPTOUT, CANCEL, END, REVOKE or QUIT any time, or tell us by phone or through our contact page. We honor opt-outs promptly and within ten business days. After one confirmation message, no further texts will be sent unless you opt in again or reply START.</p>
                  <p><strong>Help.</strong> Reply HELP, call <a className="underline underline-offset-4" href="tel:+13148180815">(314) 818-0815</a>, or use our <Link href="/contact" className="underline underline-offset-4">contact page</Link>.</p>
                  <p><strong>Carrier disclaimer.</strong> Mobile carriers are not liable for delayed or undelivered messages.</p>
                  <p><strong>Changing your number.</strong> If you change or give up your mobile number, reply STOP from that number or let us know so we can remove it.</p>
                  <p><strong>Changes.</strong> Moulding Saint Louis may change or end this program. Changes will be posted on this page.</p>
                </div>
              </section>
              <section className="mt-12">
                <h2 className="font-heading text-3xl font-semibold text-[#081828] sm:text-4xl">Contact Us</h2>
                <div className="mt-1 h-px w-12 bg-[#B4904E]" />
                <p className="mt-5 text-lg leading-8 text-[#2E404E]">CKC Manufacturing, Inc., doing business as Moulding Saint Louis, 1750 Salzman Ave, St. Louis, MO 63133. Call (314) 818-0815 or use our <Link href="/contact" className="underline underline-offset-4">contact page</Link>.</p>
              </section>
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
