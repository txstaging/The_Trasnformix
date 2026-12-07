import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/english/components/sections/Footer";
import { Navbar } from "@/english/components/sections/Navbar";
import { SectorButton } from "@/english/components/sections/sectors/SectorButton";
import { ServiceAction } from "@/english/components/services/ServiceAction";
import { ServiceRequestForm } from "@/english/components/services/ServiceRequestForm";
import { Reveal } from "@/english/components/ui/Reveal";
import flow from "@/english/components/ui/SectionFlow.module.css";
import { FaqAccordion } from "@/app/(english)/en/services/odoo/FaqAccordion";
import { StepsAccordion } from "@/english/components/impact/StepsAccordion";
import styles from "@/app/(english)/en/services/odoo/page.module.css";

export const metadata: Metadata = {
  title: "Specialized Odoo Services | Transformix",
  description:
    "Odoo solutions that fit the way your organization works: implementation, customization, integration, upgrades and support, with industry solutions for tourism, contracting and brokerage.",
};

const IMAGES = "/images/services/odoo";

/* Figma 5308:1585 — the five services as full-width cards. */
const SERVICES = [
  {
    image: `${IMAGES}/service-1-v3.png`,
    title: "ERP and CRM implementation",
    text: "We connect finance, purchasing, inventory, sales and customer relationships to your organization's procedures, defining applications, permissions, data and training within the project scope so the systems become part of everyday work.",
  },
  {
    image: `${IMAGES}/service-2-v3.png`,
    title: "Odoo development and customization",
    text: "We develop modules, functions, approval workflows, reports, interfaces and permissions to fit the needs of the business and the agreed development scope.",
  },
  {
    image: `${IMAGES}/service-3-v3.png`,
    title: "System integration and intelligent automation",
    text: "We connect Odoo to e-commerce stores, booking platforms, applications and external services, and use automation and AI when they add real operational value.",
  },
  {
    image: `${IMAGES}/service-4-v3.png`,
    title: "System upgrades and migration",
    text: "We review the current version, customizations, data and integrations, and plan the upgrade, testing and migration around business continuity and technical compatibility.",
  },
  {
    image: `${IMAGES}/service-5-v3.png`,
    title: "Ongoing support and development",
    text: "Support, maintenance, updates and development of reports and integrations to suit the organization. Collaboration can extend to running business operations through Transformix GBS.",
  },
];

/* Figma 5308:1641 — the industry foundations. */
const INDUSTRIES = [
  {
    image: `${IMAGES}/industry-1-v3.png`,
    title: "Odoo for tourism",
    text: "A complete foundation for managing tourism activities and business, configurable to your organization's services, procedures, commercial relationships and integrations.",
  },
  {
    image: `${IMAGES}/industry-2-v3.png`,
    title: "Odoo for contracting",
    text: "An enterprise system with contracting-specific developments; functions, procedures, reports and integrations are configured to fit your projects and the nature of the company.",
  },
  {
    image: `${IMAGES}/industry-3-v3.png`,
    title: "Odoo for brokerage firms",
    text: "Managing relationships, transactions and brokerage procedures and connecting them to enterprise applications, with developments that fit the nature of the company's business.",
  },
];

/* Figma 5287:24424 — the two editions, right to left. */
const EDITIONS = [
  {
    name: "Odoo Community",
    title: "The open-source edition",
    text: "Implementing the modules and integrations needed within the edition's capabilities, with configuration and development for the functions your business needs.",
  },
  {
    name: "Odoo Enterprise",
    title: "A licensed edition sized to your organization",
    text: "Using the applications included in the licenses, with implementation, development, integration, migration, training and support services as the project requires.",
  },
];

/* 01 sits at the right, each step with its own photo (Figma 5308:2473). */
const STEPS = [
  { title: "Business analysis", text: "Understanding procedures, data and needs.", image: `${IMAGES}/step-1.jpg` },
  { title: "Design the solution", text: "Defining the applications, integrations and implementation plan.", image: `${IMAGES}/step-2.jpg` },
  { title: "Configuration and development", text: "Configuring the system and developing the required functions.", image: `${IMAGES}/step-3.jpg` },
  { title: "Testing and launch", text: "Verification, training and go-live.", image: `${IMAGES}/step-4.jpg` },
  { title: "Support and improvement", text: "Follow-up, updates and expansion.", image: `${IMAGES}/step-5.jpg` },
];

/* Figma 5287:24453 — right to left. */
const TOPICS = ["Improving business procedures", "Automation and data integration", "Odoo upgrades and system compatibility"];

/* Figma 5306:1808 */
const QUESTIONS = [
  {
    question: "Can Odoo be implemented around the nature of our business?",
    answer: "Yes. We configure applications and develop functions and integrations to fit your organization, making clear what standard features can do and what needs custom development.",
  },
  {
    question: "Does Transformix work with both Odoo Community and Enterprise?",
    answer: "Yes. We provide implementation, customization, integration and support for both editions, depending on the project scope, the edition's capabilities and the licenses required.",
  },
  {
    question: "Do you have ready-made industry solutions?",
    answer: "We have specialized solution foundations for tourism, contracting and brokerage firms, configurable and expandable to each organization's procedures and requirements.",
  },
  {
    question: "Can our current Odoo system be upgraded?",
    answer: "We first review the version, customizations, data and integrations, then set out the upgrade, compatibility and migration requirements and a suitable testing plan.",
  },
  {
    question: "Can Odoo be connected to other platforms?",
    answer: "Yes, depending on the available APIs and security and operational requirements, including commerce and booking platforms, applications and external services.",
  },
  {
    question: "Do you offer support after launch?",
    answer: "Maintenance, support and ongoing development can be agreed, or the scope can extend to broader managed operations as the organization needs.",
  },
];

/** The artboard's arrow-forward icon: dark on the white button, white on blue. */
function ArrowIcon({ dark = false }: { dark?: boolean }) {
  return (
    <Image
      className={styles.buttonIcon}
      src={dark ? "/images/ecommerce/icon-arrow-dark.svg" : "/images/ecommerce/icon-arrow-light.svg"}
      alt=""
      width={20}
      height={20}
    />
  );
}

/** A section's centred heading with the lead the artboard sets under it. */
function Intro({ id, title, text }: { id: string; title: string; text?: string }) {
  return (
    <div className={styles.intro}>
      <Reveal as="h2" id={id} className={styles.title}>
        {title}
      </Reveal>
      {text && (
        <Reveal as="p" className={styles.lead} delay={60}>
          {text}
        </Reveal>
      )}
    </div>
  );
}

/** /services/odoo (Figma 5287:24336) — Odoo services. The page's own navbar
    and footer are the site's. */
export default function OdooPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${styles.main}`}>
        <section className={styles.hero} aria-labelledby="odoo-heading">
          <div className={styles.heroMedia} aria-hidden="true">
            <Image className={styles.heroImage} src={`${IMAGES}/banner-v3.png`} alt="" fill preload sizes="100vw" />
          </div>
          <div className={styles.heroCopy}>
            <Reveal as="h1" id="odoo-heading" className={styles.heroTitle}>
              {" Odoo solutions that fit the way your organization works "}</Reveal>
            <Reveal as="p" className={styles.heroText} delay={60}>
              {" Connect resource planning, operations and customer relationships in an enterprise environment that grows with your business. Whether you are implementing for the first time, upgrading an existing system or need an industry solution, we implement, customize and integrate Odoo around your operations and growth plans. "}</Reveal>
            <Reveal className={styles.heroActions} delay={120}>
              <SectorButton tone="light" className={styles.heroButton}>
                {" Discuss your project "}<ArrowIcon dark />
              </SectorButton>
            </Reveal>
          </div>
        </section>

        <section id="services" className={styles.section} aria-labelledby="odoo-services-heading">
          <div className={`${styles.inner} ${styles.innerWide}`}>
            <Intro
              id="odoo-services-heading"
              title={"Odoo solutions for your business needs"}
              text={"We treat applications, data and procedures as part of daily operations, not software separate from the way the organization works."}
            />
            <ul className={styles.serviceList}>
              {SERVICES.map((service) => (
                <Reveal as="li" key={service.title} className={styles.service}>
                  <div className={styles.serviceBody}>
                    <h3 className={styles.serviceTitle}>{service.title}</h3>
                    <p className={styles.serviceText}>{service.text}</p>
                    <ServiceAction className={styles.serviceButton}>
                      {" Learn about the service "}<ArrowIcon />
                    </ServiceAction>
                  </div>
                  <div className={styles.serviceMedia}>
                    <Image
                      className={styles.cover}
                      src={service.image}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 90vw, 600px"
                    />
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="industries" className={styles.section} aria-labelledby="odoo-industries-heading">
          <div className={styles.inner}>
            <Intro
              id="odoo-industries-heading"
              title={"Specialized solutions for business sectors"}
              text={"Developed solution foundations that combine Odoo with industry functions. We start from a base ready to configure and expand instead of rebuilding everything from scratch."}
            />
            <ul className={styles.serviceList}>
              {INDUSTRIES.map((industry) => (
                <Reveal as="li" key={industry.title} className={styles.service}>
                  <div className={styles.serviceBody}>
                    <h3 className={styles.serviceTitle}>{industry.title}</h3>
                    <p className={styles.serviceText}>{industry.text}</p>
                    <ServiceAction className={styles.serviceButton}>
                      {" Explore the solution "}<ArrowIcon />
                    </ServiceAction>
                  </div>
                  <div className={styles.serviceMedia}>
                    <Image
                      className={styles.cover}
                      src={industry.image}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 90vw, 600px"
                    />
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="odoo-editions-heading">
          <div className={styles.inner}>
            <Intro
              id="odoo-editions-heading"
              title={"The right edition starts with your organization's requirements"}
              text={"We assess functions, customizations, integrations and total cost before choosing an edition or upgrading, instead of starting from one assumption for every organization."}
            />
            <Reveal className={styles.centered}>
              <ServiceAction className={styles.pill}>{"Discuss choosing the right edition"}</ServiceAction>
            </Reveal>
            <ul className={styles.editions}>
              {EDITIONS.map((edition, index) => (
                <Reveal as="li" key={edition.name} className={styles.edition} delay={index * 80}>
                  <p className={styles.editionName} lang="en" dir="ltr">
                    {edition.name}
                  </p>
                  <h3 className={styles.editionTitle}>{edition.title}</h3>
                  <p className={styles.editionText}>{edition.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="odoo-process-heading">
          <div className={styles.inner}>
            <Intro
              id="odoo-process-heading"
              title={"From understanding the business to operations and improvement"}
              text={"Analysis, development, testing and support, with clear deliverables and defined responsibilities at every stage."}
            />
            <StepsAccordion steps={STEPS} collapsed={150} />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="odoo-insights-heading">
          <div className={styles.inner}>
            <Intro
              id="odoo-insights-heading"
              title={"Applied experience and specialist insight"}
              text={"Our experience shows in our projects, industry applications and specialist content on Odoo upgrades, automation and process improvement. We start the conversation with what suits your organization, and work out with you what needs implementing, developing or integrating."}
            />
            <ul className={styles.topics}>
              {TOPICS.map((topic, index) => (
                <Reveal as="li" key={topic} className={styles.topic} delay={index * 60}>
                  <h3 className={styles.topicTitle}>{topic}</h3>
                  <p className={styles.topicText}>{"Topics for discussing how Odoo is applied and developed in your business."}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="odoo-faq-heading">
          <div className={styles.inner}>
            <Reveal as="h2" id="odoo-faq-heading" className={styles.title}>
              {" Frequently asked questions "}</Reveal>
            <FaqAccordion items={QUESTIONS} />
          </div>
        </section>

        <section className={styles.cta} aria-labelledby="odoo-closing-heading">
          <div className={styles.ctaCard}>
            <Reveal className={styles.ctaCopy}>
              <h2 id="odoo-closing-heading" className={styles.ctaTitle}>
                {" Develop your business system with Transformix "}</h2>
              <p className={styles.ctaText}>
                {" Whether you are starting with Odoo, developing an existing system or looking for an industry solution, we help you define the implementation, customization and support scope that suits your organization. "}</p>
            </Reveal>
            <Reveal className={styles.ctaForm} delay={80}>
              <ServiceRequestForm id="odoo-request" title={"Request details"} form="odoo" path="business" />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
