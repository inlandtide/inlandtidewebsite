import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../components/SiteChrome";
import { breadcrumbSchema, indexableRobots, siteUrl } from "../data/seo";
import JsonLd from "../components/JsonLd";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Moulding Saint Louis. Learn how we collect, use, and protect your personal information when you visit mouldingstl.com.",
  alternates: { canonical: "/privacy-policy" },
  robots: indexableRobots,
  openGraph: {
    title: "Privacy Policy | Moulding Saint Louis",
    description: "Learn how Moulding Saint Louis collects, uses, and protects your personal information.",
    url: `${siteUrl}/privacy-policy`,
    siteName: "Moulding Saint Louis",
  },
};

const lastUpdated = "December 29, 2026";

const sections = [
  {
    heading: "Information We Collect and How We Use It",
    body: "When you interact with our website — for example, by submitting a contact or consultation request — we may ask you to provide certain personal information including, but not limited to, your name, phone number, email address, and project details. We use this information to respond to your inquiry. We also record available referral and campaign information with your inquiry to understand which marketing sources generate requests. We do not sell, rent, or trade your personal information to third parties.",
  },
  {
    heading: "Analytics and Tracking",
    body: null,
    custom: "analytics",
  },
  {
    heading: "Log Data",
    body: "Like most websites, our hosting infrastructure automatically collects certain log data whenever you visit mouldingstl.com. This may include your device's Internet Protocol (IP) address, browser type and version, the pages you visit, the date and time of your visit, and the time spent on each page. This data is used in aggregate to help us understand site traffic and improve our service.",
  },
  {
    heading: "Cookies",
    body: "Our website uses cookies and similar browser storage to support analytics. We use first-party local storage to remember referral and campaign information for lead attribution, using observations from the preceding 30 days. This can include campaign tags, the landing-page path, referring site, and visit time. We keep the ChatGPT ad click reference described above in a separate cookie, outside your lead record. You can clear or block browser storage and still submit a consultation request.",
  },
  {
    heading: "Contact Form Submissions",
    body: "When you submit a contact or consultation request through our website or our Google, Facebook, or Instagram lead forms, your submission and available lead-source information are processed by our backend and stored in our customer relationship management system. Internal notifications are delivered to our team through a transactional email service. Original submissions may be retained separately from active lead records for record-keeping and marketing analysis. We use these records to respond to inquiries and evaluate our marketing sources. We do not share these lead records with third parties for their own marketing purposes.",
  },
  {
    heading: "Service Providers",
    body: "We may engage trusted third-party service providers to help us operate our website and deliver our services. These providers are given access to your personal information only to the extent necessary to perform their functions and are obligated not to disclose or use it for any other purpose. Current service providers include Vercel (website and CRM hosting), Neon (CRM database storage), Resend (transactional email delivery), Google (analytics and lead advertising), and Meta (Facebook and Instagram lead advertising).",
  },
  {
    heading: "Text Messaging (SMS)",
    body: null,
    custom: "sms",
  },
  {
    id: "data-requests",
    heading: "Personal Information and Deletion Requests",
    body: "To request access to, correction of, or deletion of personal information you submitted through our website or lead forms, use our contact page at mouldingstl.com/contact or call (314) 818-0815. Tell us the contact details you used and what you would like us to do so we can locate your records. We may need to verify your identity before processing the request.",
  },
  {
    heading: "Security",
    body: "We take reasonable technical and organizational measures to protect your personal information from unauthorized access, disclosure, or loss. All form submissions are processed over encrypted HTTPS connections and handled server-side. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.",
  },
  {
    heading: "Links to Other Sites",
    body: "Our website may contain links to external websites that are not operated by Moulding Saint Louis. If you click a third-party link, you will be directed to that site. We strongly encourage you to review the privacy policy of any external site you visit. We have no control over and assume no responsibility for the content or privacy practices of third-party sites.",
  },
  {
    heading: "Children's Privacy",
    body: "Our website is not directed at children under the age of 13, and we do not knowingly collect personal information from anyone under 13. If you believe a child has submitted personal information through our site, please contact us and we will promptly delete it.",
  },
  {
    heading: "Changes to This Policy",
    body: "We may update this Privacy Policy from time to time as our practices or legal obligations change. Any updates will be posted on this page with a revised effective date. We encourage you to review this page periodically.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PageShell>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteUrl },
          { name: "Privacy Policy", url: `${siteUrl}/privacy-policy` },
        ])}
      />
      <main className="bg-[#FEFAF1]">

        {/* Page header */}
        <section className="bg-[#081828] py-20 text-[#FEFAF1]">
          <div className="container-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.42em] text-[#B4904E]">Legal</p>
            <h1 className="mt-5 font-heading text-6xl font-semibold leading-[0.92] text-balance sm:text-7xl">
              Privacy Policy
            </h1>
            <p className="mt-6 text-lg text-[#FEFAF1]/65">Last updated: {lastUpdated}</p>
          </div>
        </section>

        {/* Body */}
        <section className="py-20">
          <div className="container-xl">
            <div className="mx-auto max-w-3xl">

              {/* Intro */}
              <p className="text-lg leading-8 text-[#2E404E]">
                CKC Manufacturing, Inc., doing business as Moulding Saint Louis, operates the{" "}
                <a href="https://mouldingstl.com" className="text-[#B4904E] underline underline-offset-4 hover:opacity-75">
                  mouldingstl.com
                </a>{" "}
                website. This Privacy Policy is intended to inform visitors about how we collect, use, and
                protect personal information submitted through our website. Any personal information we
                collect will not be used or shared with anyone except as described in this policy.
              </p>

              {/* Sections */}
              {sections.map((section) => (
                <div key={section.heading} id={section.id} className="mt-12">
                  <h2 className="font-heading text-3xl font-semibold text-[#081828] sm:text-4xl">
                    {section.heading}
                  </h2>
                  <div className="mt-1 h-px w-12 bg-[#B4904E]" />

                  {section.custom === "analytics" ? (
                    <div className="mt-5 space-y-5 text-lg leading-8 text-[#2E404E]">
                      <p>
                        We use Google Analytics 4 to understand how visitors interact with our website. This
                        service collects anonymized data such as pages visited, time spent on the site, and
                        general geographic location. Google Analytics uses cookies and similar tracking
                        technologies to compile this information. You can learn more by visiting the{" "}
                        <a
                          href="https://policies.google.com/privacy"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#B4904E] underline underline-offset-4 hover:opacity-75"
                        >
                          Google Privacy Policy
                        </a>
                        .
                      </p>
                      <p>
                        We may also use the Meta Pixel (Facebook Pixel) to measure the effectiveness of our
                        advertising and to understand how visitors interact with our site after viewing a
                        Facebook or Instagram ad. For more information, visit{" "}
                        <a
                          href="https://www.facebook.com/privacy/policy/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#B4904E] underline underline-offset-4 hover:opacity-75"
                        >
                          Meta&apos;s Privacy Policy
                        </a>
                        .
                      </p>
                      <p>
                        If you click a ChatGPT ad, we may save its click reference in a cookie for up to
                        30 days. When we receive a consultation request linked to that click, we send OpenAI
                        the click reference, an event ID, the time and the website page to measure ad results.
                        We exclude your contact information and project details from this report. We honor
                        Global Privacy Control and Do Not Track for this measurement. See the{" "}
                        <a
                          href="https://openai.com/policies/privacy-policy/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#B4904E] underline underline-offset-4 hover:opacity-75"
                        >
                          OpenAI Privacy Policy
                        </a>
                        .
                      </p>
                    </div>
                  ) : section.custom === "sms" ? (
                    <div className="mt-5 space-y-5 text-lg leading-8 text-[#2E404E]">
                      <p>Moulding Saint Louis offers customer care text messaging once carrier activation is complete. We collect your mobile number, messaging consent records and the content of messages you exchange with us. We use your number only to communicate with you about requested quotes, consultations, project scheduling, installations, schedule changes and customer service. We do not send promotional or marketing texts under this program.</p>
                      <p>You can opt in by checking the optional, unchecked SMS consent box on our website consultation form, by texting JOIN or your question to (314) 818-0815, or by giving permission directly to a team member by phone after hearing our texting disclosure. Consent is not a condition of purchase. Providing your phone number alone does not give us permission to text.</p>
                      <p>Message frequency varies. Message and data rates may apply. You can opt out at any time by replying STOP, STOPALL, UNSUBSCRIBE, OPTOUT, CANCEL, END, REVOKE or QUIT, or by notifying us by phone or through our contact page. We honor opt-outs promptly and within ten business days. You will receive no further messages after the opt-out confirmation unless you opt in again, including by replying START. Reply HELP for help, call (314) 818-0815, or use our <Link href="/contact" className="underline underline-offset-4">contact page</Link>.</p>
                      <p>No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. All other categories of sharing described in this policy exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.</p>
                      <p>We keep records of consent and opt-outs, including the phone number, date, time, method, and consent disclosure, for at least five years or longer when necessary to meet legal and carrier requirements. See our <Link href="/terms-of-use" className="underline underline-offset-4">Terms of Use</Link> for more information about the texting program.</p>
                    </div>
                  ) : section.heading === "Children's Privacy" ? (
                    <p className="mt-5 text-lg leading-8 text-[#2E404E]">
                      Our website is not directed at children under the age of 13, and we do not knowingly
                      collect personal information from anyone under 13. If you believe a child has submitted
                      personal information through our site, please contact us and we will promptly delete it.
                    </p>
                  ) : (
                    <p className="mt-5 text-lg leading-8 text-[#2E404E]">{section.body}</p>
                  )}
                </div>
              ))}

              {/* Contact section */}
              <div className="mt-12">
                <h2 className="font-heading text-3xl font-semibold text-[#081828] sm:text-4xl">
                  Contact Us
                </h2>
                <div className="mt-1 h-px w-12 bg-[#B4904E]" />
                <p className="mt-5 text-lg leading-8 text-[#2E404E]">
                  If you have any questions or concerns about this Privacy Policy or how your information
                  is handled, please reach out through our{" "}
                  <Link href="/contact" className="text-[#B4904E] underline underline-offset-4 hover:opacity-75">
                    contact page
                  </Link>{" "}
                  or by calling{" "}
                  <a href="tel:+13148180815" className="text-[#B4904E] underline underline-offset-4 hover:opacity-75">
                    (314) 818-0815
                  </a>
                  .
                </p>
              </div>

            </div>
          </div>
        </section>

      </main>
    </PageShell>
  );
}
