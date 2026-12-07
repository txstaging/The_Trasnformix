import type { Metadata } from "next";
import Image from "next/image";
import { CreativeNav, creativePage, SectorBanner } from "@/english/components/creative/CreativeKit";
import styles from "@/english/components/creative/media-buying/MediaBuying.module.css";
import { RequestSection } from "@/english/components/creative/redesign/RequestClosing";
import { FaqAccordion } from "@/english/components/impact/FaqAccordion";
import { StepsAccordion } from "@/english/components/impact/StepsAccordion";
import { Footer } from "@/english/components/sections/Footer";
import { Navbar } from "@/english/components/sections/Navbar";
import { ServiceAction } from "@/english/components/services/ServiceAction";
import { Reveal } from "@/english/components/ui/Reveal";
import flow from "@/english/components/ui/SectionFlow.module.css";
import { tajawal } from "@/lib/fonts";
import page from "@/app/(english)/en/services/creative/media-buying/page.module.css";

export const metadata: Metadata = {
  title: "Advertising Campaign Management and Performance Marketing | Transformix",
  description:
    "Whether your company is launching a new product, aiming to increase sales, or targeting customers in a new market, we help you choose the right platforms and manage your ad budget against clear goals and measurable indicators.",
};

const IMG = "/images/creative/media-buying/v2";
const ICON = "/icons/creative";

/* Figma 5307:44978, in reading order. */
const PLATFORMS = [
  {
    icon: `${ICON}/media-globe-22.svg`,
    title: "Google Ads",
    text: "Search ads to reach people interested in your services and products, plus display and shopping campaigns where the business fits and the requirements are met.",
  },
  {
    icon: `${ICON}/media-message-22.svg`,
    title: "Instagram Ads",
    text: "Reels, stories and post ads to introduce products to the audience and drive interest and orders.",
  },
  {
    icon: `${ICON}/media-users-22.svg`,
    title: "Facebook Ads",
    text: "Campaigns for brand awareness, lead generation, sales and retargeting, according to account settings and the available data.",
  },
  {
    icon: `${ICON}/media-sparkles-22.svg`,
    title: "TikTok Ads",
    text: "Short-video campaigns that reach the right audience with creative content in keeping with the nature of the platform.",
  },
  {
    icon: `${ICON}/media-megaphone-22.svg`,
    title: "Snapchat Ads",
    text: "Visual campaigns for products, services and activities that suit the Snapchat audience, especially when targeting specific segments in Gulf markets.",
  },
  {
    icon: `${ICON}/media-briefcase-22.svg`,
    title: "LinkedIn Ads",
    text: "Campaigns aimed at companies and decision-makers, to present professional services and attract business contact opportunities.",
  },
  {
    icon: `${ICON}/media-layers-22.svg`,
    title: "YouTube Ads",
    text: "Video ads to introduce the brand and products and explain services, within defined goals and budgets.",
  },
] as const;

/* Figma 5307:44964 — the seven service cards. */
const CAPABILITIES = [
  {
    title: "Ad strategy and budget planning",
    image: `${IMG}/service-1.png`,
    text: "We define the campaign goal, audience, market and budget with you, then draw up a plan showing the proposed channels, the ad messages, the allocation of spend, and success indicators that can be tracked.",
  },
  {
    title: "Search engine ad management",
    image: `${IMG}/service-2.png`,
    text: "We set up campaigns on Google and the relevant search engines, including researching search terms, writing ads, organizing ad groups, managing spend and measuring response.",
  },
  {
    title: "Social media ad management",
    image: `${IMG}/service-3.png`,
    text: "We prepare Instagram, Facebook, TikTok, Snapchat and LinkedIn ads according to each platform's audience, test messages and designs, and track spend and results.",
  },
  {
    title: "Lead generation campaigns",
    image: `${IMG}/service-4.png`,
    text: "We develop campaigns and contact forms that help attract inquiries related to your business, tracking the quality and cost of requests and whether they can become sales opportunities, not just their number.",
  },
  {
    title: "Retargeting campaigns",
    image: `${IMG}/service-5.png`,
    text: "We keep in touch with audiences who have previously engaged with your brand or visited your site, when valid data and suitable consents are available, with messages that match their stage of interest.",
  },
  {
    title: "Ad and conversion optimization",
    image: `${IMG}/service-6.png`,
    text: "We review targeting, ads, budgets and landing pages. We show what worked, what needs to change, and how spend can be directed based on actual results.",
  },
  {
    title: "Performance analytics and reports",
    image: `${IMG}/service-7.png`,
    text: "We provide clear reports on spend, reach, orders, conversions and return indicators where they can be measured accurately, with practical recommendations for the next stage.",
  },
] as const;

/* Figma 4973:9160, in reading order (the first sits on the right). */
const GOALS = [
  {
    icon: { src: `${ICON}/media-cart.svg`, size: 26 },
    title: "Increase sales and orders",
    text: "Campaigns for products, services and online stores, measuring orders and conversions once suitable tracking data is available.",
  },
  {
    icon: { src: "/icons/academies/briefcase.svg", size: 26 },
    title: "Generate B2B leads",
    text: "Campaigns aimed at decision-makers and those interested in professional services, focusing on the quality of inquiries and follow-up opportunities.",
  },
  {
    icon: { src: `${ICON}/media-launch.svg`, size: 26 },
    title: "Launch a brand or product",
    text: "Awareness and launch campaigns, testing ad messages, and building an initial presence that can be developed according to response.",
  },
  {
    icon: { src: `${ICON}/media-globe-26.svg`, size: 26 },
    title: "Expand into a new market",
    text: "Choosing platforms, messages and language to suit the market's characteristics, and starting with tests before expanding the budget.",
  },
  {
    icon: { src: `${ICON}/media-calendar-check-26.svg`, size: 26 },
    title: "Promote events and programs",
    text: "Campaigns to support registration, booking and participation in events and in educational and professional programs.",
  },
] as const;

/* Figma 5311:5643 — each step has its own photo. */
const STEPS = [
  {
    icon: { src: `${ICON}/media-users-26.svg`, size: 26 },
    title: "Understanding and planning",
    text: "We get to know your business, your audience, your budget, your existing accounts and the results you want to measure.",
    image: `${IMG}/step-1.jpg`,
  },
  {
    icon: { src: `${ICON}/media-megaphone-26.svg`, size: 26 },
    title: "Setup and launch",
    text: "We define the channels and messages, prepare the ads, targeting and measurement tools, and review the readiness of the accounts and landing pages.",
    image: `${IMG}/step-2.jpg`,
  },
  {
    icon: { src: `${ICON}/media-trending-26.svg`, size: 26 },
    title: "Monitoring and optimization",
    text: "We track spend and performance, and test suitable changes to messages, audiences and budget.",
    image: `${IMG}/step-3.jpg`,
  },
  {
    icon: { src: `${ICON}/media-chart-26.svg`, size: 26 },
    title: "Reports and decisions",
    text: "We share the results and what they mean, the actions taken, and the opportunities proposed for the next period.",
    image: `${IMG}/step-4.jpg`,
  },
] as const;

/* Figma 4973:8718, in reading order (01 on the right of the first row). */
const ENGAGEMENTS = [
  {
    icon: `${ICON}/media-calendar-check-24.svg`,
    title: "A specific campaign",
    text: "Planning, running and tracking a campaign tied to a specific goal or time period.",
  },
  {
    icon: `${ICON}/media-calendar-24.svg`,
    title: "Monthly management",
    text: "Ongoing campaign management, budget reviews, performance optimization and reports.",
  },
  {
    icon: `${ICON}/media-shield-check-24.svg`,
    title: "Account review and consulting",
    text: "Evaluating current campaigns and providing an improvement plan, with or without taking over execution.",
  },
  {
    icon: `${ICON}/media-layers-24.svg`,
    title: "An integrated marketing program",
    text: "Linking ad management with content production, design and analytics under a clear agreement.",
  },
] as const;

/* Figma 4973:8809. The artboard draws the first answer only; the others
   follow the page's own copy. */
const QUESTIONS = [
  {
    question: "Do you manage Instagram, Facebook and Google ads?",
    answer:
      "Yes, and campaigns can be managed on other platforms such as TikTok, Snapchat, LinkedIn and YouTube, depending on the audience, the project's goals and the readiness of the accounts.",
  },
  {
    question: "Can you work on my existing ad accounts?",
    answer:
      "Yes. We first review your existing ad accounts, then decide with you what can be improved and what needs to be set up, clarifying the permissions required and who owns the accounts.",
  },
  {
    question: "How do we decide the right budget?",
    answer:
      "We start from the campaign goal, the audience, the market and the proposed platforms, then propose an allocation of spend that can be reviewed and adjusted according to actual performance after launch.",
  },
  {
    question: "Does management include designing videos and ads?",
    answer:
      "These services are not automatically included in ad management, but they can be added to the scope of collaboration when design or video production is needed.",
  },
  {
    question: "Do the fees include the cost of advertising?",
    answer:
      "No. The ad spend budget is set separately from the management fees, and this is made clear in the commercial proposal along with the permissions, approvals and reporting frequency.",
  },
  {
    question: "Do you guarantee a specific number of customers or sales?",
    answer:
      "We do not offer hypothetical numbers or returns. We set measurable success indicators, and share the actual results and recommendations to improve them.",
  },
  {
    question: "How do I follow the results?",
    answer:
      "We provide clear reports on spend, reach, orders and conversions, explaining what the numbers mean, the actions taken and the opportunities proposed for the next period.",
  },
] as const;

const REQUEST = "media-request";

/** The V2 button's arrow, white on the blue pill. */
function Arrow() {
  return <Image src="/images/ecommerce/icon-arrow-light.svg" alt="" width={20} height={20} />;
}

/** Figma 5307:44959 — إدارة الحملات الإعلانية والتسويق بالأداء (Media Buying). */
export default function MediaBuyingPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${creativePage} ${tajawal.variable} ${page.main}`}>
        <CreativeNav current="marketing" />

        <SectorBanner
          id="media-banner-heading"
          className={`${styles.banner} ${page.banner}`}
          image={`${IMG}/banner.png`}
          focus="30% 30%"
          title={"Advertising campaigns and performance marketing"}
          text={
            <>
              <p>
                <strong>{"Ad campaigns with a clear plan, and professional management of every platform."}</strong>
                {" "}
                {" Whether your company is launching a new product, aiming to increase sales, or targeting customers in a new market, we help you choose the right platforms and manage your ad budget against clear goals and measurable indicators. "}</p>
              <p>
                {" Transformix manages paid campaigns on Google, Instagram, Facebook, TikTok, Snapchat, LinkedIn and YouTube, from planning, defining the audience and preparing ads through to tracking results and optimizing performance. Where needed, we combine ad management with creative design, data analysis and user experience. "}</p>
            </>
          }
          actions={[{ label: "Discuss your ad campaign", tone: "inverse" }]}
        />

        <section className={`${page.section} ${page.tight}`} aria-labelledby="media-capabilities-heading">
          <div className={`${page.inner} ${page.tightGap}`}>
            <Reveal className={page.intro}>
              <h2 id="media-capabilities-heading" className={page.title}>
                {" Our campaign management capabilities "}</h2>
            </Reveal>
            <ul className={page.cards}>
              {CAPABILITIES.map((item) => (
                <Reveal as="li" key={item.title} className={page.card}>
                  <div className={page.cardCopy}>
                    <h3 className={page.cardTitle}>{item.title}</h3>
                    <p className={page.cardText}>{item.text}</p>
                    <ServiceAction className={page.cardAction}>
                      {" Learn about the service "}<Arrow />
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

        <section id="platforms" className={page.section} aria-labelledby="media-platforms-heading">
          <div className={page.inner}>
            <Reveal className={page.intro}>
              <h2 id="media-platforms-heading" className={`${page.title} ${page.titleDark}`}>
                {" The advertising platforms we work on "}</h2>
              <p className={page.lead}>
                {" Each platform has its own audience and its own way of being used. We choose channels according to the product, the market, the budget and the campaign goal, and we may recommend a single platform or a multi-channel plan. "}</p>
            </Reveal>
            <div className={page.platforms}>
              <ul className={page.platformList}>
                {PLATFORMS.map((platform, index) => (
                  <Reveal as="li" key={platform.title} className={page.platform} delay={index * 40}>
                    <span className={page.platformIcon}>
                      <Image src={platform.icon} alt="" width={22} height={22} />
                    </span>
                    <div className={page.platformCopy}>
                      <h3 className={page.platformTitle}>{platform.title}</h3>
                      <p className={page.platformText}>{platform.text}</p>
                    </div>
                  </Reveal>
                ))}
              </ul>
              <Reveal className={page.platformPhoto} delay={80}>
                <Image className={page.cover} src={`${IMG}/platforms.png`} alt="" fill sizes="(max-width: 1024px) 90vw, 480px" />
              </Reveal>
            </div>
          </div>
        </section>

        <section className={page.section} aria-labelledby="media-goals-heading">
          <div className={page.inner}>
            <Reveal className={page.intro}>
              <h2 id="media-goals-heading" className={`${page.title} ${page.titleDark}`}>
                {" Campaigns that fit what you want to achieve "}</h2>
            </Reveal>
            <ul className={page.goals}>
              {GOALS.map((goal, index) => (
                <Reveal as="li" key={goal.title} className={page.goal} delay={(index % 3) * 80}>
                  <span className={page.goalIcon}>
                    <Image src={goal.icon.src} alt="" width={goal.icon.size} height={goal.icon.size} />
                  </span>
                  <h3 className={page.goalTitle}>{goal.title}</h3>
                  <p className={page.goalText}>{goal.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className={page.section} aria-labelledby="media-approach-heading">
          <div className={page.inner}>
            <Reveal className={page.intro}>
              <h2 id="media-approach-heading" className={`${page.title} ${page.titleBlue}`}>
                {" How do we run your campaign? "}</h2>
            </Reveal>
            <StepsAccordion steps={STEPS} />
          </div>
        </section>

        <section className={page.integrated} aria-labelledby="media-integrated-heading">
          <div className={page.inner}>
            <div className={page.split}>
              <Reveal className={page.splitCopy}>
                <h2 id="media-integrated-heading" className={page.splitTitle}>
                  {" Creativity, design and data in the service of your advertising "}</h2>
                <p className={page.splitText}>
                  {" Your campaign may need more than ad account management. That is why you can draw on Transformix's capabilities in ad design and video production, developing the identity of your messages, improving landing pages, setting up analytics, and connecting customer requests to follow-up systems. These services are set within the scope of collaboration, and are not automatically included in ad management. "}</p>
              </Reveal>
              <Reveal className={page.splitMedia} delay={80}>
                <Image className={page.cover} src={`${IMG}/integrated.png`} alt="" fill sizes="(max-width: 1024px) 90vw, 540px" />
              </Reveal>
            </div>
          </div>
        </section>

        <section className={`${page.section} ${page.tight}`} aria-labelledby="media-engagement-heading">
          <div className={page.inner}>
            <Reveal className={page.intro}>
              <h2 id="media-engagement-heading" className={page.title}>
                {" Ways to collaborate "}</h2>
            </Reveal>
            <ul className={page.engagements}>
              {ENGAGEMENTS.map((item, index) => (
                <Reveal as="li" key={item.title} className={page.engagement} delay={(index % 2) * 80}>
                  <div className={page.engagementHead}>
                    <span className={page.engagementIcon}>
                      <Image src={item.icon} alt="" width={22} height={22} />
                    </span>
                    <h3 className={page.engagementTitle}>{item.title}</h3>
                  </div>
                  <p className={page.engagementText}>{item.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className={page.section} aria-labelledby="media-faq-heading">
          <div className={page.inner}>
            <Reveal as="h2" id="media-faq-heading" className={page.faqTitle}>
              {" Frequently asked questions "}</Reveal>
            <FaqAccordion items={QUESTIONS} />
          </div>
        </section>

        <RequestSection
          id="media-request-heading"
          formId={REQUEST}
          form="mediaBuying"
          title={"Let's plan your next campaign"}
          text={"Tell us about your business, what you want to achieve, the platforms you use and your approximate budget. We will discuss with you the scope of management, the channels and the creative capabilities your project needs."}
        />
      </main>
      <Footer />
    </>
  );
}
