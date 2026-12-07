import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CreativeNav, creativePage, SectorBanner } from "@/english/components/creative/CreativeKit";
import { PlatformTabs, type PlatformTab } from "@/english/components/creative/social-media/PlatformTabs";
import { social } from "@/english/components/creative/social-media/SocialMedia";
import { RequestSection } from "@/english/components/creative/redesign/RequestClosing";
import v2 from "@/english/components/creative/social-media/SocialV2.module.css";
import { FaqAccordion } from "@/english/components/impact/FaqAccordion";
import { StepsAccordion } from "@/english/components/impact/StepsAccordion";
import { Footer } from "@/english/components/sections/Footer";
import { Navbar } from "@/english/components/sections/Navbar";
import { ServiceAction } from "@/english/components/services/ServiceAction";
import { Reveal } from "@/english/components/ui/Reveal";
import flow from "@/english/components/ui/SectionFlow.module.css";
import { tajawal } from "@/lib/fonts";
import { creativeHref } from "@/english/lib/creativeNav";

type Info = { icon: string; title: string; text: string };
type Linked = Info;
type Model = Info & { number: string };

const IMG = "/images/creative/social-media/v2";
const icon = (name: string) => `/icons/creative/${name}.svg`;

export const metadata: Metadata = {
  title: "Social Media Platform Management | Transformix",
  description:
    "Transformix helps you manage your brand's presence across social media platforms, from developing the content strategy and producing creative material to publishing, managing engagement and analyzing performance.",
};

/* Figma 5307:45189 — the seven service cards. */
const CAPABILITIES = [
  {
    title: "Social media strategy",
    text: "We help you define the role social platforms play in your business, the audience you want to reach, and the topics worth their attention.",
    image: `${IMG}/card-1.jpg`,
  },
  {
    title: "Content planning and management",
    text: "We develop a content plan that fits the nature of your business, your commercial occasions, and the products and services you want to highlight.",
    image: `${IMG}/card-2.png`,
  },
  {
    title: "Design and content production",
    text: "We produce visual and editorial content that suits your brand's personality and the nature of the channels used.",
    image: `${IMG}/card-3.png`,
  },
  {
    title: "Account management and publishing",
    text: "We organize publishing and manage content on your accounts according to an agreed plan, while keeping your brand identity and the way it communicates with the audience.",
    image: `${IMG}/card-4.png`,
  },
  {
    title: "Engagement and digital community management",
    text: "Comments, messages and interactions are an opportunity to understand your audience and communicate with it directly.",
    image: `${IMG}/card-5.png`,
  },
  {
    title: "Digital reputation monitoring and audience analysis",
    text: "We follow what is published about your brand and the topics tied to your business, using the available information and suitable monitoring tools.",
    image: `${IMG}/card-6.jpg`,
  },
  {
    title: "Performance analysis and content development",
    text: "Content is not judged only by the number of likes or followers.",
    image: `${IMG}/card-7.png`,
  },
] as const;

/* Figma 5074:10127 — the seven tabs, in reading order. */
const PLATFORMS: readonly PlatformTab[] = [
  {
    title: "Instagram",
    text: "Visual content, Reels and stories.",
    icon: "/images/sustainability/icon-heart.svg",
    image: `${IMG}/platform-1.png`,
  },
  {
    title: "Facebook",
    text: "Pages, content and community engagement.",
    icon: "/images/sustainability/icon-users.svg",
    image: `${IMG}/platform-2.jpg`,
  },
  {
    title: "LinkedIn",
    text: "Professional presence, corporate content and business-to-business communication.",
    icon: "/images/sustainability/icon-briefcase.svg",
    image: `${IMG}/platform-3.jpg`,
  },
  {
    title: "TikTok",
    text: "Short videos and creative content.",
    icon: "/icons/creative/sparkles.svg",
    image: `${IMG}/platform-4.png`,
  },
  {
    title: "Snapchat",
    text: "Stories, visual content and coverage.",
    icon: "/icons/creative/social-megaphone.svg",
    image: `${IMG}/platform-5.png`,
  },
  {
    title: "X",
    text: "News, updates and direct communication.",
    icon: "/icons/creative/social-message.svg",
    image: `${IMG}/platform-6.png`,
  },
  {
    title: "YouTube",
    text: "Video content and channel management.",
    icon: "/images/sustainability/icon-layers.svg",
    image: `${IMG}/platform-7.png`,
  },
]

/* Figma 4977:9020. */
const INDUSTRIES: readonly Info[] = [
  {
    icon: icon("hub-sector-business"),
    title: "Companies and institutions",
    text: "Content that presents expertise, services, projects and corporate news, and helps develop communication with clients, partners and decision-makers.",
  },
  {
    icon: icon("hub-sector-ecommerce"),
    title: "E-commerce & Retail",
    text: "Content that presents products, offers and usage experiences, and supports communication with shoppers and existing customers.",
  },
  {
    icon: icon("hub-sector-education"),
    title: "Education and training",
    text: "Content to introduce programs and courses, share knowledge, cover activities, and communicate with learners and educational institutions.",
  },
  {
    icon: icon("hub-sector-tourism"),
    title: "Tourism and hospitality",
    text: "Visual content that presents destinations, experiences, activities and tourism services, and takes the audience and the seasons into account.",
  },
  {
    icon: icon("hub-sector-industry"),
    title: "Industry and specialized services",
    text: "Content that explains products, processes and technical capabilities, and shows projects and practical applications in language suited to a professional audience.",
  },
  {
    icon: icon("hub-sector-community"),
    title: "Organizations and community initiatives",
    text: "Awareness content, event coverage, highlighting initiatives, activities and achievements, and developing communication with beneficiaries, members and partners.",
  },
];

/* Figma 5311:5867 — each step has its own photo. */
const STEPS = [
  {
    title: "Understanding your brand",
    text: "We get to know your business, audience, goals and existing accounts, and review the published content and opportunities to develop it.",
    image: `${IMG}/step-1.jpg`,
  },
  {
    title: "Planning and production",
    text: "We set the content strategy and editorial calendar, and prepare the copy, designs and materials needed according to your priorities.",
    image: `${IMG}/step-2.jpg`,
  },
  {
    title: "Review and publishing",
    text: "We submit the content for approval, then publish it on the agreed schedule, organizing engagement and follow-up according to the scope of work.",
    image: `${IMG}/step-3.jpg`,
  },
  {
    title: "Analysis and development",
    text: "We review the results with you, explain how the content performed, and use the data and feedback to improve the next plan.",
    image: `${IMG}/step-4.jpg`,
  },
] as const;

/* Figma 4984:9733. */
const CONNECTED: readonly Linked[] = [
  {
    icon: icon("social-layers-20"),
    title: "Brand strategy and identity",
    text: "To develop the brand's personality, messages and visual style.",
  },
  {
    icon: icon("social-sparkles-20"),
    title: "Design and media production",
    text: "To produce video, illustrations and specialist creative materials.",
  },
  {
    icon: icon("social-book-20"),
    title: "Content marketing and digital PR",
    text: "To develop corporate content, coverage, news and marketing messages.",
  },
  {
    icon: icon("social-trending-20"),
    title: "Advertising campaigns and performance marketing",
    text: "A separate service for paid campaigns, which can be added to your account management plan when needed.",
  },
  {
    icon: icon("social-chart-20"),
    title: "Marketing automation and data analytics",
    text: "To organize follow-up, measure results and connect data to the right systems.",
  },
];

/* Figma 4977:9099, cards 01 to 04. */
const MODELS: readonly Model[] = [
  {
    number: "01",
    icon: icon("social-calendar-24"),
    title: "Monthly account management",
    text: "An ongoing service covering planning, content, publishing, follow-up and reports, according to the number of accounts and the agreed deliverables.",
  },
  {
    number: "02",
    icon: icon("social-shield-check-24"),
    title: "Strategy and account review",
    text: "Evaluating your current presence and developing a content and channel strategy, with a plan your team can carry out in-house.",
  },
  {
    number: "03",
    icon: icon("social-sparkles-24"),
    title: "Content production only",
    text: "Producing the copy, designs and videos needed, and handing them to your team to use across its accounts.",
  },
  {
    number: "04",
    icon: icon("social-layers-24"),
    title: "Integrated marketing management",
    text: "Combining account management with content services, media production and complementary marketing services, within a shared scope of work.",
  },
];

/* Figma 4977:9190. */
const FAQ = [
  {
    question: "Can you manage our existing accounts?",
    answer: "Yes. We can review your existing accounts and manage them using the appropriate permissions, while your organization keeps ownership of the accounts.",
  },
  {
    question: "Do we need to be on every platform?",
    answer: "No. The choice of platforms depends on your audience, your goals and the resources available to manage content and engagement properly.",
  },
  {
    question: "Does the service include designs and videos?",
    answer: "Design and content production can be included in the service, with the type and number of deliverables set in the work proposal.",
  },
  {
    question: "Do you handle replies to messages and comments?",
    answer: "Engagement and reply management can be included, with agreement on follow-up hours, the types of inquiries our team handles, and how requests are handed over to your team.",
  },
  {
    question: "Can we review content before it is published?",
    answer: "Yes. We set a review and approval process that suits how your organization works.",
  },
  {
    question: "Does account management include paid ads?",
    answer: "Managing paid ads is a separate service that can be added to the scope of collaboration, with its budget and management fees set separately.",
  },
  {
    question: "How is the success of account management measured?",
    answer: "We set indicators that suit your goals, and track results using platform data and the available measurement tools, providing periodic reports and recommendations.",
  },
] as const;


/** The V2 button's arrow: white on blue, dark on an outline. */
function Arrow({ dark = false }: { dark?: boolean }) {
  return (
    <Image
      src={dark ? "/images/ecommerce/icon-arrow-dark.svg" : "/images/ecommerce/icon-arrow-light.svg"}
      alt=""
      width={20}
      height={20}
    />
  );
}

/** Figma 5307:45184 — إدارة منصات التواصل الاجتماعي (desktop 1440). */
export default function SocialMediaPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${creativePage} ${tajawal.variable} ${v2.main}`}>
        <CreativeNav current="social" />

        <SectorBanner
          id="social-banner-heading"
          className={social.banner}
          image={`${IMG}/banner.png`}
          focus="50% 0%"
          title={"Social media platform management"}
          text={
            <p>
              <strong>{"Content that reflects your brand, and communication that builds your relationship with your audience."}</strong>
              {" "}
              {" Transformix helps you manage your brand's presence across social media platforms, from developing the content strategy and producing creative material to publishing, managing engagement and analyzing performance. Whether you are launching a new brand, want to develop your existing accounts, or need a team to manage communication with your audience, we offer services that fit the nature of your business and your marketing goals. We combine planning, editing, design and an understanding of audience behavior to deliver content that expresses your brand and gives your customers real reasons to follow and engage. "}</p>
          }
          actions={[{ label: "Discuss managing your accounts", tone: "inverse" }]}
        />

        <section className={`${v2.section} ${v2.tight}`} aria-labelledby="social-capabilities-heading">
          <div className={`${v2.inner} ${v2.tightGap}`}>
            <Reveal className={v2.intro}>
              <h2 id="social-capabilities-heading" className={v2.title}>
                {" Social media platform management services "}</h2>
            </Reveal>
            <ul className={v2.cards}>
              {CAPABILITIES.map((item) => (
                <Reveal as="li" key={item.title} className={v2.card}>
                  <div className={v2.cardCopy}>
                    <h3 className={v2.cardTitle}>{item.title}</h3>
                    <p className={v2.cardText}>{item.text}</p>
                    <ServiceAction className={v2.cardAction}>
                      {" Learn about the service "}<Arrow />
                    </ServiceAction>
                  </div>
                  <div className={v2.cardMedia}>
                    <Image className={v2.cover} src={item.image} alt="" fill sizes="(max-width: 1024px) 100vw, 600px" />
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className={v2.section} aria-labelledby="social-platforms-heading">
          <div className={v2.inner}>
            <Reveal className={v2.intro}>
              <h2 id="social-platforms-heading" className={v2.title}>
                {" The platforms we manage "}</h2>
              <p className={v2.lead}>{"We help you manage your accounts on the platforms that suit your audience and the nature of your business."}</p>
            </Reveal>
            <Reveal delay={80}>
              <PlatformTabs items={PLATFORMS} />
            </Reveal>
          </div>
        </section>

        <section className={`${v2.section} ${v2.industries}`} aria-labelledby="social-industries-heading">
          <div className={v2.inner}>
            <Reveal className={v2.intro}>
              <h2 id="social-industries-heading" className={v2.title}>
                {" Content that suits the nature of your business "}</h2>
            </Reveal>
            <ul className={v2.sectors}>
              {INDUSTRIES.map((item, index) => (
                <Reveal as="li" key={item.title} className={v2.sector} delay={(index % 3) * 80}>
                  <span className={v2.tileIcon}>
                    <Image src={item.icon} alt="" width={26} height={26} />
                  </span>
                  <h3 className={v2.sectorTitle}>{item.title}</h3>
                  <p className={v2.sectorText}>{item.text}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal className={v2.afterCards}>
              <Link href={"/en/sectors"} className={v2.outlineAction}>
                {" Explore the sectors we serve "}<Arrow dark />
              </Link>
            </Reveal>
          </div>
        </section>

        <section className={`${v2.section} ${v2.tight}`} aria-labelledby="social-approach-heading">
          <div className={v2.inner}>
            <Reveal className={v2.intro}>
              <h2 id="social-approach-heading" className={`${v2.title} ${v2.titleBlue}`}>
                {" How do we work with you? "}</h2>
            </Reveal>
            <StepsAccordion steps={STEPS} />
          </div>
        </section>

        <section className={`${v2.section} ${v2.tight}`} aria-labelledby="social-connected-heading">
          <div className={v2.inner}>
            <div className={v2.split}>
              <Reveal className={v2.splitCopy}>
                <h2 id="social-connected-heading" className={v2.splitTitle}>
                  {" Integrated creative and marketing services "}</h2>
                <p className={v2.splitText}>
                  {" Social media account management can be combined with other services Transformix provides, according to your project's needs. "}</p>
                <ul className={v2.linked}>
                  {CONNECTED.map((item) => (
                    <li key={item.title} className={v2.linkedItem}>
                      <span className={v2.linkedIcon}>
                        <Image src={item.icon} alt="" width={20} height={20} />
                      </span>
                      <div className={v2.linkedCopy}>
                        <h3 className={v2.linkedTitle}>{item.title}</h3>
                        <p className={v2.linkedText}>{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <Link href={creativeHref("overview")} className={v2.primaryAction}>
                  {" Explore Creative & Digital Marketing services "}<Arrow />
                </Link>
              </Reveal>
              <Reveal className={v2.splitMedia} delay={80}>
                <Image className={v2.cover} src={`${IMG}/connected.png`} alt="" fill sizes="(max-width: 1024px) 90vw, 540px" />
              </Reveal>
            </div>
          </div>
        </section>

        <section className={`${v2.section} ${v2.tight}`} aria-labelledby="social-models-heading">
          <div className={v2.inner}>
            <Reveal className={v2.intro}>
              <h2 id="social-models-heading" className={v2.title}>
                {" Collaboration models "}</h2>
            </Reveal>
            <ul className={v2.engagements}>
              {MODELS.map((item, index) => (
                <Reveal as="li" key={item.title} className={v2.engagement} delay={(index % 2) * 80}>
                  <div className={v2.engagementHead}>
                    <span className={v2.engagementIcon}>
                      <Image src={item.icon} alt="" width={22} height={22} />
                    </span>
                    <h3 className={v2.engagementTitle}>{item.title}</h3>
                  </div>
                  <p className={v2.engagementText}>{item.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className={v2.section} aria-labelledby="social-faq-heading">
          <div className={v2.inner}>
            <Reveal as="h2" id="social-faq-heading" className={v2.faqTitle}>
              {" Frequently asked questions "}</Reveal>
            <FaqAccordion items={FAQ} />
          </div>
        </section>

        <RequestSection
          id="social-closing-heading"
          formId="social-request"
          title={"Develop your brand's presence"}
          text={[
            "Whether you are starting your presence on social media platforms, developing existing accounts, or need a team specialized in managing content and communicating with the audience, we help you identify the services that suit your business.",
            "Share your current accounts and your goals, so we can learn about your needs and discuss the suitable scope of collaboration.",
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
