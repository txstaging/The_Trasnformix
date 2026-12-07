import type { Metadata } from "next";
import Image from "next/image";
import { AcademyAction } from "@/english/components/academies/AcademyAction";
import { BrandDeliverables } from "@/english/components/creative/brand/BrandDeliverables";
import { brand, Touchpoints } from "@/english/components/creative/brand/BrandParts";
import { RequestSection } from "@/english/components/creative/redesign/RequestClosing";
import { StepsAccordion } from "@/english/components/impact/StepsAccordion";
import { CreativeIntro, CreativeNav, creativePage, SectorBanner } from "@/english/components/creative/CreativeKit";
import {
  Connected,
  InfoCards,
  SocialSection,
  social,
  type Info,
  type Linked,
} from "@/english/components/creative/social-media/SocialMedia";
import { FaqAccordion } from "@/english/components/impact/FaqAccordion";
import { Footer } from "@/english/components/sections/Footer";
import { Navbar } from "@/english/components/sections/Navbar";
import { ServiceAction } from "@/english/components/services/ServiceAction";
import { Reveal } from "@/english/components/ui/Reveal";
import flow from "@/english/components/ui/SectionFlow.module.css";
import { creativeHref } from "@/english/lib/creativeNav";
import { tajawal } from "@/lib/fonts";
import page from "@/app/(english)/en/services/creative/brand/page.module.css";

export const metadata: Metadata = {
  title: "Brand Strategy and Identity | Transformix",
  description:
    "We help companies build brands that express their identity and value, strengthen their ability to connect with customers and stand out in the markets they operate in. Transformix's services combine market and audience research, brand strategy and creative design to develop complete identities.",
};

const image = (name: string) => `/images/creative/brand/${name}.jpg`;
const icon = (name: string) => `/icons/creative/brand-${name}.svg`;

/* Figma 5307:45399: six service cards, each with its own photo and a short
   note; every call to action opens the contact form. */
const SERVICES = [
  {
    title: "Brand consulting",
    text: "We provide specialized consulting that helps organizations assess their brands and identify opportunities to develop them, based on the nature of the business, the market and the target audience.",
  },
  {
    title: "Brand strategy",
    text: "We develop strategies that define the brand's position in the market, the value it offers, the audience it speaks to and the way it expresses its personality.",
  },
  {
    title: "Brand naming",
    text: "We develop names and verbal identity elements for brands, products and services that reflect the nature of the business and suit the target audience and markets.",
  },
  {
    title: "Visual identity design",
    text: "We design visual identities that reflect the brand's personality and provide a clear design language that can be used across all its applications.",
  },
  {
    title: "Brand development and identity rebuilding",
    text: "We help organizations develop their existing brands to fit changes in their business, audience or position in the market.",
  },
  {
    title: "Identity guidelines and applications",
    text: "We prepare guidelines that help organizations, marketing and design teams and partners use the brand identity correctly across different materials and channels.",
  },
].map((item, index) => ({
  ...item,
  image: `/images/creative/brand/v2/card-${index + 1}.${index === 3 || index === 4 ? "png" : "jpg"}`,
  actionLabel: "Tell us about your project",
}));

/* Figma 5041:9985, in reading order (row by row from the right). */
const INDUSTRIES: readonly Info[] = [
  {
    icon: icon("ind-business"),
    title: "Companies and institutions",
    text: "Developing corporate identities, business proposals, company profiles and identity guidelines and their applications in internal and external communication.",
  },
  {
    icon: icon("ind-startup"),
    title: "Startups and new products",
    text: "Developing brand names, defining positioning, designing the identity and preparing the core materials for launching products and services.",
  },
  {
    icon: icon("ind-ecommerce"),
    title: "E-commerce & Retail",
    text: "Developing brands for stores and products, designing packaging and marketing materials, and applying the identity across stores and digital channels.",
  },
  {
    icon: icon("ind-education"),
    title: "Education and training",
    text: "Building identities for institutions, academies and educational programs, and developing the introductory and promotional materials and designs tied to the learning experience.",
  },
  {
    icon: icon("ind-industry"),
    title: "Industry and B2B",
    text: "Developing corporate identity, catalogues, business proposals and technical materials that help present capabilities and products to clients and partners.",
  },
  {
    icon: icon("ind-tourism"),
    title: "Tourism and hospitality",
    text: "Developing identities for destinations, venues and tourism services, and designing the visual and introductory materials that reflect the nature of the experience and the target audience.",
  },
];

/* Figma 5036:9939, 01 to 04 from the right. */
const STOPS = [
  { icon: icon("tp-megaphone"), title: "discovering it" },
  { icon: icon("tp-globe"), title: "searching for its services" },
  { icon: icon("tp-grid"), title: "using its products" },
  { icon: icon("tp-message"), title: "reaching its teams" },
] as const;

/* Figma 5036:9975, the right card first. */
const NOTES = [
  {
    icon: icon("tp-link"),
    text: "That is why identity-building services can be linked to website and app design, media production, and content and campaign management, so that these applications reflect the brand's personality and messages.",
  },
  {
    icon: icon("tp-users"),
    text: "We provide strategy and design services independently, or as part of integrated projects that call for collaboration with the marketing, creative production and user experience teams.",
  },
] as const;

/* Figma 5311:6165, steps 01 to 05 from the right, each with its own photo. */
const STEPS = [
  {
    title: "Research and understanding the brand",
    text: "We begin by getting to know the organization, its business, audience and goals, reviewing the current brand if there is one, and studying the factors that affect its competitive position.",
    image: `/images/creative/brand/v2/step-1.jpg`,
  },
  {
    title: "Building the strategic direction",
    text: "We define the brand's position, messages, personality and development priorities, and discuss the options with decision-makers before moving on to design.",
    image: `/images/creative/brand/v2/step-2.jpg`,
  },
  {
    title: "Creative development",
    text: "We develop the visual and verbal directions that fit, and present mockups showing how the brand applies across the intended uses.",
    image: `/images/creative/brand/v2/step-3.jpg`,
  },
  {
    title: "Approval and delivery",
    text: "We review the outputs with the client, approve the final identity, and prepare the agreed files, guidelines and applications within the project's scope.",
    image: `/images/creative/brand/v2/step-4.jpg`,
  },
  {
    title: "Implementation and development support",
    text: "We can support applying the identity across digital channels and marketing materials, or work with the organization's teams and partners to implement it.",
    image: `/images/creative/brand/v2/step-5.jpg`,
    /* The frame's fifth variant runs 543 tall, the picture at 254. */
    height: 543,
    imageTop: 254,
  },
] as const;

/* Figma 5046:10031, 01 to 08 from the top. */
const DELIVERABLES = [
  "A brand review report and an analysis of the market, competitors and audience.",
  "A brand strategy, positioning and key messages document.",
  "Naming and verbal identity proposals.",
  "The logo, visual identity and design elements.",
  "A brand identity usage guide.",
  "Templates for presentations, correspondence and marketing materials.",
  "Digital and print identity applications.",
  "Final files and source files according to the project agreement.",
] as const;

/* Figma 5036:9655. */
const RELATED: readonly Linked[] = [
  {
    icon: icon("rel-sparkles"),
    title: "Design and media production",
    text: "Developing advertising materials, video, illustrations and visual content.",
  },
  {
    icon: icon("rel-users"),
    title: "Social media platform management",
    text: "Applying the identity and messages across content and social channels.",
  },
  {
    icon: icon("rel-book"),
    title: "Content marketing and digital PR",
    text: "Developing corporate content, marketing messages and media communication.",
  },
  {
    icon: icon("rel-grid"),
    title: "Designing digital experiences and interfaces",
    text: "Applying the identity to the user experience and to website and app interfaces.",
  },
  {
    icon: icon("rel-trending"),
    title: "Advertising campaigns and performance marketing",
    text: "Using the brand and its messages in campaigns that target specific audiences and goals.",
  },
];

/* Figma 5036:9792: only the first answer is drawn open, so the rest have none
   in the artboard; these follow the page's own copy. */
const FAQ = [
  {
    question: "What is the difference between designing a logo and building a brand identity?",
    answer:
      "A logo is one element of the visual identity, while the identity includes the colors, typefaces, elements and applications that make up the brand's overall look. Brand strategy, in turn, defines its position, its messages and the value it offers its audience.",
  },
  {
    question: "Can the current identity be developed without changing the whole brand?",
    answer:
      "Yes. The work starts by reviewing the existing brand elements and deciding what can be kept and what needs development, then updating the identity or the messages according to the approved goals, without needing to rebuild the whole brand.",
  },
  {
    question: "Do brand-building services include website design?",
    answer:
      "Identity-building services can be linked to website and app design, and offered as an integrated project or as independent services, depending on the scope of work agreed with our team.",
  },
  {
    question: "Do you offer branding services for startups and established organizations?",
    answer:
      "Yes. We work with new and established brands, whether the aim is to build an identity from scratch, develop an existing brand, or reintroduce it to fit the organization's direction and growth opportunities.",
  },
  {
    question: "How long does it take to develop a brand identity?",
    answer:
      "The duration varies with the scope of the project, the number of deliverables and the review and approval stages, and it is set in the work proposal after we learn about your needs and goals.",
  },
  {
    question: "Will we receive the original design files?",
    answer:
      "We deliver the final files and source files according to the project agreement, with the deliverables included specified in the work proposal.",
  },
] as const;

/** Figma 5036:9551 — استراتيجية العلامة التجارية والهوية (desktop 1440). */
export default function BrandPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${creativePage} ${tajawal.variable} ${page.main}`}>
        <CreativeNav current="brand" />

        <SectorBanner
          id="brand-banner-heading"
          className={brand.banner}
          image="/images/creative/brand/v2/banner.png"
          focus="50% 40%"
          title={"Brand strategy and identity"}
          text={"We help companies build brands that express their identity and value, strengthen their ability to connect with customers and stand out in the markets they operate in. Transformix's services combine market and audience research, brand strategy and creative design to develop complete identities that can be applied across digital channels, print, products and different touchpoints. We work with new and established brands, whether the aim is to build an identity from scratch, develop an existing brand, or reintroduce it to fit the organization's direction and growth opportunities."}
          actions={[{ label: "Discuss your brand project", tone: "inverse" }]}
        />

        <section
          id="brand-capabilities"
          className={`${page.section} ${page.tight}`}
          aria-labelledby="brand-capabilities-heading"
        >
          <div className={`${page.inner} ${page.tightGap}`}>
            <Reveal className={page.intro}>
              <h2 id="brand-capabilities-heading" className={`${page.title} ${page.titleSmall}`}>
                {" Our brand services "}</h2>
            </Reveal>
            <ul className={page.cards} aria-label={"Our brand services"}>
              {SERVICES.map((item) => (
                <Reveal as="li" key={item.title} className={page.card}>
                  <div className={page.cardCopy}>
                    <h3 className={page.cardTitle}>{item.title}</h3>
                    <p className={page.cardText}>{item.text}</p>
                    <ServiceAction className={page.cardAction}>
                      {item.actionLabel}
                      <Image src="/images/ecommerce/icon-arrow-light.svg" alt="" width={20} height={20} />
                    </ServiceAction>
                  </div>
                  <div className={page.cardMedia}>
                    <Image className={page.cover} src={item.image} alt="" fill sizes="(max-width: 1024px) 100vw, 600px" />
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <SocialSection labelledBy="brand-industries-heading">
          <CreativeIntro id="brand-industries-heading" title={"Brands that fit the nature of your business"} />
          <InfoCards items={INDUSTRIES} columns={3} />
          <div className={social.sectionAction}>
            <AcademyAction action={{ label: "Explore the sectors we serve", href: "/en/sectors", tone: "outline" }} />
          </div>
        </SocialSection>

        <SocialSection compact labelledBy="brand-touchpoints-heading">
          <CreativeIntro id="brand-touchpoints-heading" title={"One identity across all touchpoints"} dark />
          <Touchpoints
            lead={"A brand extends to every experience through which the audience deals with the organization, from discovering it and searching for its services to using its products and reaching its teams."}
            stops={STOPS}
            notes={NOTES}
            action={{ label: "Explore design and creative services", href: creativeHref("creative"), tone: "outline" }}
          />
        </SocialSection>

        <section className={page.section} aria-labelledby="brand-approach-heading">
          <div className={page.inner}>
            <Reveal className={page.intro}>
              <h2 id="brand-approach-heading" className={`${page.title} ${page.titleDark}`}>
                {" How do we develop your brand? "}</h2>
            </Reveal>
            <StepsAccordion steps={STEPS} collapsed={150} />
          </div>
        </section>

        <SocialSection band="card" labelledBy="brand-deliverables-heading">
          <CreativeIntro
            id="brand-deliverables-heading"
            title={"Clear deliverables for every project"}
            text={"Deliverables vary with the scope of the service and the stage of the brand, and may include:"}
          />
          <Reveal>
            <BrandDeliverables
              label={"Brand project deliverables"}
              items={DELIVERABLES}
              image={image("deliverables")}
              images={{ [DELIVERABLES.length - 1]: "/images/creative/brand/v2/deliverables-08.jpg" }}
              alt={"A team reviews a monthly budget report on a laptop around a meeting table"}
            />
          </Reveal>
        </SocialSection>

        <SocialSection labelledBy="brand-related-heading">
          <Connected
            id="brand-related-heading"
            title={"Integrated services that support your brand"}
            lead={"Brand development projects can extend to other services Transformix provides, according to the organization's goals and the scope of collaboration."}
            items={RELATED}
            image={image("related")}
            alt={"Two developers reviewing code on a laptop screen"}
            action={{ label: "Explore Creative & Digital Marketing services", href: creativeHref("overview") }}
          />
        </SocialSection>

        <section className={page.section} aria-labelledby="brand-faq-heading">
          <div className={page.inner}>
            <Reveal as="h2" id="brand-faq-heading" className={page.faqTitle}>
              {" Frequently asked questions "}</Reveal>
            <FaqAccordion items={FAQ} />
          </div>
        </section>

        <RequestSection
          sectionId="brand-request"
          id="brand-closing-heading"
          formId="brand-request-form"
          title={"Let's develop your brand"}
          text={[
            "Whether you are founding a new brand, developing an existing identity, or preparing to launch a product or enter a new market, we can help you set the strategic and creative direction that suits your business.",
            "Share the nature of your project and the stage you have reached, and we will discuss the scope of services and deliverables that fit.",
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
