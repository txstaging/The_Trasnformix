import type { Metadata } from "next";
import Image from "next/image";
import { Fragment } from "react";
import { Footer } from "@/english/components/sections/Footer";
import { Navbar } from "@/english/components/sections/Navbar";
import { SectorButton } from "@/english/components/sections/sectors/SectorButton";
import { ServiceAction } from "@/english/components/services/ServiceAction";
import { ServiceRequestForm } from "@/english/components/services/ServiceRequestForm";
import { Reveal } from "@/english/components/ui/Reveal";
import flow from "@/english/components/ui/SectionFlow.module.css";
import { StepsAccordion } from "@/english/components/impact/StepsAccordion";
import styles from "@/app/(english)/en/services/data-science/page.module.css";

export const metadata: Metadata = {
  title: "Data Science & Digital Intelligence | Transformix",
  description:
    "We help organizations put their data to work with operational solutions tied to clear performance indicators: AI-driven automation, forecasting and business intelligence, customer intelligence, and data foundations and governance.",
};

const IMAGES = "/images/services/data";

/* Figma 5287:23605 — the four services as full-width cards. */
const SERVICES = [
  {
    image: `${IMAGES}/service-1-v3.png`,
    title: "AI-Powered Automation & Efficiency",
    text: "We build automation flows and AI agents that carry out connected tasks across systems, with controls on permissions and monitoring: from document processing and data exchange to handling recurring requests.",
  },
  {
    image: `${IMAGES}/service-2-v3.jpg`,
    title: "Predictive & Business Intelligence",
    text: "We build models that forecast demand, sales, risk and customer behavior, and connect their results to business intelligence dashboards that show the indicators, explain changes and support day-to-day and planning decisions.",
  },
  {
    image: `${IMAGES}/service-3-v3.png`,
    title: "Personalization & Customer Intelligence",
    text: "We analyze customer data and interactions to build sharper segments, relevant recommendations and offers based on usage and buying patterns. We use opinion and sentiment analysis to understand the customer experience and improve how you communicate.",
  },
  {
    image: `${IMAGES}/service-4-v3.png`,
    title: "Data Foundations & Governance",
    text: "We design data architecture that brings information together from across the organization and organizes it for use, covering system integration, data warehouses, and quality, access and governance controls.",
  },
];

/* Figma 5287:23518 — in reading order, from the right. */
const PRINCIPLES = [
  {
    icon: `${IMAGES}/icon-chart.svg`,
    title: "We measure success by its value to the business",
    text: "Not by technical accuracy alone. We weigh feasibility and operability, how clear the results are to users, and future development needs.",
  },
  {
    icon: `${IMAGES}/icon-users.svg`,
    title: "Integrated expertise that works with your team",
    text: "Our team brings expertise in data analysis, model development and solution engineering, working alongside the operations specialists inside your organization. We combine business understanding with technical delivery to turn data into solutions people can use every day.",
  },
];

/* Figma 5287:23531, in reading order. */
const VALUE_FLOW = ["Measurable decisions and indicators", "Operational solutions and models", "Untapped sources and data"];

/* Figma 5287:23574 — the five RADAR nodes around the centre. */
const RADAR_STEPS = ["Deployment", "Approach", "Results", "Improvement", "Assess & Synthesize"];

/* 01 sits at the right, each step with its own photo (Figma 5311:6322). */
const STEPS = [
  {
    title: "Strategic alignment & scoping",
    text: "We define the decision, the performance indicators and who signs off on the results. We review data quality, budget, technical constraints and responsible-use requirements before development begins.",
    image: `${IMAGES}/step-1.jpg`,
    /* The frame's variants run 545, 560 and 545 tall, the picture at 254. */
    height: 545,
    imageTop: 254,
  },
  {
    title: "Build & deploy to production quality",
    text: "Short development cycles with continuous review. We may use an early Streamlit dashboard to test the data, the analytical logic and the user experience with the team that will use it before final rollout.",
    image: `${IMAGES}/step-2.jpg`,
    height: 560,
    imageTop: 254,
  },
  {
    title: "Measure & improve",
    text: "After launch we track the solution's performance, adoption and real results. We use the RADAR cycle to assess what was achieved, review how the work was done and identify improvements.",
    image: `${IMAGES}/step-3.png`,
    focus: "top",
    height: 545,
    imageTop: 254,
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

/** /services/data-science (Figma 5287:23510) — data science and digital
    intelligence. The page's own navbar and footer are the site's. */
export default function DataSciencePage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${styles.main}`}>
        <section className={styles.hero} aria-labelledby="data-heading">
          <div className={styles.heroMedia} aria-hidden="true">
            <Image className={styles.heroImage} src={`${IMAGES}/banner-v3.jpg`} alt="" fill preload sizes="100vw" />
          </div>
          <div className={styles.heroCopy}>
            <Reveal as="h1" id="data-heading" className={styles.heroTitle}>
              {" Beyond models: measurable business value from your data "}</Reveal>
            <Reveal as="p" className={styles.heroText} delay={60}>
              {" We help organizations make use of the data already in their systems, even when it is spread across departments or hard to collect and analyze. We build operational solutions tied to clear performance indicators that support decisions based on reliable information. "}</Reveal>
            <Reveal className={styles.heroActions} delay={120}>
              <SectorButton tone="light" className={styles.heroButton}>
                {" Discuss your project with us "}<ArrowIcon dark />
              </SectorButton>
            </Reveal>
          </div>
        </section>

        <section id="capabilities" className={styles.services} aria-labelledby="data-services-heading">
          <div className={styles.inner}>
            <Reveal as="h2" id="data-services-heading" className={styles.servicesTitle}>
              {" Our data science services "}</Reveal>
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

        <section className={styles.section} aria-labelledby="data-approach-heading">
          <div className={styles.inner}>
            <div className={styles.intro}>
              <Reveal as="h2" id="data-approach-heading" className={styles.title}>
                {" We start with the decision, not the technology "}</Reveal>
              <Reveal as="p" className={`${styles.lead} ${styles.leadNarrow}`} delay={60}>
                {" We begin by defining the decision your organization needs to support, then choose the right technical solution and measure its results once it is running. That way, data becomes an asset the organization can rely on to run and grow its business. "}</Reveal>
            </div>
            <ul className={styles.principles}>
              {PRINCIPLES.map((principle, index) => (
                <Reveal as="li" key={principle.title} className={styles.principle} delay={index * 80}>
                  <span className={styles.principleIcon} aria-hidden="true">
                    <Image src={principle.icon} alt="" width={26} height={26} />
                  </span>
                  <div className={styles.principleBody}>
                    <h3 className={styles.principleTitle}>{principle.title}</h3>
                    <p className={styles.principleText}>{principle.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
            <Reveal className={styles.valueFlow}>
              <ol className={styles.valueFlowRow}>
                {VALUE_FLOW.map((label, index) => (
                  <Fragment key={label}>
                    <li className={styles.valueStep}>
                      <span className={styles.valueNumber} dir="ltr">{index + 1}</span>
                      {label}
                    </li>
                    {index < VALUE_FLOW.length - 1 && (
                      <li className={styles.valueArrow} role="presentation" aria-hidden="true">
                        <Image src={`${IMAGES}/flow-arrow.svg`} alt="" width={20} height={20} />
                      </li>
                    )}
                  </Fragment>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        <section className={styles.stages} aria-labelledby="data-stages-heading">
          <div className={styles.stagesInner}>
            <Reveal className={styles.radar}>
              <div className={styles.radarCopy}>
                <h3 className={styles.radarTitle}>{"A continuous loop of evaluation and improvement"}</h3>
                <p className={styles.radarText}>
                  {" After improvement, evaluation starts again to begin a new loop; we review the results, the approach and the implementation continuously. "}</p>
              </div>
              <div
                className={styles.radarDiagram}
                role="img"
                aria-label={"RADAR stages: Application, Approach, Results, Improvement, Evaluation and lessons learned"}
              >
                <Image className={styles.radarRing} src={`${IMAGES}/radar-ring.png`} alt="" width={320} height={320} aria-hidden="true" />
                <span className={styles.radarCenter} aria-hidden="true">
                  <Image src={`${IMAGES}/radar-logo.svg`} alt="" width={85} height={72} />
                </span>
                {RADAR_STEPS.map((step, index) => (
                  <span className={`${styles.radarNode} ${styles[`radarNode${index + 1}`]}`} key={step} aria-hidden="true">
                    <b dir="ltr">{index + 1}</b>
                    {step}
                  </span>
                ))}
              </div>
            </Reveal>

            <div className={styles.stagesSteps}>
              <div className={styles.intro}>
                <Reveal as="h2" id="data-stages-heading" className={styles.title}>
                  {" From a clear goal to a solution that works and keeps improving "}</Reveal>
                <Reveal as="p" className={styles.lead} delay={60}>
                  {" Three connected stages: agreeing on a goal and the indicators to measure it, building and running the solution, and finally tracking and improving performance. "}</Reveal>
              </div>
              <StepsAccordion steps={STEPS} collapsed={220} />
            </div>
          </div>
        </section>

        <section className={styles.cta} aria-labelledby="data-closing-heading">
          <div className={styles.ctaCard}>
            <Reveal className={styles.ctaCopy}>
              <h2 id="data-closing-heading" className={styles.ctaTitle}>
                {" Reliable data, usable analysis "}</h2>
              <p className={styles.ctaText}>
                {" We review your data sources and your teams' needs with you, and identify the priorities that can become a deliverable, measurable project: from building the data foundation and developing analytics to running models and integrating with your existing systems. "}</p>
            </Reveal>
            <Reveal className={styles.ctaForm} delay={80}>
              <ServiceRequestForm id="data-request" title={"Request details"} form="dataScience" path="business" />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
