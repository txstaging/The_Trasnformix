import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/english/components/sections/Footer";
import { Navbar } from "@/english/components/sections/Navbar";
import { PrefillLink, ServiceRequestForm } from "@/english/components/services/ServiceRequestForm";
import { FaqAccordion } from "@/english/components/servicesV2/FaqAccordion";
import { StepsAccordion } from "@/english/components/impact/StepsAccordion";
import {
  V2Banner,
  V2Info,
  V2Intro,
  V2Rows,
  V2Section,
  v2,
  type Cta,
  type Info,
  type Row,
} from "@/english/components/servicesV2/V2";
import { Reveal } from "@/english/components/ui/Reveal";
import flow from "@/english/components/ui/SectionFlow.module.css";

export const metadata: Metadata = {
  title: "Tourism, Hospitality & Heritage | Transformix",
  description:
    "Technology and operations paths for tourism and Umrah companies, activity operators, museums and heritage sites: custom platforms, distribution and booking management, digital documentation and experiences, and analytics that support decisions.",
};

/* Figma 5290:27402 — السياحة والضيافة والتراث. The artboard is drawn left to
   right, so every row below lists its items in reading order, from the right.
   The page's own navbar and footer are the site's. */

/** The request form further down, which every call on the page drops to. */
const FORM = "tourism-request";

/** A call that drops to the request form with an answer chosen. */
const ask = (label: string, values?: Cta["values"]): Cta => ({ label, href: `#${FORM}`, values });

/* 5290:27427 — who the page is for; each call picks the activity in the form. */
const AUDIENCES: readonly Info[] = [
  {
    icon: "plane",
    title: "Activity & experience operators and tourism companies",
    text: "List your experiences on the right channels and manage bookings and customers from one clear system: activity distribution and channel management, direct booking, pricing and availability, customer management and sales analysis.",
    cta: ask("Start from your organization's needs", { activity: "operators" }),
  },
  {
    icon: "users",
    title: "Umrah companies & visitor services",
    text: "Organize customer requests, groups, services and suppliers, and give your team a clearer view of every booking: from the pilgrim's or visitor's journey to payment, follow-up and reporting, in line with regulatory requirements and the project scope.",
    cta: ask("Start from your organization's needs", { activity: "umrah" }),
  },
  {
    icon: "building",
    title: "Museums & heritage sites",
    text: "Turn your collections and historic site into digital assets you can document, present and develop: collection cataloguing and digital documentation, digital imaging of the site, virtual reality, and content access for visitors.",
    cta: ask("Start from your organization's needs", { activity: "heritage" }),
  },
  {
    icon: "briefcase",
    title: "Guides & membership bodies",
    text: "Deliver services, procedures and payments for members and guides through one platform: membership portals, services, requests, communication, governance, payments and links with the relevant authorities.",
    cta: ask("Start from your organization's needs", { activity: "guides" }),
  },
];

/* 5308:1731 — the first three solution areas as service cards. */
const SERVICES: readonly Row[] = [
  {
    image: "/images/services/tourism-v2/service-1.jpg",
    title: "Tourism distribution management",
    text: [
      "Bring your activities and experiences closer to the customers ready to book them",
      "OTA Mark is a specialized service for managing the commercial distribution of tourism activities and experiences. It includes setting up and running listings, improving content and visibility, and tracking bookings and performance across suitable channels. The service's work includes managing prices and availability, improving images, descriptions and target search keywords, and digital campaigns and performance reports, according to the agreement with each operator.",
      "A managed distribution service that uses third-party platforms and technologies as the project requires. It is not a Transformix booking platform.",
    ],
    cta: ask("Request a review of your sales channels", { interest: "distribution" }),
  },
  {
    image: "/images/services/tourism-v2/service-2.jpg",
    title: "Tourism platform & app development",
    text: [
      "A booking platform or app designed around how you work",
      "We develop tourism platforms and apps for operators, customers and guides according to the actual usage journey, taking account of the roles of staff, suppliers, members and management. We connect direct booking interfaces and operator and member portals to payments and external systems. Custom solutions according to the nature of the business, not a ready-made tourism platform on a SaaS subscription.",
    ],
    cta: ask("Discuss your platform", { interest: "platforms" }),
  },
  {
    image: "/images/services/tourism-v2/service-3.jpg",
    title: "Operations, customer & integration management",
    text: [
      "Organize the service journey from request to completion",
      "If your organization runs Umrah programs, visitor services or multi-party bookings, digital operations can be designed around the customer, the employee and the supplier: submitting requests, tracking status, managing services, invoicing, reporting and the integrations you need.",
      "We connect workflows and customer relationship management to your existing systems where it makes sense, in line with regulatory requirements and the project scope. We don't force the experience-distribution sales model on these activities; each has its own journey, channels and requirements.",
    ],
    cta: ask("Define the operations system you need", { interest: "operations" }),
  },
];

/* 5290:27481 — the museum solution: copy beside a photo. */
const HERITAGE = {
  icon: { src: "/icons/services/tech/creative.svg", width: 45, height: 54 },
  label: "Museum technology & immersive experiences",
  title: "Document your collections and give the history of your site a digital life",
  paragraphs: [
    "Museums and heritage sites need more than an informational website. We provide digital documentation of collections, digital imaging of buildings and content, and virtual reality experiences and digital presentation of cultural content.",
    "At Bayt Al-Matbouli in Historic Jeddah, the work delivered included digital documentation of museum pieces, imaging of the site, and virtual reality work.",
  ],
  cta: "Discuss documenting your site and collections",
};

/* 5290:27503 — the analytics solution: copy beside its scope card. */
const ANALYTICS = {
  icon: { src: "/icons/services/tourism/data.svg", width: 56, height: 52 },
  label: "Tourism analytics & AI",
  title: "Discover what your customer data says about growth opportunities",
  paragraphs: [
    "Booking, subscription and activity data can show how services relate to one another, patterns of demand, and the right opportunities to develop packages and recommendations and make better decisions.",
    "The MerMates Market Basket Analysis study analyzed more than 1,827 registration records across 16 cohorts from 2015 to March 2025, using association rules and market basket analysis. These are case-study figures, not performance indicators for every client.",
  ],
  cta: "Discuss your data analysis",
  scope: {
    title: "From data to insight",
    items: [
      { label: "Inputs", text: "Registration, subscription, booking and actual activity data." },
      { label: "Analysis", text: "Product relationships and patterns of association and repetition, using association rules and market basket analysis." },
      { label: "Outputs", text: "Insights for commercial recommendations, offer and package development, dashboards and smart applications, depending on the data available." },
    ],
  },
};

/* 5290:27531 — the work done, in reading order. */
const PROJECTS = [
  {
    title: "Bayt Al-Matbouli – Historic Jeddah",
    text: "Digital documentation of museum pieces, digital imaging of the site, and virtual reality work: experience turning collections and places into digital assets that can be documented and presented.",
    cta: ask("Discuss a similar project", { interest: "heritage" }),
  },
  {
    title: "The Guide platform for tour guides",
    text: "A delivered project for a cooperative platform specializing in the tour guide sector. It covered platform development and integrations with banks, systems and the relevant authorities, within the project scope.",
    cta: ask("Discuss a custom platform", { interest: "platforms" }),
  },
  {
    title: "MerMates – Market basket analysis",
    text: "Analysis of more than 1,827 registration records across 16 cohorts, from 2015 to March 2025, to uncover relationships between activities and support commercial decisions and recommendations using association rules.",
    cta: ask("Discuss your data analysis", { interest: "analytics" }),
  },
  {
    title: "OTA Mark – Operations & marketing",
    text: "Hands-on operational work in distribution, content, channel management and tourism marketing, including setting up listings and tracking pricing, availability, bookings, visibility and performance reports.",
    cta: ask("Request a distribution review", { interest: "distribution" }),
  },
];

/* 5308:2953 — 01 sits at the right, each step with its own photo. */
const STEPS = [
  {
    title: "Discuss the activity and goal",
    text: "The organization sets out its type of work, the goal and the systems or channels it uses today.",
    image: "/images/services/tourism-v2/step-1.jpg",
  },
  {
    title: "Define the solution and deliverables",
    text: "We define the development or operations required, the integrations, priorities and evaluation measures.",
    image: "/images/services/tourism-v2/step-2.jpg",
  },
  {
    title: "Delivery & follow-up",
    text: "Delivery, operation and improvement under a clear agreement suited to the service and the project.",
    image: "/images/services/tourism-v2/step-3.jpg",
  },
];

/* 5306:1927 */
const QUESTIONS = [
  {
    question: "Is OTA Mark a Transformix booking platform?",
    answer: "No. OTA Mark is a specialized service for managing the commercial distribution of tourism activities and experiences, covering setting up and running listings, improving content and visibility, and tracking bookings and performance. It uses third-party platforms and technologies as the project requires.",
  },
  {
    question: "Do you work with Umrah companies that need an operations system rather than tourism marketing?",
    answer: "Custom digital operations can be designed to manage customers, groups, services, suppliers, payments, follow-up, reporting and integrations, in line with regulatory requirements and the project scope. We don't impose the experience-distribution sales model on this kind of activity.",
  },
  {
    question: "Do you have an off-the-shelf SaaS tourism product?",
    answer: "The solutions shown here are custom platforms and apps built around your business, user journey, roles and required integrations, not a ready-made subscription tourism platform.",
  },
  {
    question: "Which projects reflect your museum experience?",
    answer: "Bayt Al-Matbouli – Historic Jeddah, where the work delivered included digital documentation of museum pieces, digital imaging of the site, and virtual reality work.",
  },
];

type Detail = typeof HERITAGE;

/** The copy of a solution area: its icon and kicker, the headline, the
    paragraphs and the call that drops to the form. */
function DetailCopy({ id, detail, interest }: { id: string; detail: Detail; interest: string }) {
  return (
    <Reveal className={v2.detailCopy}>
      <div className={v2.detailIntro}>
        <div className={v2.marker}>
          <Image src={detail.icon.src} alt="" width={detail.icon.width} height={detail.icon.height} />
        </div>
        <p className={v2.kicker}>{detail.label}</p>
        <h2 id={id} className={v2.detailTitle}>
          {detail.title}
        </h2>
        <div className={v2.detailText}>
          {detail.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
      <PrefillLink href={`#${FORM}`} values={{ interest }} className={v2.pill}>
        {detail.cta}
      </PrefillLink>
    </Reveal>
  );
}

/** /services/tourism (Figma 5290:27402) — tourism, hospitality and heritage. */
export default function TourismPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${v2.main}`}>
        <V2Banner
          id="tourism-heading"
          image="/images/services/tourism-v2/banner.jpg"
          title={"Grow your tourism business and improve your customers' and visitors' experience"}
          text={"Whether you run a tourism company, Umrah services, activities and experiences, or a museum or heritage site, we offer technology and operations paths that fit your business: custom platforms, distribution and booking management, digital documentation and experiences, and analytics that support your decisions."}
          actions={[{ cta: { label: "Find the right solution for your business", href: "#tourism-paths" }, look: "light" }]}
        />

        <V2Section id="tourism-paths" labelledBy="tourism-paths-heading">
          <V2Intro
            id="tourism-paths-heading"
            title={"What do you want to develop in your business?"}
            text={
              <p>
                {" Your organization chooses the operational or commercial outcome it is after, and together we define the right service or development scope, rather than offering one program to every client. "}</p>
            }
          />
          <V2Info items={AUDIENCES} rowHeights={[324, 304]} />
        </V2Section>

        <section className={`${v2.tinted} ${v2.band} ${v2.bandFlush}`} aria-labelledby="tourism-solutions-heading">
          <div className={v2.inner}>
            <V2Intro
              id="tourism-solutions-heading"
              title={"What do you want to develop in your business?"}
              text={
                <p>
                  {" Your organization chooses the operational or commercial outcome it is after, and together we define the right service or development scope, rather than offering one program to every client. "}</p>
              }
            />
          </div>
        </section>

        <V2Section labelledBy="tourism-solutions-heading">
          <V2Rows items={SERVICES} heights={[595, 481, 519]} />
        </V2Section>

        <V2Section tight labelledBy="tourism-heritage-heading">
          <div className={v2.detail}>
            <DetailCopy id="tourism-heritage-heading" detail={HERITAGE} interest="heritage" />
            <Reveal className={v2.panel} delay={80} aria-hidden="true">
              <Image
                className={v2.photo}
                src="/images/services/tourism-v2/museum.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 90vw, 606px"
              />
            </Reveal>
          </div>
        </V2Section>

        <V2Section tight tinted labelledBy="tourism-analytics-heading">
          <div className={v2.detail} style={{ minHeight: "59.4rem" }}>
            <DetailCopy id="tourism-analytics-heading" detail={ANALYTICS} interest="analytics" />
            <Reveal className={`${v2.panel} ${v2.scope}`} delay={80}>
              <h3 className={v2.infoTitle}>{ANALYTICS.scope.title}</h3>
              {ANALYTICS.scope.items.map((item) => (
                <div key={item.label} className={v2.scopeItem}>
                  <h4 className={v2.scopeLabel}>{item.label}</h4>
                  <p className={v2.infoText}>{item.text}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </V2Section>

        <V2Section tight labelledBy="tourism-projects-heading">
          <V2Intro
            id="tourism-projects-heading"
            title={"From our work and experience"}
            text={
              <>
                <p>{"Delivered work you can rely on to assess our capabilities"}</p>
                <p>{"Every project has its own scope; we show the kind of work that was delivered, without generalizing case-study data to every client."}</p>
              </>
            }
          />
          <ul className={v2.projects}>
            {PROJECTS.map((project, index) => (
              <Reveal as="li" key={project.title} className={v2.project} delay={(index % 2) * 80}>
                <span className={v2.number} dir="ltr" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className={v2.infoTitle}>{project.title}</h3>
                <p className={v2.infoText}>{project.text}</p>
                <PrefillLink href={project.cta.href} values={project.cta.values!} className={v2.miniLink}>
                  {project.cta.label} →
                </PrefillLink>
              </Reveal>
            ))}
          </ul>
        </V2Section>

        <V2Section tight tinted snug labelledBy="tourism-process-heading">
          <V2Intro id="tourism-process-heading" title={"A clear path from your need to a deliverable scope of work"} />
          <StepsAccordion steps={STEPS} collapsed={220} />
        </V2Section>

        <V2Section tight tinted snug labelledBy="tourism-faq-heading">
          <V2Intro id="tourism-faq-heading" title={"Questions before the project starts"} />
          <FaqAccordion items={QUESTIONS} />
        </V2Section>

        <V2Section id={FORM} labelledBy="tourism-closing-heading">
          <div className={v2.closing}>
            <Reveal className={v2.closingCopy}>
              <h2 id="tourism-closing-heading" className={`${v2.title} ${v2.titleBlue}`}>
                {" Develop your tourism experience with Transformix "}</h2>
              <p className={v2.lead}>
                <strong>{"Tell us what you want to develop in your organization"}</strong>
                <br />
                {" Tell us your activity and the outcome you're after, so we can discuss a fitting scope instead of sending a generic proposal that ignores how you work. "}<br />
                {" From distribution and operations to custom platforms, digital experiences and analytics, we work out with you the path that fits your business and the needs of your customers and visitors. "}</p>
            </Reveal>
            <Reveal className={v2.closingForm} delay={120}>
              <ServiceRequestForm id="tourism-form" title={"Request details"} form="tourism" path="business" />
            </Reveal>
          </div>
        </V2Section>
      </main>
      <Footer />
    </>
  );
}
