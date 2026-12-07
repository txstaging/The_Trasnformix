import type { Metadata } from "next";
import Image from "next/image";
import { academies, SectionIntro, Split } from "@/english/components/academies/AcademiesKit";
import { CreativeIntro, CreativeNav, creativePage, SectorBanner } from "@/english/components/creative/CreativeKit";
import { RequestClosing } from "@/english/components/creative/redesign/RequestClosing";
import { ServiceCards } from "@/english/components/creative/redesign/ServiceCards";
import { StepsAccordion } from "@/english/components/impact/StepsAccordion";
import { CapabilityCards, EngagementCards, ExperienceGrid } from "@/english/components/creative/ux-ui/UxUiParts";
import styles from "@/english/components/creative/ux-ui/UxUi.module.css";
import { FaqAccordion } from "@/english/components/impact/FaqAccordion";
import { Footer } from "@/english/components/sections/Footer";
import { Navbar } from "@/english/components/sections/Navbar";
import { Reveal } from "@/english/components/ui/Reveal";
import flow from "@/english/components/ui/SectionFlow.module.css";
import { tajawal } from "@/lib/fonts";

const IMAGES = "/images/creative/redesign";

export const metadata: Metadata = {
  title: "User Experience and Digital Interface Design | Transformix",
  description:
    "Designing the digital experience is a decision that affects how easy a product is to use, how efficient its procedures are, and how well it serves customers and employees. Transformix provides design that combines a precise understanding of the business with user experience expertise and the beauty of interfaces, so that information, services and functions become clearer and more responsive to their users' needs.",
};

/* Figma 4845:7043, in reading order (01 on the start edge). */
const PILLARS = [
  { icon: "/icons/creative/pillar-briefcase.svg", title: "Organizational goals", chips: ["Product", "Operations", "Priorities"] },
  { icon: "/icons/creative/pillar-users.svg", title: "User needs", chips: ["Research", "Journeys", "Usability"] },
  { icon: "/icons/creative/pillar-layers.svg", title: "Design ready to implement", chips: ["Interfaces", "Prototypes", "Components"] },
] as const;

/* Figma 5307:44358: eight service cards, each with its own photo. The artboard
   gives the copy alone, so the "possible outputs" lines of the earlier frame
   are gone. */
const SERVICE_IMAGES = ["1a11b.jpg", "a87a5.jpg", "7342d.jpg", "c57cb.jpg", "84bd3.jpg", "1f90e.jpg", "f248e.jpg", "3f798.jpg"];

const SERVICES = [
  {
    title: "User experience strategy",
    text: "A user experience strategy defines the role a product plays in the organization's business, and what each user needs to complete their tasks clearly. We review the product's goals, user roles and core processes, and set the design principles and development priorities on which later decisions rest.",
  },
  {
    title: "Digital interface design",
    text: "Designing professional interfaces for websites, apps, dashboards and enterprise platforms, organizing elements, information and interactive states in keeping with the product's identity and functions. The designs take account of different devices, the nature of use and permissions, and provide enough detail to move to technical implementation.",
  },
  {
    title: "User journeys and information architecture",
    text: "Organizing services, content and functions into paths that are easy to understand and use, including registration, purchase, booking, approvals and order management. We handle multi-role product experiences, where the needs of the customer, the employee, the supervisor and management differ.",
  },
  {
    title: "Prototypes and interactive design",
    text: "Testable models that reveal early how interaction and usage paths will look before development resources are committed. These models let decision-makers and technical teams discuss the options, make sure the requirements are clear and absorb feedback.",
  },
  {
    title: "User experience evaluation and usability testing",
    text: "Evaluating the experience of existing websites and apps to uncover obstacles in navigation, search and completing procedures, reviewing the available feedback and data and running usability tests when agreed. Improvement opportunities are ranked by the importance of the task and its impact on the experience.",
  },
  {
    title: "User research and requirements discovery",
    text: "Studying the audience, contexts of use and actual needs through interviews, surveys, observing use and analyzing similar products, according to the project's scope. The research findings turn into specific design decisions, instead of relying on impressions and personal preferences alone.",
  },
  {
    title: "Design systems and digital components",
    text: "Building component libraries and design rules that make it easier to develop digital products and keep interfaces clear across screens and teams. They include components, colors, typefaces, interactive states and guidelines for using them, taking account of the handover requirements for development teams.",
  },
  {
    title: "Multilingual design and accessibility",
    text: "Designing interfaces that respect Arabic's direction and the particular needs of a multilingual experience, with attention to text clarity, contrast, navigation and form use. The level of accessibility requirements and their testing is set according to the nature of the product and the scope of the contract.",
  },
].map((item, index) => ({
  title: item.title,
  text: item.text,
  image: `${IMAGES}/${SERVICE_IMAGES[index]}`,
  /* The fifth card hugs its copy on the artboard (375px); the rest are 505. */
  height: index === 4 ? 375 : undefined,
}));

/* Figma 4846:7040, in reading order (row by row from the start edge). */
const EXPERIENCES = [
  { icon: { src: "/icons/creative/ux-apps.svg", size: 26 }, title: "Digital applications", text: "Experiences suited to phones and tablets and to the demands of everyday interaction." },
  { icon: { src: "/icons/creative/ux-website.svg", size: 26 }, title: "Corporate and commercial websites", text: "Clear pages that present services and make it easy to find information and get in touch." },
  { icon: { src: "/icons/creative/ux-dashboard.svg", size: 26 }, title: "Enterprise systems and dashboards", text: "Interfaces for operations, approvals, data, roles and permissions." },
  { icon: { src: "/icons/creative/ux-cart.svg", size: 26 }, title: "E-commerce and digital marketplaces", text: "Search, comparison, purchase and order management journeys for users and sellers." },
  { icon: { src: "/icons/creative/ux-booking.svg", size: 26 }, title: "Booking and service platforms", text: "Experiences for discovery, booking, payment and self-service." },
  { icon: { src: "/icons/academies/graduation.svg", size: 26 }, title: "Education and training", text: "Experiences for learners, trainers and administrators, content and assessments." },
] as const;

/* Figma 5311:4608 (V2/Steps Accordion — UI/UX): 01 sits at the start edge,
   each step with its own photo. */
const STEPS = [
  { title: "Understanding the project's requirements", text: "Reviewing business goals, user roles, processes and technical constraints.", image: `${IMAGES}/4a6bf.jpg` },
  { title: "Building the user experience", text: "Organizing information, paths, diagrams and prototypes.", image: `${IMAGES}/529f1.jpg` },
  { title: "Designing interfaces and interactions", text: "Developing the screens, components and different states, and tying them to the product's identity.", image: `${IMAGES}/7f021.jpg` },
  { title: "Review, testing and handover", text: "Verifying usability according to the scope, and approving the files and specifications handed to development teams.", image: `${IMAGES}/fe0b6.jpg` },
] as const;

/* Figma 4846:7237, in reading order. */
const ENGAGEMENTS = [
  {
    icon: "/icons/creative/repeat.svg",
    title: "Redesigning an existing product",
    text: "Reviewing the experience and developing the paths and interfaces according to agreed priorities.",
    image: `${IMAGES}/51508.jpg`,
    alt: "A hand on a keyboard in front of screens showing data dashboards",
  },
  {
    icon: "/icons/creative/sparkles.svg",
    title: "Designing a new product",
    text: "Defining the product experience, the interfaces, the interactive prototypes and the approved files.",
    image: `${IMAGES}/462ed.jpg`,
    alt: "A tablet showing a digital product interface beside a glowing model",
  },
  {
    icon: "/icons/academies/users.svg",
    title: "Supporting product teams",
    text: "Carrying out specialized design tasks in collaboration with the organization's teams or developers.",
    image: `${IMAGES}/df08e.jpg`,
    alt: "A designer and a developer reviewing a code screen together",
  },
  {
    icon: "/icons/creative/shield-check-24.svg",
    title: "User experience evaluation",
    text: "A specialist report showing improvement opportunities, their importance and suitable recommendations.",
    image: `${IMAGES}/d91c6.jpg`,
    alt: "A specialist pointing at data on a computer screen",
  },
] as const;

/* Questions 2 to 5 are drawn collapsed, so their answers are not in the artboard. */
const QUESTIONS = [
  {
    question: "What is the difference between user experience and interface design?",
    answer:
      "User experience design defines the product's logic, how it is used, and how its tasks and information are organized, while interface design is concerned with the visual and interactive elements the user deals with.",
  },
  {
    question: "Can we contract for design without software development?",
    answer:
      "Yes. Design can be contracted as an independent service, with its files and specifications handed to your team or to other developers, or software development can be added within another project with a defined scope.",
  },
  {
    question: "Can an existing product be improved instead of being fully redesigned?",
    answer:
      "Yes. The work usually starts by evaluating the existing experience and identifying the most important obstacles, then developing the paths and interfaces that deserve improvement according to agreed priorities, without needing to redesign everything.",
  },
  {
    question: "Do you support Arabic and multilingual design?",
    answer:
      "Yes. We design interfaces that respect Arabic's direction and the particular needs of a multilingual experience, with attention to text clarity, contrast, navigation and form use.",
  },
  {
    question: "What are the deliverables of a design project?",
    answer:
      "Deliverables vary with the scope, and may include user journeys and content structure, diagrams and interactive prototypes, responsive interface designs, a component library, an evaluation report, and handover specifications for development teams.",
  },
];

/** Figma 4843:6923 — تصميم تجربة المستخدم والواجهات الرقمية (desktop 1440). */
export default function UxUiPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${creativePage} ${tajawal.variable}`}>
        <CreativeNav current="uiux" />

        <SectorBanner
          id="uiux-banner-heading"
          image={`${IMAGES}/19989.jpg`}
          focus="50% 28%"
          className={styles.banner}
          title={"Digital user experience and interface design"}
          text={"Designing the digital experience is a decision that affects how easy a product is to use, how efficient its procedures are, and how well it serves customers and employees. Transformix provides design that combines a precise understanding of the business with user experience expertise and the beauty of interfaces, so that information, services and functions become clearer and more responsive to their users' needs."}
          actions={[{ label: "Discuss your design project", tone: "inverse" }]}
        />

        {/* Figma 5307:44299: a 580 × 532 photo under a blue tint, the copy beside it. */}
        <section className={`${academies.section} ${styles.compact}`} aria-labelledby="uiux-overview-heading">
          <div className={styles.overview}>
            <div className={styles.overviewCopy}>
              <Reveal as="h2" id="uiux-overview-heading" className={styles.subtitle}>
                {" Digital experiences that raise the quality of the product and give every interaction clear value. "}</Reveal>
              <Reveal className={styles.overviewText} delay={80}>
                <p>
                  {" Our expertise covers websites, apps, platforms, business systems and dashboards, with attention to Arabic and multilingual experiences, accessibility, and thoughtful integration with software engineering teams. "}</p>
                <p>
                  <span className={styles.valueLabel}>{"The value of the service"}</span> {" Improving the clarity of the usage journey, defining product requirements more precisely, and supporting collaboration between decision-makers and the design and development teams, with the option to evaluate choices before they are built in code. "}</p>
              </Reveal>
            </div>
            <Reveal className={styles.overviewMedia} delay={80}>
              <Image
                className={styles.overviewImage}
                src={`${IMAGES}/be6df.jpg`}
                alt={"A manager presenting a digital performance dashboard on a large screen"}
                fill
                sizes="(max-width: 1024px) 90vw, 580px"
              />
              <span className={styles.overviewTint} aria-hidden="true" />
            </Reveal>
          </div>
        </section>

        <section className={academies.section} aria-labelledby="uiux-framework-heading">
          <Reveal className={styles.frameworkHead}>
            <h2 id="uiux-framework-heading" className={styles.frameworkTitle}>
              {" How do experience design capabilities fit together? "}</h2>
            <p className={styles.frameworkLead}>{"One system that brings together business value, user experience and readiness for implementation"}</p>
          </Reveal>
          <CapabilityCards items={PILLARS} />
        </section>

        <section className={`${academies.section} ${styles.compact}`} aria-labelledby="uiux-capabilities-heading">
          <CreativeIntro
            id="uiux-capabilities-heading"
            title={"Our digital experience design capabilities"}
            text={"We offer independent or linked design services, and the project's scope determines the research, analysis, design and testing it needs. The order of presentation below follows how clear the commercial value is to the client, not the chronological sequence of delivery."}
          />
          <ServiceCards items={SERVICES} />
        </section>

        <section className={academies.section} aria-labelledby="uiux-experiences-heading">
          <CreativeIntro id="uiux-experiences-heading" title={"Digital experiences for diverse products and businesses"} />
          <ExperienceGrid items={EXPERIENCES} />
        </section>

        <section className={academies.section} aria-labelledby="uiux-method-heading">
          <CreativeIntro id="uiux-method-heading" title={"Our process"} blue />
          <Reveal>
            <StepsAccordion steps={STEPS} />
          </Reveal>
        </section>

        <section className={academies.section} aria-labelledby="uiux-integration-heading">
          <Split
            photo={{
              src: `${IMAGES}/063e9.jpg`,
              alt: "A designer and a developer reviewing a code screen together",
              height: 400,
              shade: 0,
            }}
            far
          >
            <h2 id="uiux-integration-heading" className={academies.title}>
              {" Design and technical engineering "}</h2>
            <p className={academies.leadDark}>
              {" Transformix's expertise in software and enterprise systems enables practical collaboration between design and development teams, taking implementation requirements into account while shaping the experience. Design can be contracted as an independent service, or software development can be added within another project with a defined scope. "}</p>
            <p className={academies.leadDark}>
              {" We care about the experiences of complex systems and multi-role products, and our scope is not limited to marketing sites and introductory pages. "}</p>
          </Split>
        </section>

        <section className={`${academies.section} ${styles.band}`} aria-labelledby="uiux-engagement-heading">
          <CreativeIntro id="uiux-engagement-heading" title={"Collaboration models and deliverables"} />
          <EngagementCards items={ENGAGEMENTS} />
        </section>

        <section className={academies.section} aria-labelledby="uiux-faq-heading">
          <SectionIntro id="uiux-faq-heading" title={"Frequently asked questions"} start />
          <FaqAccordion items={QUESTIONS} />
        </section>

        <section className={`${academies.section} ${styles.compact}`} aria-labelledby="uiux-closing-heading">
          <RequestClosing
            id="uiux-closing-heading"
            formId="uiux-request"
            title={"A digital experience worth designing with care"}
            text={"Share the product idea or a link to the current experience, so we can discuss the design scope, the capabilities required and the options that suit your team and your users."}
          />
        </section>
      </main>
      <Footer />
    </>
  );
}
