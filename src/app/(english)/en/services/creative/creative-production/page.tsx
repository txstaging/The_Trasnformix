import type { Metadata } from "next";
import { SectionIntro } from "@/english/components/academies/AcademiesKit";
import { CreativeIntro, CreativeNav, creativePage, SectorBanner } from "@/english/components/creative/CreativeKit";
import {
  CpSection,
  InfoCards,
  SplitLayout,
  Callout,
  cp,
  type Info,
} from "@/english/components/creative/creative-production/CreativeProduction";
import { RequestSection } from "@/english/components/creative/redesign/RequestClosing";
import { ServiceCards } from "@/english/components/creative/redesign/ServiceCards";
import { StepsAccordion } from "@/english/components/impact/StepsAccordion";
import { FaqAccordion } from "@/english/components/impact/FaqAccordion";
import { Footer } from "@/english/components/sections/Footer";
import { Navbar } from "@/english/components/sections/Navbar";
import { Reveal } from "@/english/components/ui/Reveal";
import flow from "@/english/components/ui/SectionFlow.module.css";
import { tajawal } from "@/lib/fonts";

const IMAGES = "/images/creative/redesign";

export const metadata: Metadata = {
  title: "Creative Design and Media Production | Transformix",
  description:
    "Audiences do not discover information in the same way: some prefer a short video, others engage with an illustrated story or a visual explainer, while a specialized audience needs a precise presentation or an interactive experience. Effective content chooses the medium that fits the message and the people receiving it.",
};

const icon = (name: string) => `/icons/creative/${name}.svg`;

/* Figma 4850:8091, in reading order (the first sits on the right). */
const FORMS: readonly Info[] = [
  {
    icon: icon("social-megaphone"),
    title: "Video and animation",
    text: "Corporate and documentary films, short video, motion graphics, explainers, and visual and audio treatment.",
  },
  {
    icon: "/icons/academies/layers.svg",
    title: "Design and visual storytelling",
    text: "Graphic design, comics, characters and illustrations, illustrated books, infographics.",
  },
  {
    icon: icon("cp-book"),
    title: "Digital knowledge and learning",
    text: "Educational content, mind maps, micro-learning, educational games and activities.",
  },
  {
    icon: "/icons/academies/grid.svg",
    title: "Interactive content and experiences",
    text: "Try-it models, interactive scenarios, immersive media, narrative maps.",
  },
  {
    icon: "/icons/academies/briefcase.svg",
    title: "Commercial and corporate content",
    text: "Product and tourism materials, visual presentations and reports, filming of operations and the customer journey.",
  },
  {
    icon: "/icons/academies/database.svg",
    title: "Digital assets and content reuse",
    text: "Image and component libraries, archiving, conversion to multiple formats, and repeatable workflows.",
  },
];

/* Figma 5307:44785: nine service cards, each with its own photo. */
const CAPABILITIES_RAW = [
  {
    title: "Video and digital film production",
    text: "Visual content that presents a product, an organization, an experience or knowledge: introductory videos, interviews, short films, event coverage, educational materials and content suited to digital publishing. The scope is set by the need for scriptwriting, filming, directing, editing, color grading, sound and different versions.",
  },
  {
    title: "Motion graphics and animation",
    text: "Animation that explains an idea, a process or a service, including animating elements, data, characters, interfaces and explanatory scenes. The artistic style is chosen according to the level of detail, the audience and the channel.",
  },
  {
    title: "Graphic design and visual production",
    text: "Advertising and corporate materials, print, catalogues, presentations, covers and digital components. The service includes developing reusable templates, in line with the brand's approved identity.",
  },
  {
    title: "Commercial and visual photography",
    text: "Photography of products, activities, sites, events, teams and corporate materials according to the available production arrangements, with image processing and preparation for websites, stores, campaigns and print. We distinguish real photographs from illustrative or generated images.",
  },
  {
    title: "Comics and illustrated stories",
    text: "Sequential stories, characters, dialogue and illustrations aimed at awareness, education, and presenting products and procedures. We can produce comic strips, long-form digital stories and illustrated training guides, keeping the style, characters and language consistent.",
  },
  {
    title: "Infographics and information design",
    text: "Designing data and concepts as clear graphics: mind maps, process diagrams, customer journeys, timelines, charts, reports and visual presentations. The accuracy of information and its sources are reviewed before production.",
  },
  {
    title: "Educational and interactive content",
    text: "Explainer videos, educational books and illustrations, micro-learning units, quizzes, activities, educational games and interactive models. Outputs can be prepared for digital learning environments according to the agreed technical requirements.",
  },
  {
    title: "3D visualization and immersive experiences",
    text: "3D models and scenes to present products, components, processes and experiences, with options for illustrative rendering, simulation and interaction depending on the use. The required fidelity and the limits of simulation are set in the scope of work.",
  },
  {
    title: "Audio and multi-format production",
    text: "Audio processing, voice-over and video companion versions when agreed, and preparing content for landscape, portrait and square display, with versions for different languages and channels. Producing a podcast or complete recordings is defined as specialist work within the project.",
  },
] as const;

const CAPABILITY_IMAGES = [
  "6d787.jpg",
  "a87a5.jpg",
  "3182b.jpg",
  "9f934.jpg",
  "b2129.jpg",
  "be6df.jpg",
  "1dc84.jpg",
  "462ed.jpg",
  "61828.jpg",
] as const;

const CAPABILITIES = CAPABILITIES_RAW.map((item, i) => ({
  ...item,
  image: `${IMAGES}/${CAPABILITY_IMAGES[i]}`,
}));

/* Figma 4851:7509, in reading order. */
const SECTORS: readonly Info[] = [
  {
    icon: icon("hub-sector-ecommerce"),
    title: "Commerce and retail",
    text: "Product photography, usage videos, advertising materials, catalogues and visual stories.",
  },
  {
    icon: icon("hub-sector-education"),
    title: "Education and training",
    text: "Visual explainers, educational comics, mind maps, interactive units and learning games.",
  },
  {
    icon: icon("hub-sector-tourism"),
    title: "Tourism and hospitality",
    text: "Filming experiences and destinations, visual previews, stories, maps, activities and booking content.",
  },
  {
    icon: icon("hub-sector-industry"),
    title: "Industry and engineering",
    text: "Filming of operations and products, technical illustrations, 3D animation and safety content.",
  },
  {
    icon: icon("hub-sector-business"),
    title: "Companies and institutions",
    text: "Introductory films, investor presentations, visual reports, employee content and news.",
  },
  {
    icon: icon("hub-sector-community"),
    title: "Community initiatives",
    text: "Awareness campaigns, illustrated stories, documenting initiatives, and impact and communication content.",
  },
];

/* Figma 5311:5056 (V2/Steps Accordion — Creative production): six steps, 01 at
   the start edge, each with its own photo. */
const STEPS = [
  { title: "Goal and audience", text: "The brief, usage channels and deliverables", image: `${IMAGES}/df08e.jpg` },
  { title: "Idea and treatment", text: "Script, artistic direction and references", image: `${IMAGES}/529f1.jpg` },
  { title: "Production", text: "Design, filming, animation and editing", image: `${IMAGES}/4a6bf.jpg` },
  { title: "Review", text: "Accuracy, rights, quality and feedback", image: `${IMAGES}/e6fc2.jpg` },
  { title: "Delivery", text: "The agreed formats, languages and sizes", image: `${IMAGES}/fe0b6.jpg` },
  { title: "Reuse", text: "Additional versions and channels when needed", image: `${IMAGES}/063e9.jpg` },
] as const;

/* Figma 4850:8118, in reading order. */
const ENGAGEMENTS: readonly Info[] = [
  {
    icon: icon("sparkles"),
    title: "Standalone project",
    text: "A video, an illustrated book, comics, a visual report or an interactive asset with clear specifications and deliverables.",
  },
  {
    icon: "/icons/academies/layers.svg",
    title: "Production package",
    text: "A set of linked assets for a campaign, a product launch or an educational program.",
  },
  {
    icon: icon("cp-calendar"),
    title: "Recurring production",
    text: "Monthly or seasonal materials according to an agreed production calendar and review stages.",
  },
  {
    icon: icon("media-users-26"),
    title: "Client team support",
    text: "Design, animation, editing or specialized production in collaboration with the organization's teams.",
  },
];

/* Figma 4850:8135; the answers are the FAQ instances' own text properties
   (only the first is drawn open). */
const FAQ = [
  {
    question: "Can comics or infographics be done as a standalone service?",
    answer: "Yes. Any specific deliverable can be requested on its own or as part of an integrated set of materials.",
  },
  {
    question: "Does all the work rely on artificial intelligence?",
    answer:
      "No. The work may be drawn, photographed or produced with traditional tools, or use modern technologies at specific steps. The choice follows the purpose, the quality and the rights.",
  },
  {
    question: "Can one video be turned into multiple pieces of content?",
    answer:
      "Excerpts, posters, images, illustrations, language versions and different sizes can be prepared, if the original material and its rights allow it.",
  },
  {
    question: "Do you provide source files?",
    answer: "Source files, licenses, and ownership and usage rights are clearly specified in the project proposal.",
  },
  {
    question: "Can interactive content be connected to a learning platform?",
    answer:
      "Integration can be studied according to the platform's requirements and the technical standards used, and implementation and testing are set within the project's scope.",
  },
] as const;

/** Figma 4850:7981 — التصميم الإبداعي والإنتاج الإعلامي (desktop 1440). */
export default function CreativeProductionPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${creativePage} ${tajawal.variable}`}>
        <CreativeNav current="creative" />

        <SectorBanner
          id="cp-banner-heading"
          className={cp.banner}
          image={`${IMAGES}/c5f52.jpg`}
          title={"Creative design and media production"}
          text={
            <p>
              <strong>{"AI expands production options; it does not replace the creator."}</strong>
              {" "}
              {" Audiences do not discover information in the same way: some prefer a short video, others engage with an illustrated story or a visual explainer, while a specialized audience needs a precise presentation or an interactive experience. Effective content chooses the medium that fits the message and the people receiving it. In the Transformix creative lab, writing, design, illustration, photography, animation and editing combine with digital production technologies to deliver commercial, educational and corporate content with a clear purpose and usable outputs. "}</p>
          }
          actions={[{ label: "Discuss your creative project", tone: "inverse" }]}
        />

        <CpSection compact cards labelledBy="cp-capabilities-heading">
          <CreativeIntro id="cp-capabilities-heading" title={"Our creative and production capabilities"} />
          <ServiceCards items={CAPABILITIES} />
        </CpSection>

        <CpSection band="subtle" labelledBy="cp-forms-heading">
          <CreativeIntro
            id="cp-forms-heading"
            title={"Choose the form of content that fits your message"}
            text={
              <>
                {" Videos, illustrated stories, interactive content and visual presentations; deliverables vary with the message, the audience and the channels of use. "}<br />
                {" Choose a standalone service or a set of linked work for your project. "}</>
            }
          />
          <InfoCards items={FORMS} columns={3} />
        </CpSection>

        <CpSection labelledBy="cp-ai-heading">
          <SplitLayout id="cp-ai-heading" title={"AI within the creative process"}>
            <Callout
              label={"Human creativity leads. Technology expands what is possible."}
              text={"AI tools make it possible to produce early concepts, prepare visual and audio elements, try artistic styles, and adapt material for more than one channel. But the value of the work is set by the clarity of the idea, the research, the quality of the writing, the designer's and director's sense, and the review of details. We do not treat a generated image alone as a finished project, and we do not present an imagined scene as a real photograph of a product or a facility."}
            />
          </SplitLayout>
        </CpSection>

        <CpSection labelledBy="cp-sectors-heading">
          <CreativeIntro id="cp-sectors-heading" title={"Practical applications for different sectors"} />
          <InfoCards items={SECTORS} columns={3} />
        </CpSection>

        <CpSection snug labelledBy="cp-process-heading">
          <CreativeIntro id="cp-process-heading" title={"How is your creative project run?"} blue />
          <Reveal>
            <StepsAccordion steps={STEPS} collapsed={140} />
          </Reveal>
        </CpSection>

        <CpSection band="card" labelledBy="cp-engagement-heading">
          <CreativeIntro id="cp-engagement-heading" title={"Collaboration models and deliverables"} />
          <InfoCards items={ENGAGEMENTS} columns={4} />
        </CpSection>

        <CpSection labelledBy="cp-faq-heading">
          <SectionIntro id="cp-faq-heading" title={"Frequently asked questions"} start />
          <FaqAccordion items={FAQ} />
        </CpSection>

        <RequestSection
          id="cp-closing-heading"
          formId="production-request"
          title={"Let's produce content worthy of your idea"}
          text={"A short film, an illustrated story, educational content, a visual presentation or an interactive experience; we define the creative treatment that suits your message, your audience and the channels you use, and deliver clear outputs that can be approved and handed over."}
        />
      </main>
      <Footer />
    </>
  );
}
