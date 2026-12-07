import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/english/components/sections/Footer";
import { Navbar } from "@/english/components/sections/Navbar";
import { ServiceRequestForm } from "@/english/components/services/ServiceRequestForm";
import { FaqAccordion } from "@/english/components/servicesV2/FaqAccordion";
import { StepsAccordion } from "@/english/components/impact/StepsAccordion";
import {
  CtaLink,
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
  title: "Transformix GBS — Technology-Global Business Services | Transformix",
  description:
    "We deliver technology projects for technology companies and their partners, and we develop, run and maintain systems and manage digital operations for organizations.",
};

/* Figma 5290:27761 — Transformix GBS. The artboard is drawn left to right, so
   every row below lists its items in reading order, from the right. The
   page's own navbar and footer are the site's. */

const FORM = "gbs-request";

/** A call that drops to the request form with an answer chosen. */
const ask = (label: string, values?: Cta["values"]): Cta => ({ label, href: `#${FORM}`, values });

/* The five service groups (5308:1675), each with its own photo. */
const SERVICES: readonly Row[] = [
  {
    image: "/images/services/gbs-v2/service-1.jpg",
    title: "Outsourced technology project delivery",
    text: "We build software, applications, platforms, integrations and tests, and develop specific components for technology companies, their partners and institutions. We work through defined projects or ongoing teams, and under the partner's brand when agreed.",
    cta: ask("Learn about the service", { interest: "projects" }),
  },
  {
    image: "/images/services/gbs-v2/service-2.jpg",
    title: "Technology management and operations",
    text: "We maintain, update and run websites, applications and systems, including support, integrations, testing, incident handling and performance monitoring. We work as an external team or an extension of your current team.",
    cta: ask("Learn about the service", { interest: "tech-ops" }),
  },
  {
    image: "/images/services/gbs-v2/service-3.jpg",
    title: "Business process management and operations",
    text: "We run operations inside ERP and CRM systems: invoices, orders, records, inventory, data, and administrative and accounting support, within the client's approved permissions and controls.",
    cta: ask("Learn about the service", { interest: "business-ops" }),
  },
  {
    image: "/images/services/gbs-v2/service-4.jpg",
    title: "Commerce and digital business operations",
    text: "We run stores, platforms, bookings, products, content, orders, support, campaigns and reports, and connect payments, inventory, accounting and shipping to suit the business.",
    cta: ask("Learn about the service", { interest: "digital-ops" }),
  },
  {
    image: "/images/services/gbs-v2/service-5.jpg",
    title: "Technology leadership and advisory",
    text: "We manage the client's technology teams, oversee vendors and projects, and review architecture, performance and development plans. We provide external leadership, a fractional CTO or periodic advice as needed.",
    cta: ask("Learn about the service", { interest: "leadership" }),
  },
];

/* 5290:27787 — who the services are for. */
const AUDIENCES: readonly Info[] = [
  {
    icon: "code",
    title: "Technology and software companies",
    text: "Delivering whole projects or parts of them, including development, integration, testing, maintenance and support. We can work white-label under the partner's brand, under a clear agreement.",
    cta: ask("Discuss your delivery needs", { activity: "tech" }),
  },
  {
    icon: "briefcase",
    title: "Companies and institutions",
    text: "We develop the ERP and CRM systems behind your operations, then run applications, transactions, invoices, orders and data on an ongoing basis within an agreed scope.",
    cta: ask("Explore running your operations", { activity: "enterprise" }),
  },
  {
    icon: "store",
    title: "Digital business and e-commerce",
    text: "Technical and operational support for stores and platforms, covering maintenance, content, orders, invoices, campaigns and integrations, so the sales and service experience runs as one.",
    cta: ask("Discuss running your platform", { activity: "digital" }),
  },
  {
    icon: "users",
    title: "Organizations with in-house technology teams",
    text: "Managing the teams you already have, part-time technology leadership, periodic reviews of solutions and projects, and specialist advice, without hiring a full technology management team.",
    cta: ask("Discuss technology leadership", { activity: "inhouse" }),
  },
];

/* 5290:27831 — the four ways of working, in reading order. */
const MODELS = [
  { title: "A defined project", text: "A clear scope, defined deliverables and an agreed timeline." },
  { title: "A dedicated team", text: "Specialists working on your priorities while your team directs the work." },
  { title: "A managed service", text: "An end-to-end service with agreed deliverables, performance and service levels." },
  { title: "Part-time technology leadership", text: "Leading the team and reviewing plans periodically, without a full-time leader." },
];

/* 5290:27848 — the dedicated team beside the managed service. */
const COMPARISON = [
  {
    title: "The dedicated team",
    rows: [
      { label: "What do you get?", text: "The time and expertise of a team of specialists." },
      { label: "Who sets the priorities?", text: "You or your team set the priorities and direct the work." },
      { label: "What is our role?", text: "Providing the talent and coordinating resources under the contract." },
      { label: "An example", text: "Two developers working within a software company's team." },
    ],
  },
  {
    title: "The managed service",
    rows: [
      { label: "What do you get?", text: "A service, deliverables and an agreed level of performance." },
      { label: "Who runs the day-to-day work?", text: "Transformix runs the service day to day." },
      { label: "What is our role?", text: "Delivery, follow-up, improvement and escalation when needed." },
      { label: "An example", text: "Monthly e-commerce management covering maintenance and operations." },
    ],
  },
];

/* 5290:27882 */
const REASONS: readonly Info[] = [
  {
    icon: "layers",
    title: "Engineering and operations expertise in one ecosystem",
    text: "We bring together software and application development, enterprise systems, e-commerce and business operations; we don't just supply people, we connect technical expertise with operations.",
  },
  {
    icon: "trending",
    title: "Flexible in size and responsibility",
    text: "Start with a small scope, then grow into ongoing collaboration or full management of the service. The team's size and responsibilities evolve with the needs of the business.",
  },
  {
    icon: "link",
    title: "We start with your current systems",
    text: "We review the technologies and processes in place to find opportunities for support, integration and improvement, without assuming that replacing the system is the first answer.",
  },
  {
    icon: "shield-check",
    title: "Operations built on governance and performance",
    text: "Clear permissions, deliverables, documentation, service levels and reports, using automation and AI where they fit.",
  },
];

/* 5290:27897 */
const SECTORS: readonly Info[] = [
  {
    icon: "code",
    title: "Technology and software",
    text: "Project delivery, testing, support and specialist teams.",
  },
  {
    icon: "heart",
    title: "Associations and institutions",
    text: "Managing memberships, platforms and administrative operations.",
  },
  {
    icon: "cart",
    title: "E-commerce & Retail",
    text: "Running stores, orders, products and digital support.",
  },
  {
    icon: "building",
    title: "Real estate and facilities",
    text: "Platforms, requests, tickets and operational data.",
  },
  {
    icon: "truck",
    title: "Trade and distribution",
    text: "Systems, procurement, inventory and invoicing.",
  },
  {
    icon: "plane",
    title: "Tourism, hospitality and bookings",
    text: "Availability, systems and the digital operations behind the service.",
  },
];

/* 5308:2775 — 01 sits at the right, each step with its own photo. */
const STEPS = [
  { title: "We understand the need", text: "We review the scope of work and current systems.", image: "/images/services/gbs-v2/step-1.jpg" },
  { title: "We choose the model", text: "A project, a team, a managed service or part-time leadership.", image: "/images/services/gbs-v2/step-2.jpg" },
  { title: "We set the agreement", text: "Roles, deliverables, timing and service levels.", image: "/images/services/gbs-v2/step-3.jpg" },
  { title: "We start delivery", text: "Teams, tools, knowledge transfer and integration.", image: "/images/services/gbs-v2/step-4.jpg" },
  { title: "We track performance", text: "We review results and opportunities to improve.", image: "/images/services/gbs-v2/step-5.jpg" },
];

/* 5306:2030 */
/* Figma 5321:4902 — two blog cards, in reading order (the artboard lists them
   left to right). */
const ARTICLES = [
  {
    image: "/images/services/gbs-v2/article.jpg",
    category: "Global Business Services",
    title: "Outsourcing and shared services: redesigning operating costs and strengthening business agility",
    text: "Cutting costs is no longer the whole question; what matters is the ability to redeploy resources and scale teams up or down. How do you design a more flexible operating model?",
  },
  {
    image: "/images/services/gbs-v2/article-2.png",
    category: "Digital Transformation",
    title: "Employees change… how does your organization keep its knowledge and grow it?",
    text: "As employees and systems change, technology supports the continuity of knowledge within the organization. Learn the role of internal learning in understanding the work, mastering it, and preparing employees to teach their colleagues.",
  },
];

const QUESTIONS = [
  {
    question: "Does Transformix work with other technology companies?",
    answer: "Yes. We deliver complete projects or parts of them and provide specialist teams and maintenance and support services, including white-label work under a clear agreement.",
  },
  {
    question: "Can you be our company's external technology team?",
    answer: "Yes. We develop, run and support applications, websites and systems within agreed responsibilities and service levels.",
  },
  {
    question: "Can you manage the technology team we already have?",
    answer: "Yes. We provide external or part-time technology leadership, overseeing teams and vendors, reviewing solutions and projects, and setting development plans.",
  },
  {
    question: "Do you offer ERP operations, accounting and invoicing services?",
    answer: "We configure the systems and run the agreed operations, including support for accounting, invoicing, orders and data. Statutory responsibilities and approvals remain with the authorized parties, within the client's permissions and controls.",
  },
  {
    question: "What is the difference between a dedicated team and a managed service?",
    answer: "With a dedicated team, you or your team manage the specialists' priorities and work. With a managed service, Transformix manages the service, its deliverables and its performance as agreed.",
  },
  {
    question: "Can we start with one project and then move to ongoing operations?",
    answer: "Yes. You can start with a defined project, then move to operations, maintenance or ongoing support, or widen the collaboration gradually.",
  },
  {
    question: "How is the cost of collaboration set?",
    answer: "By the scope of work, the size of the team or the deliverables required, operational coverage, systems, integrations and service levels. The model and cost are set in an agreement that fits the collaboration.",
  },
];

/** /services/gbs (Figma 5290:27761) — Transformix GBS: outsourced delivery,
    managed operations and technology leadership. */
export default function GbsPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${v2.main}`}>
        <V2Banner
          id="gbs-heading"
          image="/images/services/gbs-v2/banner.jpg"
          title={"The technology and operations team that works with your business"}
          text={"We deliver technology projects for technology companies and their partners, and we develop, run and maintain systems and manage digital operations for organizations. We work as your external technology team, as an extension of your current team, or as a partner responsible for running a complete service."}
          actions={[{ cta: ask("Discuss the right collaboration model"), look: "light" }]}
        />

        <V2Section id="services" labelledBy="gbs-services-heading">
          <V2Intro
            id="gbs-services-heading"
            title={"GBS services"}
            text={
              <>
                <p>
                  {" Five service groups, organized around the work you want to hand over. They can be combined in one agreement that brings delivery, operations and leadership together. "}</p>
                <p>
                  {" Technology is part of the operating model, where we use ERP and CRM systems, the cloud, collaboration tools, data, automation and artificial intelligence where they add real value to the work. We set data protection, governance and the responsibilities of the parties within the operating model, not as separate add-ons. "}</p>
              </>
            }
          />
          <V2Rows items={SERVICES} />
        </V2Section>

        <V2Section labelledBy="gbs-audience-heading">
          <V2Intro
            id="gbs-audience-heading"
            title={"Who are GBS services for?"}
            text={
              <p>
                {" We shape our services around what you need: delivering a project, an ongoing capability, a fully managed service, or leadership for your current technology team. "}</p>
            }
          />
          <V2Info items={AUDIENCES} />
        </V2Section>

        <V2Section labelledBy="gbs-models-heading">
          <V2Intro id="gbs-models-heading" title={"How can we work with your company?"} />
          <ul className={v2.models}>
            {MODELS.map((model, index) => (
              <Reveal as="li" key={model.title} className={`${v2.info} ${v2.infoWhite}`} delay={index * 60}>
                <h3 className={v2.infoTitle}>{model.title}</h3>
                <p className={v2.infoText}>{model.text}</p>
              </Reveal>
            ))}
          </ul>
        </V2Section>

        <V2Section labelledBy="gbs-compare-heading">
          <V2Intro
            id="gbs-compare-heading"
            title={"Dedicated team or managed service?"}
            text={
              <p>
                {" The choice isn't only about team size; it's about who manages the priorities and who is responsible for operations and results. "}</p>
            }
          />
          <div className={v2.compare}>
            {COMPARISON.map((model, index) => (
              <Reveal key={model.title} className={v2.compareCard} delay={index * 80}>
                <h3 className={v2.infoTitle}>{model.title}</h3>
                {model.rows.map((row) => (
                  <div key={row.label} className={v2.dimension}>
                    <h4 className={v2.infoLabel}>{row.label}</h4>
                    <p className={v2.infoText}>{row.text}</p>
                  </div>
                ))}
              </Reveal>
            ))}
          </div>
        </V2Section>

        <V2Section labelledBy="gbs-why-heading">
          <V2Intro id="gbs-why-heading" title={"Why Transformix GBS?"} />
          <V2Info items={REASONS} />
        </V2Section>

        <V2Section labelledBy="gbs-sectors-heading">
          <V2Intro
            id="gbs-sectors-heading"
            title={"Sectors we serve"}
            text={
              <p>
                {" Examples of sectors and areas of collaboration we can support, not a list of clients or project results. "}</p>
            }
          />
          <V2Info items={SECTORS} />
        </V2Section>

        <V2Section labelledBy="gbs-process-heading">
          <V2Intro id="gbs-process-heading" title={"From defining the need to operations"} />
          <StepsAccordion steps={STEPS} collapsed={150} />
        </V2Section>

        <V2Section labelledBy="gbs-faq-heading">
          <V2Intro id="gbs-faq-heading" title={"Frequently asked questions"} />
          <FaqAccordion items={QUESTIONS} />
        </V2Section>

        <V2Section id={FORM} labelledBy="gbs-closing-heading">
          <div className={v2.closing}>
            <Reveal className={v2.closingCopy}>
              <h2 id="gbs-closing-heading" className={`${v2.title} ${v2.titleBlue}`}>
                {" Technology and operations collaboration that fits your business "}</h2>
              <p className={v2.lead}>
                {" Whether you are a technology company looking for a delivery partner, an institution that needs an external team, or a digital business that needs end-to-end operations, we choose the model around your goals, systems and needs. Expertise and teams across Egypt, Saudi Arabia and the UAE, with remote and distributed delivery as agreed. "}</p>
            </Reveal>
            <Reveal className={v2.closingForm} delay={120}>
              <ServiceRequestForm id="gbs-form" title={"Request details"} form="gbs" path="outsourcing" />
            </Reveal>
          </div>
        </V2Section>

        <V2Section labelledBy="gbs-articles-heading">
          <V2Intro id="gbs-articles-heading" title={"Related articles"} />
          <ul className={v2.articles}>
            {ARTICLES.map((article, index) => (
              <Reveal as="li" key={article.title} className={v2.article} delay={index * 80}>
                <div className={v2.articleMedia}>
                  <Image
                    className={v2.photo}
                    src={article.image}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 90vw, 580px"
                  />
                </div>
                <div className={v2.articleBody}>
                  <p className={v2.articleCategory}>{article.category}</p>
                  <p className={v2.articleAuthor}>
                    <Image src="/images/services/v2-icons/icon-users.svg" alt="" width={16} height={16} />
                    {" By Dr. Islam Gad "}</p>
                  <h3 className={v2.articleTitle}>{article.title}</h3>
                  <p className={v2.articleText}>{article.text}</p>
                </div>
                <div className={v2.articleFooter}>
                  <CtaLink cta={{ label: "Read the article", href: "/en/community/insights" }} look="link" />
                </div>
              </Reveal>
            ))}
          </ul>
        </V2Section>
      </main>
      <Footer />
    </>
  );
}
