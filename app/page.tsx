import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import { preload } from "react-dom";
import hero480 from "./images/home-hero-480.avif";
import hero768 from "./images/home-hero-768.avif";
import hero1080 from "./images/home-hero-1080.avif";
import hero1536 from "./images/home-hero-1536.avif";
import hero2048 from "./images/home-hero-2048.avif";
import Link from "next/link";
import ContactForm from "./components/ContactForm";
import JsonLd from "./components/JsonLd";
import { PageShell } from "./components/SiteChrome";
import { homePageSchema, pageMetadata } from "./data/seo";
import { publicServices } from "./data/services";

const promises = [
  "Installation Specialists",
  "Custom Wood Details",
  "Locally Owned & Operated in St. Louis",
  "Exceptional Customer Care",
];

export const metadata: Metadata = {
  ...pageMetadata({
    title: "St. Louis Moulding & Finish Carpentry | Moulding Saint Louis",
    description: "St. Louis installation specialists for custom moulding, wainscoting, cabinetry, built-ins and finish carpentry. The residential arm of CKC Woodworks. Free consultations.",
    path: "/",
    absoluteTitle: true,
  }),
  verification: {
    other: { "business-profile-verification": "8VOfv26w1he5F9TdeKyeP0ToAlESFcfkx-g72tpflH0" },
  },
};

const experiencePoints = [
  "Thoughtful consultation before recommendations begin",
  "Quality wood products with suitable requested materials considered",
  "Clear expectations, careful installation, and respectful jobsite care",
];

const customCapabilities = [
  {
    href: "/services/custom-cabinetry-casework",
    eyebrow: "Custom Cabinetry & Casework",
    title: "Made around the way your rooms work.",
    body: "Tailored cabinetry, casework, and architectural wood details built to bring more function, storage, and permanence to the home.",
  },
  {
    href: "/services/custom-built-ins-shelving",
    eyebrow: "Custom Built-ins & Shelving",
    title: "Storage with a sense of place.",
    body: "Bookcases, media walls, mudroom storage, and shelving that feel connected to the architecture rather than added after the fact.",
  },
  {
    href: "/commercial",
    eyebrow: "Commercial Manufacturing",
    title: "Our commercial woodshop at work.",
    body: "As the residential arm of CKC Woodworks, Moulding Saint Louis brings the precision and manufacturing capabilities of our commercial architectural millwork shop to your home.",
  },
];

const homepageServiceOrder = [
  "luxury-decorative-moulding",
  "picture-frame-moulding",
  "crown-moulding",
  "custom-cabinetry-casework",
  "custom-built-ins-shelving",
  "wainscoting-beadboard",
  "chair-rail-picture-rail",
  "fireplace-mantels-surrounds",
  "window-door-casing",
  "archways-entryways",
];

const homepageServices = [...publicServices].sort(
  (a, b) => homepageServiceOrder.indexOf(a.slug) - homepageServiceOrder.indexOf(b.slug),
);

type ServiceIconProps = {
  slug: string;
  title: string;
};

function ServiceIcon({ slug, title }: ServiceIconProps) {
  const commonProps = {
    className: "h-10 w-10",
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  const icons: Record<string, React.ReactNode> = {
    "luxury-decorative-moulding": (
      <svg {...commonProps}>
        <path d="M10 10h28v28H10z" />
        <path d="M16 16h16v16H16z" />
        <path d="M24 7v6M24 35v6M7 24h6M35 24h6" />
        <path d="M18 24c3-6 9-6 12 0-3 6-9 6-12 0Z" />
      </svg>
    ),
    "picture-frame-moulding": (
      <svg {...commonProps}>
        <path d="M8 11h32v26H8z" />
        <path d="M14 17h20v14H14z" />
        <path d="M8 11l6 6M40 11l-6 6M8 37l6-6M40 37l-6-6" />
      </svg>
    ),
    "crown-moulding": (
      <svg {...commonProps}>
        <path d="M9 34h30" />
        <path d="M12 30h24" />
        <path d="M14 30l4-16 6 9 6-9 4 16" />
        <path d="M18 14h12" />
      </svg>
    ),
    "wainscoting-beadboard": (
      <svg {...commonProps}>
        <path d="M8 10h32v28H8z" />
        <path d="M14 16h8v16h-8zM26 16h8v16h-8z" />
        <path d="M11 35h26M11 13h26" />
      </svg>
    ),
    "chair-rail-picture-rail": (
      <svg {...commonProps}>
        <path d="M8 17h32" />
        <path d="M8 25h32" />
        <path d="M8 33h32" />
        <path d="M14 13v24M34 13v24" />
      </svg>
    ),
    "fireplace-mantels-surrounds": (
      <svg {...commonProps}>
        <path d="M10 15h28v7H10z" />
        <path d="M14 22v17h7V28h6v11h7V22" />
        <path d="M21 37c-1.5-4 3-6 3-10 3 3 5 5 3 10" />
      </svg>
    ),
    "window-door-casing": (
      <svg {...commonProps}>
        <path d="M12 8h24v32H12z" />
        <path d="M17 13h14v22H17z" />
        <path d="M31 24h2" />
        <path d="M12 8l5 5M36 8l-5 5M12 40l5-5M36 40l-5-5" />
      </svg>
    ),
    "archways-entryways": (
      <svg {...commonProps}>
        <path d="M12 40V23c0-7 5-13 12-13s12 6 12 13v17" />
        <path d="M18 40V24c0-4 2.5-8 6-8s6 4 6 8v16" />
        <path d="M9 40h30" />
      </svg>
    ),
    "custom-cabinetry-casework": (
      <svg {...commonProps}>
        <path d="M9 12h30v27H9z" />
        <path d="M24 12v27M12 18h9M27 18h9" />
        <path d="M18 26h.1M30 26h.1" />
        <path d="M7 40h34" />
      </svg>
    ),
    "custom-built-ins-shelving": (
      <svg {...commonProps}>
        <path d="M10 8h28v32H10z" />
        <path d="M10 18h28M10 28h28" />
        <path d="M18 8v20M30 8v20" />
        <path d="M15 34h18" />
      </svg>
    ),
    "commercial-manufacturing": (
      <svg {...commonProps}>
        <path d="M8 39V18l8 5V14l8 5V9l8 5 6-3v28H8Z" />
        <path d="M15 39v-8h7v8M29 25h3M35 25h1M29 32h3M35 32h1" />
        <path d="M6 39h36" />
      </svg>
    ),
    contact: (
      <svg {...commonProps}>
        <rect x="8" y="12" width="32" height="24" rx="1" />
        <path d="m10 15 14 11 14-11" />
        <path d="m10 34 10-9M38 34 28 25" />
      </svg>
    ),
    "gazebos-pergolas": (
      <svg {...commonProps}>
        <path d="M8 18h32" />
        <path d="M12 13h24" />
        <path d="M14 18v22M34 18v22" />
        <path d="M18 18l3-5M24 18l3-5M30 18l3-5" />
        <path d="M10 40h28" />
      </svg>
    ),
  };

  return (
    <span className="flex h-16 w-16 items-center justify-center border border-[#B4904E]/45 text-[#B4904E] transition-colors duration-300 group-hover:border-[#B4904E] group-hover:bg-[#B4904E]/10" aria-label={`${title} icon`}>
      {icons[slug] ?? icons["luxury-decorative-moulding"]}
    </span>
  );
}

function HomeHeroImage() {
  const sizes = "100vw";
  // Turbopack fingerprints these pre-encoded files but supplies placeholder AVIF dimensions.
  const srcSet = [
    `${hero480.src} 480w`, `${hero768.src} 768w`, `${hero1080.src} 1080w`,
    `${hero1536.src} 1536w`, `${hero2048.src} 2048w`,
  ].join(", ");
  preload(hero768.src, { as: "image", type: "image/avif", imageSrcSet: srcSet, imageSizes: sizes, fetchPriority: "high" });
  const { props } = getImageProps({
    src: "/images/placeholders/home-hero-moulding-interior.jpg",
    alt: "Bright luxury interior with decorative wall moulding and refined finish carpentry",
    fill: true,
    sizes,
    loading: "eager",
    fetchPriority: "high",
    className: "object-cover opacity-42",
  });
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={srcSet} sizes={sizes} />
      {/* The original optimized photograph is the fallback for older browsers. */}
      <img {...props} alt={props.alt} />
    </picture>
  );
}

export default function Home() {
  return (
    <PageShell>
      <main className="bg-[#FEFAF1]">
        <JsonLd data={homePageSchema} />
        <section className="relative flex min-h-[calc(92vh-89px)] items-center overflow-hidden bg-[#081828] text-[#FEFAF1] lg:min-h-[calc(88vh-89px)]">
          <HomeHeroImage />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,24,40,0.55),rgba(8,24,40,0.90))]" />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#081828] to-transparent" />
          <div className="container-xl relative py-24 text-center">
            <div className="mx-auto mb-8 flex max-w-[360px] flex-col items-center gap-3 text-[#B4904E] sm:max-w-none sm:flex-row sm:justify-center sm:gap-5">
              <span aria-hidden="true" className="h-px w-12 bg-[#B4904E]/75 sm:w-16" />
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] sm:text-sm sm:tracking-[0.3em]">St. Louis Installation Specialists</p>
              <span aria-hidden="true" className="h-px w-12 bg-[#B4904E]/75 sm:w-16" />
            </div>
            <h1 className="mx-auto flex w-full max-w-[1500px] flex-col items-center font-heading text-[4.875rem] font-semibold leading-[0.76] text-balance sm:text-[7.5rem] lg:text-[11.25rem]">
              <span className="text-[#FEFAF1]">Moulding{" "}</span>
              <span className="text-[#B4904E]">Saint Louis</span>
            </h1>
            <p className="mx-auto mt-8 max-w-4xl text-[1.4rem] leading-[1.35] text-[#FEFAF1]/86 sm:text-[1.7rem]">
              High-end moulding, cabinetry, built-ins, and finish carpentry—expertly installed and backed by CKC Woodworks.
            </p>
            <div className="mt-11 flex flex-col justify-center gap-4 sm:flex-row">
              <Link href="/contact" className="border border-[#B4904E] bg-[#B4904E] px-8 py-4 text-sm font-semibold uppercase tracking-[0.26em] text-[#081828] transition hover:bg-transparent hover:text-[#B4904E]">
                Request a Consultation
              </Link>
              <Link href="/services" className="border border-[#FEFAF1]/50 px-8 py-4 text-sm font-semibold uppercase tracking-[0.26em] text-[#FEFAF1] transition hover:border-[#B4904E] hover:text-[#B4904E]">
                Explore Services
              </Link>
            </div>
          </div>
          <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[#FEFAF1]/65 md:flex">
            <span className="text-xs uppercase tracking-[0.3em]">Scroll</span>
            <span className="h-10 w-px bg-[#B4904E]" />
          </div>
        </section>

        <section className="bg-[#081828] text-[#FEFAF1]">
          <div className="container-xl grid border-y border-[#B4904E]/25 md:grid-cols-4">
            {promises.map((promise) => (
              <div key={promise} className="border-[#B4904E]/25 px-6 py-6 text-center text-sm font-semibold uppercase tracking-[0.22em] text-[#FEFAF1]/78 md:border-r last:md:border-r-0">
                <span className="text-[#B4904E]">◆</span> {promise}
              </div>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#FEFAF1] py-24 sm:py-32">
          <div className="container-xl">
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.4em] text-[#B4904E]">Our Work</p>
              <h2 className="mt-5 font-heading text-5xl font-semibold leading-[0.98] text-[#081828] text-balance sm:text-7xl">
                It&apos;s all in the details
              </h2>
              <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-[#2E404E]">
                Explore the finish carpentry services Moulding Saint Louis specializes in.
              </p>
            </div>

            <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {homepageServices.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex min-h-[360px] flex-col border border-[#D6D2C6] bg-white p-7 text-[#2E404E] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#B4904E] hover:bg-[#081828] hover:shadow-2xl"
                >
                  <div className="flex items-start justify-between gap-6">
                    <ServiceIcon slug={service.slug} title={service.title} />
                    <span className="mt-8 h-px flex-1 bg-[#D6D2C6] transition-colors duration-300 group-hover:bg-[#B4904E]/60" />
                    <span className="mt-5 text-[#B4904E]">◆</span>
                  </div>
                  <h3 className="mt-8 font-heading text-4xl font-semibold leading-tight text-[#081828] text-balance transition-colors duration-300 group-hover:text-[#FEFAF1]">
                    {service.title}
                  </h3>
                  <p className="mt-5 flex-1 text-base leading-7 text-[#2E404E] transition-colors duration-300 group-hover:text-[#FEFAF1]/82">
                    {service.summary}
                  </p>
                  <p className="mt-7 border-t border-[#D6D2C6] pt-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#B4904E] transition-colors duration-300 group-hover:border-[#B4904E]/45">
                    Learn More
                  </p>
                </Link>
              ))}
              <Link
                href="/commercial"
                className="group flex min-h-[360px] flex-col border border-[#D6D2C6] bg-white p-7 text-[#2E404E] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#B4904E] hover:bg-[#081828] hover:shadow-2xl"
              >
                <div className="flex items-start justify-between gap-6">
                  <ServiceIcon slug="commercial-manufacturing" title="Commercial Manufacturing" />
                  <span className="mt-8 h-px flex-1 bg-[#D6D2C6] transition-colors duration-300 group-hover:bg-[#B4904E]/60" />
                  <span className="mt-5 text-[#B4904E]">◆</span>
                </div>
                <h3 className="mt-8 font-heading text-4xl font-semibold leading-tight text-[#081828] text-balance transition-colors duration-300 group-hover:text-[#FEFAF1]">
                  Commercial Manufacturing
                </h3>
                <p className="mt-5 flex-1 text-base leading-7 text-[#2E404E] transition-colors duration-300 group-hover:text-[#FEFAF1]/82">
                  CKC Woodworks brings union-shop manufacturing capability to commercial cabinetry, casework, doors, specialty runs, and architectural woodwork.
                </p>
                <p className="mt-7 border-t border-[#D6D2C6] pt-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#B4904E] transition-colors duration-300 group-hover:border-[#B4904E]/45">
                  Explore Commercial Work
                </p>
              </Link>
              <Link
                href="/contact"
                className="group flex min-h-[360px] flex-col border border-[#D6D2C6] bg-white p-7 text-[#2E404E] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#B4904E] hover:bg-[#081828] hover:shadow-2xl"
              >
                <div className="flex items-start justify-between gap-6">
                  <ServiceIcon slug="contact" title="Contact Us" />
                  <span className="mt-8 h-px flex-1 bg-[#D6D2C6] transition-colors duration-300 group-hover:bg-[#B4904E]/60" />
                  <span className="mt-5 text-[#B4904E]">◆</span>
                </div>
                <h3 className="mt-8 font-heading text-4xl font-semibold leading-tight text-[#081828] text-balance transition-colors duration-300 group-hover:text-[#FEFAF1]">
                  Contact Us
                </h3>
                <p className="mt-5 flex-1 text-base leading-7 text-[#2E404E] transition-colors duration-300 group-hover:text-[#FEFAF1]/82">
                  Tell us about your home, inspiration, and the details you want to bring to life. We will help clarify the best next step.
                </p>
                <p className="mt-7 border-t border-[#D6D2C6] pt-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#B4904E] transition-colors duration-300 group-hover:border-[#B4904E]/45">
                  Start a Conversation
                </p>
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[#081828] py-24 text-[#FEFAF1] sm:py-32">
          <div className="container-xl grid gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div className="relative min-h-[620px] overflow-hidden">
              <Image
                src="/images/placeholders/home-experience-moulding-lounge.jpg"
                alt="Bright sitting room with decorative wall moulding and refined finish carpentry"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 border border-[#B4904E]/45" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.4em] text-[#B4904E]">The Experience</p>
              <h2 className="mt-5 font-heading text-5xl font-semibold leading-[0.98] text-balance sm:text-7xl">
                Premium finish carpentry should feel cared for.
              </h2>
              <p className="mt-7 text-lg leading-8 text-[#FEFAF1]/76">
                Moulding Saint Louis is independently owned and operated in St. Louis. We focus on custom wood details and high-end finishes that make a home feel more intentional, substantial, and complete.
              </p>
              <div className="mt-9 space-y-4">
                {experiencePoints.map((point) => (
                  <div key={point} className="flex gap-4 border-t border-[#B4904E]/25 pt-4">
                    <span className="text-[#B4904E]">◆</span>
                    <p className="text-[#FEFAF1]/78">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="custom-capability" className="relative scroll-mt-28 overflow-hidden bg-[#D6D2C6]/45 py-24 sm:py-32">
          <div className="container-xl">
            <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.4em] text-[#B4904E]">Custom Capability</p>
                <h2 className="mt-5 max-w-3xl font-heading text-5xl font-semibold leading-[0.98] text-[#081828] text-balance sm:text-7xl">
                  More of your home can be made for you.
                </h2>
                <p className="mt-7 max-w-2xl text-lg leading-8 text-[#2E404E]">
                  As the residential arm of CKC Woodworks, Moulding Saint Louis brings the equipment, skilled craftspeople, and production capacity of a full commercial architectural millwork shop directly to your home.
                </p>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-[#2E404E]">
                  CKC Woodworks has been trusted with projects for Chanel, Clayco, McCarthy, MICDS, Alberici, Energizer, Kendra Scott, BJC, SSM, and more. Through Moulding Saint Louis, we bring those ultra-luxury capabilities to the residential market—creating custom cabinetry, built-ins, shelving, doors, casing, and specialty wood details with the same care for proportion and finish.
                </p>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden border border-[#B4904E]/45 bg-[#081828] shadow-2xl">
                <Image
                  src="/images/ckc-woodworks/ckc-woodworks-shop-overview.jpg"
                  alt="Overview of the CKC Woodworks custom manufacturing shop supporting residential woodwork"
                  fill
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,24,40,0.05),rgba(8,24,40,0.65))]" />
                <div className="absolute bottom-0 left-0 right-0 p-7 text-[#FEFAF1]">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#B4904E]">CKC Woodworks</p>
                  <p className="mt-2 font-heading text-3xl font-semibold leading-tight">Our full commercial woodshop. Your custom possibilities.</p>
                </div>
              </div>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {customCapabilities.map((capability, index) => (
                <Link key={capability.href} href={capability.href} className="group border border-[#D6D2C6] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-[#B4904E] hover:bg-[#081828] hover:shadow-xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B4904E]">0{index + 1} / {capability.eyebrow}</p>
                  <h3 className="mt-6 font-heading text-3xl font-semibold leading-tight text-[#081828] transition-colors group-hover:text-[#FEFAF1]">{capability.title}</h3>
                  <p className="mt-4 leading-7 text-[#2E404E] transition-colors group-hover:text-[#FEFAF1]/80">{capability.body}</p>
                  <p className="mt-7 text-xs font-semibold uppercase tracking-[0.22em] text-[#B4904E]">Learn More →</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#D6D2C6]/45 py-24 sm:py-32">
          <div className="container-xl grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.4em] text-[#B4904E]">Start a Conversation</p>
              <h2 className="mt-5 font-heading text-5xl font-semibold leading-[0.98] text-[#081828] text-balance sm:text-7xl">
                Tell us what you want the finished space to feel like.
              </h2>
              <p className="mt-7 text-lg leading-8 text-[#2E404E]">
                Share the rooms, inspiration, and finish carpentry you have in mind. We will review the details and help determine the best next step for your home. Prefer to call? (314) 818-0815.
              </p>
            </div>
            <div className="border border-[#B4904E]/45 bg-[#FEFAF1] p-6 shadow-2xl sm:p-9">
              <ContactForm compact />
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
