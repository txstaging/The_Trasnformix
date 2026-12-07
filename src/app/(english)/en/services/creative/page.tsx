import type { Metadata } from "next";
import { CreativeIntro, CreativeNav, creativePage, SectorBanner } from "@/english/components/creative/CreativeKit";
import {
  ChannelsVisual,
  hub,
  HubClosing,
  HubServices,
  LabsSplit,
  SectorCards,
  type HubService,
} from "@/english/components/creative/hub/HubKit";
import { FaqAccordion } from "@/english/components/impact/FaqAccordion";
import { StepsAccordion } from "@/english/components/impact/StepsAccordion";
import { Footer } from "@/english/components/sections/Footer";
import { Navbar } from "@/english/components/sections/Navbar";
import { ServiceRequestForm } from "@/english/components/services/ServiceRequestForm";
import { Reveal } from "@/english/components/ui/Reveal";
import flow from "@/english/components/ui/SectionFlow.module.css";
import { creativeHref } from "@/english/lib/creativeNav";
import { tajawal } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Creative & Digital Marketing | Transformix",
  description:
    "At Transformix we combine creative thinking, marketing expertise and an understanding of audience behavior to develop a digital presence that reflects your brand's personality and serves your business goals, from identity and ad campaigns to content, production and user experience.",
};

/* Figma 5331:58326 — الإبداع والتسويق الرقمي متعدد القنوات (desktop 1440). */

const SERVICES: readonly HubService[] = [
  {
    title: "Brand strategy and identity",
    text: "Building a clear brand strategy and developing its personality, messages and visual identity, and preparing the applications and guidelines that help present it consistently.",
    image: "/images/creative/hub/service-1.png",
    href: creativeHref("brand"),
  },
  {
    title: "Advertising campaigns and performance marketing",
    text: "Planning and managing paid ad campaigns according to the target audience, the business's goals and its budget, while tracking performance indicators and improving ad decisions.",
    image: "/images/creative/hub/service-2.png",
    href: creativeHref("marketing"),
  },
  {
    title: "Social media platform management",
    text: "Developing content plans, managing publishing and engagement, and monitoring accounts, so as to maintain the brand's voice and strengthen its relationship with its audience. Managing paid ads remains a separate service.",
    image: "/images/creative/hub/service-3.png",
    href: creativeHref("social"),
  },
  {
    title: "Search visibility and digital discoverability",
    text: "Developing the presence of websites and apps through search engine optimization, content clarity in AI-assisted search environments, and app store page optimization. The scope also includes improving the Google business profile, local visibility and review management in line with each platform's policies.",
    image: "/images/creative/hub/service-4.png",
    href: creativeHref("seo"),
  },
  {
    title: "Content marketing and digital PR",
    text: "Developing the editorial strategy, corporate content, news, press releases and specialist materials, and supporting digital communication with the audience and media organizations.",
    image: "/images/creative/hub/service-5.png",
    href: creativeHref("content"),
  },
  {
    title: "Creative design and media production",
    text: "Producing visual, audio and interactive content, including video, photography, animation, illustration, comics and infographics, along with technical editing, effects and post-production.",
    image: "/images/creative/hub/service-6.png",
    href: creativeHref("creative"),
  },
  {
    title: "User experience and interface design",
    text: "Designing the experiences of websites, apps and enterprise platforms, and developing user journeys, interfaces, interactive prototypes and design systems, with usability testing.",
    image: "/images/creative/hub/service-7.jpg",
    href: creativeHref("uiux"),
  },
  {
    title: "Marketing automation and performance analytics",
    text: "Organizing recurring marketing operations, coordinating marketing channel data, and developing reports and dashboards that support campaign improvement and an understanding of the customer journey.",
    image: "/images/creative/hub/service-8.png",
    href: creativeHref("automation"),
  },
];

/* Reading order: the creative lab on the pill, the others row by row from the
   right (the artboard draws each row's first tile on the left). */
const LAB_ICON = "/icons/creative/hub-lab-";
const ACTIVE_LAB = { label: "Creative Lab", icon: `${LAB_ICON}sparkles.svg` };
const LABS = [
  { label: "AI & Data Lab", icon: `${LAB_ICON}cpu.svg` },
  { label: "ERP & Enterprise Systems Lab", icon: `${LAB_ICON}layers.svg` },
  { label: "Software Engineering Lab", icon: `${LAB_ICON}code.svg` },
  { label: "R&D & Advisory Lab", icon: `${LAB_ICON}flask.svg` },
] as const;

const SECTOR_ICON = "/icons/creative/hub-sector-";
const SECTORS = [
  { label: "E-commerce", icon: `${SECTOR_ICON}ecommerce.svg` },
  { label: "Education and training", icon: `${SECTOR_ICON}education.svg` },
  { label: "Tourism and hospitality", icon: `${SECTOR_ICON}tourism.svg` },
  { label: "Industry and engineering", icon: `${SECTOR_ICON}industry.svg` },
  { label: "Companies and institutions", icon: `${SECTOR_ICON}business.svg` },
  { label: "Community initiatives", icon: `${SECTOR_ICON}community.svg` },
] as const;

/* 01 sits at the right, each step with its own photo. */
const STEPS = [
  {
    title: "Defining the goal and the audience",
    text: "Agreeing on the required outcomes, the nature of the project, and the relevant messages and channels.",
    image: "/images/creative/hub/step-1.jpg",
  },
  {
    title: "Developing the concept and the plan",
    text: "Preparing a creative direction and a clear production or marketing scope, with the deliverables and the responsibilities for execution defined.",
    image: "/images/creative/hub/step-2.jpg",
  },
  {
    title: "Production and operation",
    text: "Carrying out the work covered by the collaboration between the required disciplines, and reviewing quality at the appropriate stages.",
    image: "/images/creative/hub/step-3.jpg",
  },
  {
    title: "Evaluation and development",
    text: "Reviewing the outputs, tracking the available indicators, and improving recurring work when agreed.",
    image: "/images/creative/hub/step-4.jpg",
  },
] as const;

/* The artboard draws the first answer only; the others are collapsed. */
const QUESTIONS = [
  {
    question: "Can I contract for one service without the others?",
    answer:
      "Yes. Any service can be contracted independently, whether it is brand identity design, ad campaign management, media production or anything else. Several services can also be combined within one project, according to the client's goals and the agreed scope of work.",
  },
  {
    question: "How do you decide which marketing channels suit our business?",
    answer:
      "We start by understanding your business, your goals and your audience, then compare the available channels by the nature of the product or service, audience behavior and budget, and propose the best combination of them with clear indicators to track performance.",
  },
  {
    question: "Do you provide creative production and filming in different cities?",
    answer:
      "Production and filming can be carried out in different locations according to the project's needs. We set the filming locations, the schedule and the organizational requirements with you within the agreed scope of work.",
  },
  {
    question: "Do production services include editing and post-production?",
    answer:
      "Yes. Production services include technical editing, effects and post-production, according to the scope of work agreed for each project.",
  },
  {
    question: "What creative production methods does Transformix offer?",
    answer:
      "Production includes video, photography, animation, illustration, comics and infographics. We choose the method that best suits the project's message, publishing channel and budget, using modern technologies and artificial intelligence where they add real value to the quality of the work.",
  },
  {
    question: "Can one piece of content be developed for several digital platforms?",
    answer:
      "Yes. One idea or piece of material can be developed and adapted to suit each platform and its audience in form, length and style, while keeping the brand message consistent.",
  },
  {
    question: "Can you work with our in-house marketing or design team?",
    answer:
      "Yes. We can work alongside your team with a clear division of responsibilities and deliverables, whether supporting part of the work or delivering a specific project within the team's operations.",
  },
  {
    question: "How do you measure the results of digital marketing services?",
    answer:
      "At the start of the project we agree on the indicators that suit its goals, track those that are available during delivery, then review the results with you to improve later decisions and work.",
  },
  {
    question: "What do you need to start a new project?",
    answer:
      "It is enough to tell us about your business, the audience you are targeting and the services you want to develop. Then we discuss the scope and the expected deliverables with you.",
  },
] as const;

export default function CreativeHubPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${creativePage} ${tajawal.variable}`}>
        <CreativeNav current="overview" />

        <SectorBanner
          id="creative-banner-heading"
          className={hub.banner}
          image="/images/creative/hub/banner-v2.png"
          focus="12% 30%"
          title={"Creativity and marketing across digital channels"}
          text={"Creativity that gives your brand a distinctive presence, and marketing that understands each channel's audience. The nature of the audience, its interests and its ways of engaging differ with the company's business, the type of products and services and the digital platforms chosen. What has impact on one channel may need a different message or a new creative treatment on another."}
          actions={[{ label: "Discuss your project", tone: "inverse" }]}
        />

        <section className={hub.overview} aria-labelledby="creative-overview-heading">
          <Reveal className={hub.overviewCopy}>
            <h2 id="creative-overview-heading" className={`${hub.heading} ${hub.headingBlue}`}>
              {" Creativity that gives your brand a distinctive presence "}</h2>
            <div className={hub.overviewColumn}>
              <p className={hub.overviewLead}>
                {" At Transformix, we combine creative thinking, marketing expertise and an understanding of audience behavior to develop a digital presence that reflects your brand's personality and serves your business goals. We rely on a clear strategy for each channel, content that suits its nature, and marketing decisions based on data and actual performance. "}</p>
              <p className={hub.overviewNote}>
                {" Our projects draw on the design and creative production expertise inside Transformix, using modern technologies and artificial intelligence where they add real value to the quality of the work. "}</p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <ChannelsVisual />
          </Reveal>
        </section>

        <section id="services" className={hub.band} aria-labelledby="creative-services-heading">
          <CreativeIntro id="creative-services-heading" title={"Our creative and marketing services"} />
          <HubServices items={SERVICES} />
        </section>

        <LabsSplit
          id="creative-labs-heading"
          title={"Specialized collaboration according to the project's needs"}
          text={"Each creative or marketing service can be delivered independently, and the services a project requires can also be combined within a clear scope. When the work includes building systems or developing software, AI models and data science, the lab's teams collaborate with Transformix's other engineering and technical disciplines."}
          active={ACTIVE_LAB}
          labs={LABS}
        />

        <section className={`${hub.band} ${hub.bandWide}`} aria-labelledby="creative-sectors-heading">
          <Reveal as="h2" id="creative-sectors-heading" className={`${hub.heading} ${hub.headingCentre}`}>
            {" Practical applications for different sectors "}</Reveal>
          <SectorCards items={SECTORS} />
        </section>

        <section className={`${hub.band} ${hub.bandWide}`} aria-labelledby="creative-approach-heading">
          <Reveal
            as="h2"
            id="creative-approach-heading"
            className={`${hub.heading} ${hub.headingBlue} ${hub.headingCentre}`}
          >
            {" How do we work with you? "}</Reveal>
          <StepsAccordion steps={STEPS} />
        </section>

        <section className={`${hub.band} ${hub.bandWide}`} aria-labelledby="creative-faq-heading">
          <Reveal as="h2" id="creative-faq-heading" className={hub.heading}>
            {" Frequently asked questions "}</Reveal>
          <FaqAccordion items={QUESTIONS} />
        </section>

        <HubClosing
          id="creative-closing-heading"
          title={"Let's work on what your project needs"}
          text={"Tell us about your business, the audience you are targeting and the services you want to develop. We will discuss the suitable capabilities, the scope of work and the expected deliverables clearly with you."}
          form={<ServiceRequestForm id="request" title={"Request details"} form="creative" path="business" />}
        />
      </main>
      <Footer />
    </>
  );
}
