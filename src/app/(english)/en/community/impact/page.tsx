import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ApplicationForm } from "@/english/components/careers/ApplicationForm";
import { Callout } from "@/english/components/impact/Callout";
import { FaqAccordion } from "@/english/components/impact/FaqAccordion";
import { StepsAccordion } from "@/english/components/impact/StepsAccordion";
import styles from "@/english/components/impact/Impact.module.css";
import { Footer } from "@/english/components/sections/Footer";
import { Navbar } from "@/english/components/sections/Navbar";
import { SectorButton } from "@/english/components/sections/sectors/SectorButton";
import { Reveal } from "@/english/components/ui/Reveal";
import flow from "@/english/components/ui/SectionFlow.module.css";

export const metadata: Metadata = {
  title: "Sustainability and Social Responsibility | Transformix",
  description:
    "At Transformix, we see sustainability as part of how organizations are built and run, and of how technology is used to serve people over the long term.",
};

/* Figma 5313:54256 — الاستدامة والمسؤولية المجتمعية. The artboard is drawn
   left to right, so every row of cards below lists its items in reading order,
   from the right. The page's own navbar and footer are the site's. */

const ICONS = "/images/sustainability";

const PATHS = [
  {
    icon: "building",
    title: "Organizations",
    text: "For organizations that want to improve data quality and track their performance, we offer digital sustainability solutions as professional, commercial services.",
    label: "Explore digital sustainability solutions",
    href: "#digital-solutions",
  },
  {
    icon: "heart",
    title: "Associations and non-profit initiatives",
    text: "For associations and non-profit initiatives, we study technical sponsorship opportunities that let them run their services and reach their beneficiaries.",
    label: "Learn about technical sponsorship",
    href: "#tech-for-good",
  },
  {
    icon: "graduation",
    title: "Youth and learners",
    text: "Youth and learners are linked to the grants and training seats track through the academies, not through the technical sponsorship program itself.",
    label: "Explore learning opportunities",
    href: "/en/academy",
  },
];

const SERVICES = [
  {
    image: "/images/sustainability/service-readiness.jpg",
    title: "Digital and data readiness assessment",
    text: "We review the systems currently in use, the sources of information, how data is recorded and verified, and the roles that rely on the indicators. The organization comes away with a practical picture of the data available and the gaps that need work, with implementation priorities ranked by impact, cost and readiness.",
  },
  {
    image: "/images/sustainability/service-esg.jpg",
    title: "Environmental, social and governance dashboards",
    text: "We design monitoring dashboards that bring together the environmental, social, governance and operational indicators relevant to the organization, showing the source of each indicator, when it was last updated and who approves it. The aim is for decision-makers to read trends, interpret differences and take action backed by traceable data.",
  },
  {
    image: "/images/sustainability/service-efficiency.jpg",
    title: "Resource and operations efficiency",
    text: "We use the capabilities of systems, analytics and integration, and where appropriate sensing technologies, to track resource consumption, waste, failures and indicators tied to quality and production. The solution is set according to the nature of the site or activity, the kind of data that can be collected, and the organization's ability to benefit from it.",
  },
  {
    image: "/images/sustainability/service-governance.jpg",
    title: "Data governance and disclosure support",
    text: "We help digitize policies, approval workflows and internal follow-up procedures, and prepare the data and outputs that sustainability and reporting teams need. We treat disclosure requirements as set by the relevant body and the regulated market, without claiming that technology solutions on their own amount to professional certification or independent assurance.",
  },
];

const SECTORS = [
  { icon: "factory", title: "Industry & Manufacturing" },
  { icon: "graduation", title: "Education and training" },
  { icon: "briefcase", title: "Services" },
  { icon: "users", title: "Cooperatives & Associations" },
  { icon: "plane", title: "Logistics activities" },
];

const OPTIONS = [
  { icon: "globe", title: "Informational website", text: "Developing an informational website within a defined scope." },
  { icon: "book", title: "Learning platform", text: "Providing a learning platform for the initiative's programs." },
  { icon: "layers", title: "Trial of one of the company's products", text: "Trying one of Transformix's products for an agreed period." },
  { icon: "calendar-check", title: "Registration and follow-up form", text: "Developing a form to register and follow up participants." },
  { icon: "message", title: "Specialized technical mentoring", text: "Providing specialized technical mentoring according to the initiative's needs." },
];

/* 01 sits at the right, each step with its own photo. */
const STEPS = [
  {
    title: "Submit the request",
    text: "The organization introduces the initiative, its beneficiaries and its technical need.",
    image: "/images/sustainability/step-1.jpg",
  },
  {
    title: "Acknowledgement of receipt",
    text: "An acknowledgement with a reference number for the request is sent.",
    image: "/images/sustainability/step-2.jpg",
  },
  {
    title: "Review and assessment",
    text: "Eligibility, solution fit, resources, operating cost and sustainability are reviewed, and further clarification may be requested before a decision is made.",
    image: "/images/sustainability/step-3.jpg",
    /* The frame's third variant runs 18px taller, its copy wrapping to two lines. */
    height: 538,
    imageTop: 254,
  },
  {
    title: "Decision and agreement",
    text: "The decision, the scope and duration of support, and each party's responsibilities are set in a written agreement if approved.",
    image: "/images/sustainability/step-4.jpg",
    height: 535,
    imageTop: 254,
  },
];

const LEARNING = [
  { icon: "graduation", title: "Specific free seats" },
  { icon: "trending", title: "Partial support for learning fees" },
  { icon: "book", title: "Selected digital materials" },
  { icon: "users", title: "Seats coordinated with a partner non-profit" },
];

const QUESTIONS = [
  {
    question: "Does submitting a sponsorship request mean a commitment to accept it?",
    answer:
      "No. Solution fit, resources, operating cost and sustainability are reviewed, and the decision, the scope and duration of support, and each party's responsibilities are set in a written agreement if approved.",
  },
  {
    question: "Does sponsorship cover hosting or domain fees?",
    answer:
      "No. Sponsorship does not automatically cover hosting, domain names, external subscriptions or future development; the scope of support and each party's responsibilities are set in a written agreement if approved.",
  },
  {
    question: "Who can apply for technical sponsorship?",
    answer:
      "Associations, non-profit organizations, educational, environmental and youth initiatives, and community projects with clear beneficiaries. Each organization's eligibility is reviewed according to the nature of its activity, its country's requirements and the documents needed to work with it.",
  },
  {
    question: "What happens after the request is submitted?",
    answer:
      "An acknowledgement with a reference number is sent, then the request goes through an eligibility review, a technical assessment, a cost review and a management decision, according to the approved procedures. Further clarification may be requested before a decision is made.",
  },
  {
    question: "Is joining a training program at the academies a promise of employment?",
    answer:
      "No. Joining a training program is not a promise of employment or of practical training within the company, and each opportunity depends on the available program, the participation requirements and the approved resources.",
  },
  {
    question: "Do technology solutions amount to professional certification of disclosure data?",
    answer:
      "No. We treat disclosure requirements as set by the relevant body and the regulated market, and technology solutions on their own do not amount to professional certification or independent assurance.",
  },
];

/** The artboard's arrow-forward icon: dark on the white button, white on blue,
    blue on a text link. */
function Arrow({ tone }: { tone: "dark" | "light" | "blue" }) {
  const src =
    tone === "blue"
      ? `${ICONS}/icon-arrow-blue.svg`
      : `/images/ecommerce/icon-arrow-${tone}.svg`;
  return <Image className={styles.arrow} src={src} alt="" width={20} height={20} />;
}

function Icon({ name }: { name: string }) {
  return <Image className={styles.cardIcon} src={`${ICONS}/icon-${name}.svg`} alt="" width={30} height={30} />;
}

/** A section's centred heading, with the lead the artboard sets under it. */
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

/** Copy beside a photo: the photo sits at the left, as on the artboard. */
function Split({ id, title, image, tall, children }: {
  id: string;
  title: string;
  image: string;
  /** The photo's height on the artboard, in px. */
  tall: number;
  children: ReactNode;
}) {
  return (
    <div className={styles.split}>
      <div className={styles.splitCopy}>
        <Reveal as="h2" id={id} className={styles.title}>
          {title}
        </Reveal>
        {children}
      </div>
      <Reveal className={styles.splitMedia} delay={80} style={{ "--photo-h": `${tall / 10}rem` } as CSSProperties}>
        <Image className={styles.photo} src={image} alt="" fill sizes="(max-width: 1024px) 90vw, 540px" />
      </Reveal>
    </div>
  );
}

/** /community/impact (Figma 5313:54256) — sustainability and community
    responsibility: the three paths, the company's own sustainability, the
    digital-sustainability services, the Tech for Good sponsorship with its
    request form, and the learning track. */
export default function ImpactPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${styles.main}`}>
        <section className={styles.hero} aria-labelledby="impact-heading">
          <div className={styles.heroMedia} aria-hidden="true">
            <Image className={styles.heroImage} src={`${ICONS}/banner.png`} alt="" fill preload sizes="100vw" />
          </div>
          <div className={styles.heroCopy}>
            <Reveal as="h1" id="impact-heading" className={styles.heroTitle}>
              {" Sustainability & Social Responsibility "}</Reveal>
            <Reveal as="p" className={styles.heroText} delay={60}>
              {" At Transformix, we see sustainability as part of how organizations are built and run, and of how technology is used to serve people over the long term. For an industrial, cooperative or educational organization, sustainability is tied to its ability to use its resources wisely, protect the continuity of its services, and understand the impact of its decisions on employees, beneficiaries and society. These things are not achieved by a general slogan, but through usable data, clear responsibilities and digital applications that fit the reality of the organization. "}</Reveal>
            <Reveal className={styles.heroActions} delay={120}>
              <Link href="#digital-solutions" className={`${styles.button} ${styles.heroPrimary}`}>
                {" Explore digital sustainability solutions "}<Arrow tone="dark" />
              </Link>
              <Link href="#tech-for-good" className={`${styles.button} ${styles.heroSecondary}`}>
                {" Learn about technical sponsorship "}<Arrow tone="light" />
              </Link>
            </Reveal>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="impact-overview-heading">
          <div className={styles.inner}>
            <Split
              id="impact-overview-heading"
              title={"Sustainability with value for business and society"}
              image={`${ICONS}/overview.jpg`}
              tall={334}
            >
              <Reveal as="p" className={styles.body} delay={60}>
                {" Transformix works in this field through three paths that share one goal but differ in the nature of the work: developing its own internal sustainability practices, providing technology and advisory services to organizations that manage sustainability and governance indicators, and making part of its technical expertise available to educational and community initiatives through selective support programs. Alongside these sits a learning track within our academies, focused on opening up learning opportunities and building capabilities when the programs and the resources allocated to them are approved. "}</Reveal>
            </Split>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="impact-paths-heading">
          <div className={styles.inner}>
            <Intro id="impact-paths-heading" title={"Clear paths for every organization's needs"} />
            <ul className={`${styles.cards} ${styles.cardsThree}`}>
              {PATHS.map((path, index) => (
                <Reveal as="li" key={path.title} className={`${styles.card} ${styles.cardTinted}`} delay={index * 80}>
                  <Icon name={path.icon} />
                  <h3 className={styles.cardTitle}>{path.title}</h3>
                  <p className={styles.cardText}>{path.text}</p>
                  <Link href={path.href} className={styles.linkButton}>
                    {path.label}
                    <Arrow tone="blue" />
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="impact-institutional-heading">
          <div className={styles.inner}>
            <Split
              id="impact-institutional-heading"
              title={"Our corporate sustainability"}
              image={`${ICONS}/institutional.png`}
              tall={830}
            >
              <Reveal as="p" className={styles.body} delay={60}>
                {" We start sustainability inside the company, where daily decisions are tied to how resources are used, how employees' skills are developed, how operations are governed and how good the services we deliver to clients are. We are developing a gradual approach to measuring these aspects, instead of announcing results we do not yet have complete data to prove. That includes defining the indicators that suit the nature of our business, the sources of data, who is responsible for reviewing them, and how they can be used to improve operational decisions. "}</Reveal>
              <Reveal as="p" className={styles.body} delay={100}>
                {" This approach shows in our technology choices too. Systems that are easy to run and update, knowledge that can move between teams, and attention to data privacy and security are all elements that help build more durable services that rely less on temporary fixes. Developing periodic sustainability reports based on actual performance is an organizational goal we are working to establish, not a certification we claim to hold or a numerical commitment we promise to meet before measuring. "}</Reveal>
              <Callout
                label={"People, governance and operational efficiency"}
                text={"We give importance to developing skills, clear roles and responsibilities, data governance and the sustainability of knowledge within teams, alongside practices tied to the responsible use of technology. We assess improvement opportunities by their impact on the quality of work, the customer experience and our ability to continue, not by the number of initiatives we announce."}
              />
            </Split>
          </div>
        </section>

        <section
          id="digital-solutions"
          className={`${styles.section} ${styles.tinted}`}
          aria-labelledby="impact-services-heading"
        >
          <div className={styles.inner}>
            <Intro
              id="impact-services-heading"
              title={"Digital sustainability solutions for organizations"}
              text={"Sustainability, operations and governance departments need a coherent picture of the organization's performance, one that goes beyond separate spreadsheets and reports compiled by hand at the end of each period. Transformix helps organizations structure their data and connect it to their existing systems, and develops tools that present indicators in a form that can be reviewed and turned into decisions."}
            />
            <ul className={styles.serviceList}>
              {SERVICES.map((service) => (
                <Reveal as="li" key={service.title} className={styles.service}>
                  <div className={styles.serviceBody}>
                    <h3 className={styles.serviceTitle}>{service.title}</h3>
                    <p className={styles.serviceText}>{service.text}</p>
                    <SectorButton className={styles.primaryButton}>
                      {" Learn about the service "}<Arrow tone="light" />
                    </SectorButton>
                  </div>
                  <div className={styles.serviceMedia}>
                    <Image
                      className={styles.photo}
                      src={service.image}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 90vw, 600px"
                    />
                  </div>
                </Reveal>
              ))}
            </ul>
            <Callout
              label={"Scope of service"}
              text={"This service combines an understanding of operations with the design of data systems and the development of applications and monitoring dashboards. A project's scope may include integration with enterprise systems, improving how data is collected and verified, automating some processes, and building reports that help management compare performance across set periods. Responsibility for approving disclosure data, and for any independent review or assurance, rests with the relevant bodies and the agreed engagement."}
            />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="impact-sectors-heading">
          <div className={styles.inner}>
            <Intro
              id="impact-sectors-heading"
              title={"Sectors and use cases"}
              text={"These capabilities can be adapted to different sectors, according to the differences in operations, data and requirements in each one. Outputs are set with the client after the actual scope of work is understood, rather than offering one package for everyone."}
            />
            <ul className={`${styles.cards} ${styles.cardsFive}`}>
              {SECTORS.map((sector, index) => (
                <Reveal as="li" key={sector.title} className={styles.card} delay={index * 60}>
                  <Icon name={sector.icon} />
                  <h3 className={styles.cardTitle}>{sector.title}</h3>
                </Reveal>
              ))}
            </ul>
            <Reveal className={styles.centered}>
              <SectorButton className={styles.primaryButton}>
                {" Discuss your organization's digital sustainability requirements "}<Arrow tone="light" />
              </SectorButton>
            </Reveal>
          </div>
        </section>

        <section id="tech-for-good" className={styles.section} aria-labelledby="impact-tech-heading">
          <div className={styles.inner}>
            <Split
              id="impact-tech-heading"
              title={"Technology for Good"}
              image={`${ICONS}/tech-for-good.jpg`}
              tall={582}
            >
              <Reveal as="p" className={styles.body} delay={60}>
                {" Many associations and community initiatives have deep experience serving their beneficiaries, but need suitable digital tools to manage their programs, ease communication and follow up participants. The \"Transformix Technology for Good\" program provides a framework for considering selective technical sponsorship for non-profit organizations and for educational, social and environmental initiatives, in line with the nature of their activity and the resources the company can provide. "}</Reveal>
              <Reveal as="p" className={styles.body} delay={100}>
                {" We do not see sponsorship as delivering a website and then ending the relationship, but as helping an organization run a clear service that real people benefit from. That is why the assessment starts with understanding the beneficiaries, what the initiative team needs to manage the work, and its ability to keep running the solution after handover. The right step may be a simple website and a registration form, a learning system, a tool for managing participants, or a specific technical consultation; the biggest solution is not necessarily the best fit. "}</Reveal>
            </Split>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="impact-options-heading">
          <div className={styles.inner}>
            <Intro
              id="impact-options-heading"
              title={"Forms of sponsorship that can be considered"}
              text={"Offering any option depends on the organization's eligibility and on agreement on the scope of support, the resources, the costs and the responsibilities."}
            />
            <ul className={`${styles.cards} ${styles.cardsFive}`}>
              {OPTIONS.map((option, index) => (
                <Reveal as="li" key={option.title} className={`${styles.card} ${styles.cardTinted}`} delay={index * 60}>
                  <Icon name={option.icon} />
                  <h3 className={styles.cardTitle}>{option.title}</h3>
                  <p className={styles.cardText}>{option.text}</p>
                </Reveal>
              ))}
            </ul>
            <Callout
              label={"Who can apply?"}
              text={"Associations, non-profit organizations, educational, environmental and youth initiatives, and community projects with clear beneficiaries. Each organization's eligibility is reviewed according to the nature of its activity, its country's requirements and the documents needed to work with it."}
            />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="impact-approach-heading">
          <div className={styles.inner}>
            <Intro
              id="impact-approach-heading"
              title={"How do we handle requests?"}
              text={"Submitting a request is not a commitment to accept it, and sponsorship does not automatically cover hosting, domain names, external subscriptions or future development."}
            />
            <StepsAccordion steps={STEPS} />
          </div>
        </section>

        <section id="learning" className={styles.section} aria-labelledby="impact-learning-heading">
          <div className={styles.inner}>
            <Split
              id="impact-learning-heading"
              title={"Learning and capacity building"}
              image={`${ICONS}/learning.png`}
              tall={460}
            >
              <Reveal as="p" className={styles.body} delay={60}>
                {" Technology's impact becomes more lasting when knowledge is available to the people able to use and develop it. That is why part of Transformix's community contribution is tied to its academies and training tracks, where we consider offering free or subsidized seats in selected programs for young people, graduates and beneficiaries nominated by partner organizations. This track is built on applied learning and professional skills, while keeping the training content and its management independent of the technical sponsorship program for associations. "}</Reveal>
              <Reveal as="p" className={styles.body} delay={100}>
                {" The nature of each opportunity depends on the available program, the applicant's level, the participation requirements and the approved resources. We do not announce fixed numbers or percentages before they are approved, and joining a training program is not a promise of employment or of practical training within the company. "}</Reveal>
            </Split>
            <ul className={`${styles.cards} ${styles.cardsFour}`}>
              {LEARNING.map((item, index) => (
                <Reveal as="li" key={item.title} className={styles.card} delay={index * 60}>
                  <Icon name={item.icon} />
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                </Reveal>
              ))}
            </ul>
            <Callout
              label={"How are opportunities offered and requests selected?"}
              text={"Each opportunity is published on the program's page in the academy, with a description of the skills, the level, the date, the eligibility conditions and the number of places available if approved. Requests are reviewed on the basis of the program's fit, readiness to benefit and the announced criteria, with clear responsibility for acceptance and communication."}
            />
            <Reveal className={styles.centered}>
              <Link href={"/en/academy"} className={`${styles.button} ${styles.primaryButton}`}>
                {" Explore the academies' programs and approved support opportunities "}<Arrow tone="light" />
              </Link>
            </Reveal>
          </div>
        </section>

        <section
          id="join"
          className={`${styles.section} ${styles.tinted}`}
          aria-labelledby="impact-application-heading"
        >
          <div className={styles.inner}>
            <Intro
              id="impact-application-heading"
              title={"Technical sponsorship request"}
              text={"This form helps us understand the nature of the initiative, the people it serves, and its team's practical needs before we assess how suitable technical support would be. Please give a realistic description of the initiative and its services, and explain its current stage and what it most needs to develop its work."}
            />
            <Reveal className={styles.formSlot} delay={80}>
              <ApplicationForm form="sponsorship" labelledBy="impact-application-heading" variant="v2" />
            </Reveal>
            <div className={styles.formSlot}>
              <Callout
                label={"What happens after submission?"}
                text={"An acknowledgement with a reference number is sent, then the request goes through an eligibility review, a technical assessment, a cost review and a management decision, according to the approved procedures. Further clarification may be requested before a decision is made. Data is used to review the request and to communicate about it in line with the approved privacy policy."}
              />
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.faqSection}`} aria-labelledby="impact-faq-heading">
          <div className={styles.inner}>
            <Reveal as="h2" id="impact-faq-heading" className={styles.faqTitle}>
              {" Frequently asked questions "}</Reveal>
            <FaqAccordion items={QUESTIONS} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
