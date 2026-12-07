import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/english/components/sections/Footer";
import { Navbar } from "@/english/components/sections/Navbar";
import { ServiceRequestForm } from "@/english/components/services/ServiceRequestForm";
import { FaqAccordion } from "@/english/components/servicesV2/FaqAccordion";
import { StepsAccordion } from "@/english/components/impact/StepsAccordion";
import { V2Banner, V2Intro, V2Rows, V2Section, v2, type Cta, type Row } from "@/english/components/servicesV2/V2";
import { Reveal } from "@/english/components/ui/Reveal";
import flow from "@/english/components/ui/SectionFlow.module.css";
import { EXTRA_SERVICES, getServiceWebsite } from "@/english/lib/serviceNavigation";

export const metadata: Metadata = {
  title: "Software Engineering and Custom Solution Development | Transformix",
  description:
    "Software engineering and digital solution development, from building custom systems and applications to developing and running digital products and platforms.",
};

/* Figma 5331:58883 — هندسة البرمجيات والتطبيقات. The artboard is drawn left to
   right, so every row below lists its items in reading order, from the right.
   The page's own navbar and footer are the site's. */

const FORM = "software-request";
const MOBILE_WEBSITE = EXTRA_SERVICES.find((service) => service.key === "mobile")!.website;

/** A call that drops to the request form with an answer chosen. */
const ask = (label: string, values?: Cta["values"]): Cta => ({ label, href: `#${FORM}`, values });

/** The two capabilities with sites of their own lead there. */
const visit = (label: string, href: string): Cta => ({ label, href, external: true });

/* 5331:58890 — the six capabilities, each with its own photo. */
const CAPABILITIES: readonly Row[] = [
  {
    image: "/images/services/software-v2/service-1.jpg",
    title: "Custom systems and software",
    text: "We design and build enterprise systems and custom software around your operations and business requirements, including customer and partner portals, operations management applications, dashboards and multi-user systems.",
    cta: ask("Learn about the service", { interest: "custom" }),
  },
  {
    image: "/images/services/software-v2/service-2.jpg",
    title: "Mobile applications",
    text: "We design and build iOS and Android apps, native or cross-platform, connected to enterprise systems, databases and digital services.",
    cta: visit("Learn about the service", MOBILE_WEBSITE),
  },
  {
    image: "/images/services/software-v2/service-3.jpg",
    title: "Digital product engineering",
    text: "We partner with organizations, technology companies and entrepreneurs to develop digital products, from designing the technical architecture and building prototypes to developing, launching and improving production releases. This includes white-label models and technical development partnerships.",
    cta: ask("Learn about the service", { interest: "product" }),
  },
  {
    image: "/images/services/software-v2/service-4.jpg",
    title: "System integration and application modernization",
    text: "We build APIs and integrations between systems and applications, and modernize existing software and improve its performance. Our work includes connecting applications to ERP and CRM systems and external platforms while making use of existing components.",
    cta: ask("Learn about the service", { interest: "integration" }),
  },
  {
    image: "/images/services/software-v2/service-5.jpg",
    title: "Testing, quality and ongoing support",
    text: "We provide software testing and quality assurance, defect resolution, update management, and ongoing maintenance and development, in line with project requirements and agreed service levels.",
    cta: ask("Learn about the service", { interest: "quality" }),
  },
  {
    image: "/images/services/software-v2/service-6.jpg",
    title: "Platforms and web applications",
    text: "We build web platforms and digital applications, from interface and user experience design to back-end systems, databases and admin dashboards. Our capabilities include multi-user platforms, online services, cloud applications and the integrations around them.",
    cta: visit("Learn about the service", getServiceWebsite("web")),
  },
];

/* 5308:2183 — 01 sits at the right, each step with its own photo. */
const STEPS = [
  {
    title: "Software development partner",
    text: "Delivering complete projects for technology companies and business partners, including white-label work.",
    image: "/images/services/software-v2/step-1.jpg",
  },
  {
    title: "Dedicated engineering teams",
    text: "Specialists and development teams working with the client's team or under its lead, as the project requires.",
    image: "/images/services/software-v2/step-2.jpg",
  },
  {
    title: "End-to-end project development",
    text: "From defining requirements and engineering design to development, testing and delivery, within a defined scope.",
    image: "/images/services/software-v2/step-3.jpg",
  },
  {
    title: "Ongoing development and support",
    text: "Ongoing maintenance, development and updates under operations and support agreements.",
    image: "/images/services/software-v2/step-4.jpg",
  },
];

/* 5331:58904 — right to left. Each icon keeps its own drawn size inside the
   64px slot. */
const TECHNOLOGIES = [
  { icon: "research", width: 51.8188, height: 53, title: "Research and development", text: "Prototypes and testing new ideas and solutions." },
  { icon: "creative", width: 45, height: 54, title: "Design and creativity", text: "User experience, interfaces and digital identity." },
  { icon: "software", width: 65, height: 49.0007, title: "Enterprise systems", text: "Integrating software with ERP and CRM systems." },
  { icon: "ai", width: 57, height: 57, title: "AI and data science", text: "Building analytics and intelligent agents into applications." },
] as const;

/* 5331:58942 */
const QUESTIONS = [
  {
    question: "Does Transformix build fully custom software?",
    answer: "Yes. We build new systems, platforms and applications to the client's requirements, and we also develop and modernize existing software.",
  },
  {
    question: "Can a software company bring in Transformix to deliver its clients' projects?",
    answer: "Yes. We can work as a technical development partner and deliver complete projects or specific components, including on a white-label basis.",
  },
  {
    question: "Can part of an existing system be developed without replacing it?",
    answer: "Yes, after reviewing the current system and identifying what can be changed or integrated and the technical constraints.",
  },
  {
    question: "Do you provide maintenance and support after the project launches?",
    answer: "Yes. Maintenance, updates and ongoing development can be agreed within a defined scope and service levels.",
  },
  {
    question: "Can you provide an engineering team to work with our current team?",
    answer: "Yes. We provide teams and specialists under an agreed working model, for a specific project or ongoing collaboration.",
  },
];

/** /services/software-engineering (Figma 5331:58883) — software engineering and
    custom solutions. */
export default function SoftwareEngineeringPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${v2.main}`}>
        <V2Banner
          id="software-heading"
          image="/images/services/software-v2/banner.jpg"
          crop={{ width: 144.7, left: -3.04, top: 11.58, size: [2164, 727] }}
          title={"Software engineering and custom solution development"}
          text={"Transformix provides software engineering and digital solution development, from building custom systems and applications to developing and running digital products and platforms. We bring together engineering expertise, user experience design and system integration, using AI and modern technology as each project requires."}
          actions={[{ cta: ask("Discuss your project with us"), look: "light" }]}
        />

        <V2Section labelledBy="software-capabilities-heading" loose>
          <V2Intro
            id="software-capabilities-heading"
            title={"Software engineering services"}
            text={<p>{"Specialized services for building, developing and maintaining software to fit your business needs."}</p>}
            large
          />
          <V2Rows items={CAPABILITIES} />
        </V2Section>

        <V2Section labelledBy="software-journey-heading">
          <V2Intro
            id="software-journey-heading"
            title={"How do we work with you?"}
            text={<p>{"We choose the delivery model based on the nature of the project, the size of the team and each party's responsibilities."}</p>}
            spaced
          />
          <StepsAccordion steps={STEPS} />
        </V2Section>

        <V2Section labelledBy="software-tech-heading">
          <V2Intro
            id="software-tech-heading"
            title={"Technologies that power your product development"}
            text={
              <p>
                {" We use multiple technologies and development frameworks according to project requirements, including Flutter, Next.js, Python, .NET and Docker, alongside databases and integration and deployment tools. We also use AI, automation and data science capabilities inside applications when needed. Linked solutions within the Transformix ecosystem "}</p>
            }
          />
          <ul className={v2.techGrid}>
            {TECHNOLOGIES.map((item, index) => (
              <Reveal as="li" key={item.title} className={v2.tech} delay={index * 60}>
                <span className={v2.techIcon} aria-hidden="true">
                  <Image
                    src={`/images/services/v2-icons/tech-${item.icon}.svg`}
                    alt=""
                    width={item.width}
                    height={item.height}
                  />
                </span>
                <h3 className={v2.techTitle}>{item.title}</h3>
                <p className={v2.infoText}>{item.text}</p>
              </Reveal>
            ))}
          </ul>
        </V2Section>

        <V2Section id={FORM} labelledBy="software-closing-heading">
          <div className={v2.closing}>
            <Reveal className={v2.closingCopy}>
              <h2 id="software-closing-heading" className={`${v2.title} ${v2.titleBlue}`}>
                {" Develop your project with Transformix "}</h2>
              <p className={v2.lead}>
                {" Whether you are building a new digital product, expanding your current systems or looking for an engineering partner to deliver your projects, Transformix provides the technical expertise and collaboration models that suit your business. "}</p>
            </Reveal>
            <Reveal className={v2.closingForm} delay={120}>
              <ServiceRequestForm id="software-form" title={"Request details"} form="software" path="technology" />
            </Reveal>
          </div>
        </V2Section>

        <V2Section labelledBy="software-faq-heading">
          <V2Intro id="software-faq-heading" title={"Frequently asked questions"} />
          <FaqAccordion items={QUESTIONS} />
        </V2Section>
      </main>
      <Footer />
    </>
  );
}
