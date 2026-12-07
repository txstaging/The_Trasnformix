import type { Metadata } from "next";
import { academies, SectionIntro } from "@/english/components/academies/AcademiesKit";
import { CreativeIntro, CreativeNav, creativePage, SectorBanner } from "@/english/components/creative/CreativeKit";
import { RequestClosing } from "@/english/components/creative/redesign/RequestClosing";
import { ServiceCards } from "@/english/components/creative/redesign/ServiceCards";
import { StepsAccordion } from "@/english/components/impact/StepsAccordion";
import { EngagementGrid, JourneyCard, WhySplit } from "@/english/components/creative/seo/SeoParts";
import { FaqAccordion } from "@/english/components/impact/FaqAccordion";
import { Footer } from "@/english/components/sections/Footer";
import { Navbar } from "@/english/components/sections/Navbar";
import { Reveal } from "@/english/components/ui/Reveal";
import flow from "@/english/components/ui/SectionFlow.module.css";
import { tajawal } from "@/lib/fonts";
import page from "@/app/(english)/en/services/creative/seo/page.module.css";

const IMAGES = "/images/creative/redesign";

export const metadata: Metadata = {
  title: "Visibility in Search, AI and App Stores | Transformix",
  description:
    "Help your customers find your services, understand what you offer, and reach you through search, maps and app stores. We develop your digital presence with clear content, thoughtful technical improvements, and professional management of your business profile and customer reviews.",
};

/* Figma 4852:7720 — the customer's path from a search to a visit, in order. */
const JOURNEY = [
  { icon: "/icons/creative/globe.svg", label: "A customer searches for a service or product" },
  { icon: "/icons/creative/lightbulb.svg", label: "Getting to know your offer" },
  { icon: "/icons/academies/layers.svg", label: "Comparing it with other options" },
  { icon: "/icons/creative/calendar-check-24.svg", label: "Visiting your site, getting in touch, booking or buying" },
] as const;

/* Figma 5307:44644: seven service cards, each with its own photo and the first
   paragraph of its copy; the longer paragraphs belong to the earlier sticky
   frame and are not drawn any more. */
const SERVICE_IMAGES = ["0b90f.jpg", "65a62.jpg", "47c50.jpg", "9ad59.jpg", "390c2.jpg", "44a59.jpg", "1e14c.jpg"];

const SERVICES = [
  {
    title: "Search engine optimization services",
    text: [
      "We review the site's structure, pages and content and the search terms linked to your business, then identify what is worth improving according to your goals and target markets.",
      "The work includes setting up titles and descriptions, organizing product and service pages, developing internal links, improving crawlability and indexing, and reviewing performance and the mobile browsing experience.",
      "We can work with your in-house development team or with Transformix's software engineering lab to carry out the technical changes the project requires.",
    ],
  },
  {
    title: "Content and AI search",
    text: [
      "When a customer uses an intelligent assistant to ask about options or compare services, clear, useful and specific information becomes a core part of the organization's digital presence.",
      "We work on improving how the company and its services are described, clarifying expertise, deliverables and the important questions, documenting information where needed, and organizing pages and their links in a way that readers and search engines can understand.",
      "GEO work is built on a good foundation of SEO and original content; there is no guaranteed way for a particular site to appear in an AI system's answer, and it is not right to claim that GEO raises sales by a fixed percentage or that it replaces SEO.",
    ],
  },
  {
    title: "Google Maps and business profile",
    text: [
      "We help eligible businesses set up their Google business profile, or take over managing and updating it, so that customers find accurate information when they search on Google or Google Maps. The service's current name is Google Business Profile, formerly known as Google My Business.",
      "Management includes reviewing the name, category, address or service area, phone, link and opening hours, updating services, products, descriptions, photos and permitted videos, and adding posts, updates and offers when the feature is available for the business.",
      "We also review old photos and content, duplicate listings and inaccurate data, and track updates to the business, seasons and holidays in coordination with the client's representative. Ownership and primary management of the business profile remain with the client, and our team is granted only the permissions needed.",
    ],
  },
  {
    title: "Google review and reputation management",
    text: [
      "Reviews are not a number we promise to change, but an expression of the customer experience. We follow new and older reviews, categorize recurring complaints and feedback, prepare professional replies that respect the customer and protect their data, and coordinate resolving actual cases with the organization's team.",
      "If the average rating is 3.4 out of 5, for example, we start by analyzing the reasons for the feedback and reviewing the operational experience, then draw up a plan to address the problems and ask customers for honest reviews after real interactions, without conditional incentives or cherry-picking positive reviews. The average may improve over time, but reaching 4.5 or 5.0 cannot be guaranteed.",
      "For abuse, insults, fake reviews or reviews that violate Google's policies, we document the case and report it through the official route, following Google's decision and appealing when a mechanism is available. A genuine review cannot be deleted just because it is negative, and we do not use fake reviews or arrangements to hide complaints.",
      "A periodic report can be prepared covering the number of reviews, the average rating, the reply rate, the time taken to handle complaints, recurring themes, and the corrective actions the organization has taken.",
    ],
  },
  {
    title: "Improving local search visibility",
    text: [
      "We review the organization's presence in local search and on the pages tied to the branches and areas it actually serves, and verify that contact information, services, locations and hours are correct.",
      "We work on improving data, descriptions, images and local content in a natural way. We do not create fake locations or duplicate geographic pages. Local visibility is affected by relevance, distance, prominence and other factors that Google controls.",
    ],
  },
  {
    title: "Google Maps ads",
    text: [
      "Local ads can appear on Google Maps within eligible Google Ads campaign types, depending on account settings, feature availability and platform terms. The business profile can be linked to the ads account and location data used in ads.",
      "This is a paid advertising service, different from managing the business profile and improving its organic visibility. That is why we refer budget and paid campaign management to the \"Advertising Campaign Management and Performance Marketing\" page, with coordination between the two services where needed.",
      "We do not promise that an ad will appear in a specific position on the map or rank higher organically in return for spend.",
    ],
  },
  {
    title: "Improving app visibility in stores",
    text: [
      "We help app owners develop their pages on the Apple App Store and Google Play by reviewing the name, description, search terms, images, screenshots, introductory messaging and suitable localization for the target markets.",
      "We review app page visits, install rates and the data available in the store dashboards, and propose testable improvements according to each store's policies. We do not confuse improving an app's organic visibility with paid app-install ads.",
    ],
  },
].map((service, index) => ({
  title: service.title,
  text: service.text[0],
  image: `${IMAGES}/${SERVICE_IMAGES[index]}`,
}));

/* Figma 5311:4832 (V2/Steps Accordion — SEO): 01 sits at the start edge, each
   step with its own photo. */
const STEPS = [
  {
    title: "Initial assessment",
    text: "We understand the nature of your business, the audience and the target markets, and review the site or app, the business profile files and the available data.",
    image: `${IMAGES}/e6fc2.jpg`,
  },
  {
    title: "Priorities",
    text: "We define the technical, editorial and local improvements and the content or reputation requirements, agreeing on responsibilities and permissions.",
    image: `${IMAGES}/04c55.jpg`,
  },
  {
    title: "Implementation",
    text: "We develop the content, pages, business data, images, replies and follow-up policies according to the agreed services.",
    image: `${IMAGES}/939c6.jpg`,
  },
  {
    title: "Measure & improve",
    text: "We track what can be measured reliably, such as organic visits, inquiries, calls, direction requests, review data and app page performance, and we review the results with the client.",
    image: `${IMAGES}/be6df.jpg`,
    /* The frame draws this variant at 520 with the picture over the third line
       of copy; the columns run 34px taller so the whole text reads. */
    height: 554,
    imageTop: 254,
  },
] as const;

/* Figma 5307:44716, in reading order (01 and 02 on the first row). */
const ENGAGEMENTS = [
  {
    title: "Initial assessment and report",
    text: "Reviewing the state of search, maps, the business profile and content, and providing a list of priorities.",
    icon: "/icons/creative/chart-24.svg",
  },
  {
    title: "A specific improvement project",
    text: "Carrying out technical, editorial or local updates with a clear scope.",
    icon: "/icons/creative/trending-24.svg",
  },
  {
    title: "Monthly management",
    text: "Following up content, the business profile, reviews, improvements and reports according to the agreed number of locations or branches.",
    icon: "/icons/creative/calendar.svg",
  },
  {
    title: "Reputation management service",
    text: "Monitoring reviews and replies, escalating complaints and following up corrective actions, without guaranteeing that reviews will be deleted or the rating raised to a specific number.",
    icon: "/icons/creative/shield-check-24.svg",
  },
] as const;

/* Only the first answer is drawn on the artboard; the others restate what the
   page's own service copy says. */
const QUESTIONS = [
  {
    question: "Does SEO increase sales?",
    answer:
      "It can help attract visits from people interested in what you sell, but turning them into sales also depends on your offer and the customer experience. We set outcome indicators that can be measured from the start.",
  },
  {
    question: "Is GEO more important than SEO?",
    answer:
      "No. GEO work is built on a good foundation of SEO and original content, and is not a replacement for it. There is no guaranteed way for a particular site to appear in an AI system's answer.",
  },
  {
    question: "Do you manage Google My Business?",
    answer:
      "Yes, for eligible businesses. The service's current name is Google Business Profile, and ownership and primary management of the business profile remain with the client, with our team granted only the permissions needed.",
  },
  {
    question: "Do you delete negative reviews?",
    answer:
      "A genuine review cannot be deleted just because it is negative. We follow the feedback, reply professionally, coordinate resolving problems, and report fake reviews or those that violate Google's policies to Google.",
  },
  {
    question: "Can you raise the rating from 3.4 to 4.5?",
    answer:
      "Reaching 4.5 or 5.0 cannot be guaranteed. We start by analyzing the reasons for the feedback and reviewing the operational experience, then draw up a plan to address the problems and ask customers for honest reviews after real interactions, and the average may improve over time.",
  },
  {
    question: "Does the service include Google Maps ads?",
    answer:
      "Google Maps ads are a paid advertising service, different from managing the business profile and improving its organic visibility. We refer budget and paid campaign management to the \"Advertising Campaign Management and Performance Marketing\" page, with coordination between the two services where needed.",
  },
] as const;

/** Figma 4852:7590 — تحسين الظهور في البحث والذكاء الاصطناعي ومتاجر التطبيقات. */
export default function SeoCreativePage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${creativePage} ${tajawal.variable}`}>
        <CreativeNav current="seo" />

        <SectorBanner
          id="seo-banner-heading"
          className={page.banner}
          image={`${IMAGES}/9538a.jpg`}
          title={"Improving visibility in search engines, AI search and app stores"}
          text={"Help your customers find your services, understand what you offer, and reach you through search, maps and app stores. We develop your digital presence with clear content, thoughtful technical improvements, and professional management of your business profile and customer reviews."}
          actions={[{ label: "Discuss managing your Google business profile", tone: "inverse" }]}
        />

        <section className={`${academies.section} ${page.compact}`} aria-labelledby="seo-why-heading">
          <CreativeIntro id="seo-why-heading" title={"Why invest in digital visibility?"} />
          <WhySplit
            lead={"When a customer searches for a service or product, your organization appearing with clear and trustworthy information gives them the chance to get to know your offer, compare it with other options, then visit your site, get in touch, book or buy."}
            text={"Search engine optimization helps attract visits tied to what your business offers, while content optimization for AI-assisted search focuses on the clarity of information and how well it can be understood and used in new search experiences. Local search and Google Maps serve customers who need to visit a place, call, or find out opening hours."}
            journey={<JourneyCard steps={JOURNEY} />}
          />
        </section>

        <section className={`${academies.section} ${page.compact} ${page.cardsSection}`} aria-labelledby="seo-services-heading">
          <CreativeIntro id="seo-services-heading" title={"Our digital visibility services"} />
          <ServiceCards items={SERVICES} />
        </section>

        <section className={`${academies.section} ${page.compact}`} aria-labelledby="seo-plan-heading">
          <CreativeIntro id="seo-plan-heading" title={"The implementation and measurement plan"} blue />
          <Reveal>
            <StepsAccordion steps={STEPS} />
          </Reveal>
        </section>

        <section className={`${academies.section} ${page.compact}`} aria-labelledby="seo-models-heading">
          <CreativeIntro id="seo-models-heading" title={"Collaboration models"} />
          <EngagementGrid items={ENGAGEMENTS} />
        </section>

        <section className={academies.section} aria-labelledby="seo-faq-heading">
          <SectionIntro id="seo-faq-heading" title={"Frequently asked questions"} start />
          <FaqAccordion items={QUESTIONS} />
        </section>

        <section className={`${academies.section} ${page.compact}`} aria-labelledby="seo-closing-heading">
          <RequestClosing
            id="seo-closing-heading"
            formId="seo-request"
            title={"Develop your digital presence with Transformix"}
            text={"Share the link to your site, your app or your Google business profile, the markets you work in and the challenges you want to address. We will set the implementation priorities and the scope of collaboration with you."}
          />
        </section>
      </main>
      <Footer />
    </>
  );
}
