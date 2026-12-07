import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { ServiceRequestForm } from "@/components/services/ServiceRequestForm";
import { FaqAccordion } from "@/components/servicesV2/FaqAccordion";
import { StepsAccordion } from "@/components/impact/StepsAccordion";
import { V2Banner, V2Intro, V2Rows, V2Section, v2, type Cta, type Row } from "@/components/servicesV2/V2";
import { Reveal } from "@/components/ui/Reveal";
import flow from "@/components/ui/SectionFlow.module.css";
import { EXTRA_SERVICES, getServiceWebsite } from "@/lib/serviceNavigation";

export const metadata: Metadata = {
  title: "هندسة البرمجيات وتطوير الحلول المخصصة | Transformix",
  description:
    "خدمات هندسة البرمجيات وتطوير الحلول الرقمية، من بناء الأنظمة والتطبيقات المخصصة إلى تطوير المنتجات والمنصات الرقمية وتشغيلها.",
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
    title: "الأنظمة والبرمجيات المخصصة",
    text: "نصمم ونطور الأنظمة المؤسسية والبرمجيات المخصصة وفق طبيعة العمليات ومتطلبات الأعمال، بما يشمل بوابات العملاء والشركاء، وتطبيقات إدارة العمليات، ولوحات التحكم، والأنظمة متعددة المستخدمين.",
    cta: ask("تعرّف على الخدمة", { interest: "custom" }),
  },
  {
    image: "/images/services/software-v2/service-2.jpg",
    title: "تطبيقات الهواتف الذكية",
    text: "نصمم ونطور تطبيقات iOS وAndroid، باستخدام التطوير الأصلي (Native) أو متعدد المنصات (Cross-Platform)، مع ربط التطبيقات بالأنظمة المؤسسية وقواعد البيانات والخدمات الرقمية.",
    cta: visit("تعرّف على الخدمة", MOBILE_WEBSITE),
  },
  {
    image: "/images/services/software-v2/service-3.jpg",
    title: "هندسة المنتجات الرقمية",
    text: "نشارك المؤسسات وشركات التقنية ورواد الأعمال في تطوير المنتجات الرقمية، من تصميم البنية التقنية وبناء النماذج الأولية، إلى تطوير النسخ التشغيلية وإطلاقها وتحسينها. يشمل ذلك نماذج White-Label وشراكات التطوير التقني.",
    cta: ask("تعرّف على الخدمة", { interest: "product" }),
  },
  {
    image: "/images/services/software-v2/service-4.jpg",
    title: "تكامل الأنظمة وتحديث التطبيقات",
    text: "نطور واجهات البرمجة والتكاملات بين الأنظمة والتطبيقات، ونعمل على تحديث البرمجيات القائمة وتحسين أدائها. تشمل أعمالنا ربط التطبيقات بأنظمة ERP وCRM والمنصات الخارجية مع الاستفادة من المكونات القائمة.",
    cta: ask("تعرّف على الخدمة", { interest: "integration" }),
  },
  {
    image: "/images/services/software-v2/service-5.jpg",
    title: "الاختبار والجودة والدعم المستمر",
    text: "نقدم خدمات اختبار البرمجيات وضمان الجودة، ومعالجة العيوب، وإدارة التحديثات، والصيانة والتطوير المستمر، وفق متطلبات المشروع ومستويات الخدمة المتفق عليها.",
    cta: ask("تعرّف على الخدمة", { interest: "quality" }),
  },
  {
    image: "/images/services/software-v2/service-6.jpg",
    title: "المنصات وتطبيقات الويب",
    text: "نطور منصات الويب والتطبيقات الرقمية، بدءًا من تصميم الواجهات وتجربة المستخدم وحتى بناء الأنظمة الخلفية وقواعد البيانات ولوحات الإدارة. تشمل قدراتنا تطوير المنصات متعددة المستخدمين والخدمات الإلكترونية والتطبيقات السحابية والتكاملات المرتبطة بها.",
    cta: visit("تعرّف على الخدمة", getServiceWebsite("web")),
  },
];

/* 5308:2183 — 01 sits at the right, each step with its own photo. */
const STEPS = [
  {
    title: "شريك تطوير برمجي",
    text: "تنفيذ مشروعات كاملة لشركات التكنولوجيا وشركاء الأعمال، بما يشمل White-Label.",
    image: "/images/services/software-v2/step-1.jpg",
  },
  {
    title: "فرق هندسية مخصصة",
    text: "متخصصون وفرق تطوير تعمل مع فريق العميل أو تحت قيادته وفق احتياجات المشروع.",
    image: "/images/services/software-v2/step-2.jpg",
  },
  {
    title: "تطوير مشروع متكامل",
    text: "من تحديد المتطلبات والتصميم الهندسي وحتى التطوير والاختبار والتسليم، وفق نطاق محدد.",
    image: "/images/services/software-v2/step-3.jpg",
  },
  {
    title: "التطوير والدعم المستمر",
    text: "صيانة وتطوير وتحديثات مستمرة ضمن اتفاقيات تشغيل ودعم.",
    image: "/images/services/software-v2/step-4.jpg",
  },
];

/* 5331:58904 — right to left. Each icon keeps its own drawn size inside the
   64px slot. */
const TECHNOLOGIES = [
  { icon: "research", width: 51.8188, height: 53, title: "البحث والتطوير", text: "نماذج أولية واختبار أفكار وحلول جديدة." },
  { icon: "creative", width: 45, height: 54, title: "التصميم والإبداع", text: "تجربة المستخدم والواجهات والهوية الرقمية." },
  { icon: "software", width: 65, height: 49.0007, title: "أنظمة المؤسسات", text: "تكامل البرمجيات مع أنظمة ERP وCRM." },
  { icon: "ai", width: 57, height: 57, title: "الذكاء الاصطناعي وعلوم البيانات", text: "دمج التحليلات والوكلاء الأذكياء داخل التطبيقات." },
] as const;

/* 5331:58942 */
const QUESTIONS = [
  {
    question: "هل تقدم ترانسفورمكس تطوير برمجيات مخصصة بالكامل؟",
    answer: "نعم. نطور أنظمة ومنصات وتطبيقات جديدة وفق متطلبات العميل، كما نعمل على تطوير البرمجيات القائمة وتحديثها.",
  },
  {
    question: "هل يمكن لشركة برمجيات الاستعانة بترانسفورمكس لتنفيذ مشروعات عملائها؟",
    answer: "نعم. يمكننا العمل كشريك تطوير تقني، وتنفيذ مشروعات كاملة أو مكونات محددة، بما في ذلك نموذج White-Label.",
  },
  {
    question: "هل يمكن تطوير جزء من نظام قائم دون استبداله؟",
    answer: "نعم، بعد مراجعة النظام الحالي وتحديد إمكانات التعديل والتكامل والقيود التقنية.",
  },
  {
    question: "هل تقدمون الصيانة والدعم بعد إطلاق المشروع؟",
    answer: "نعم. يمكن الاتفاق على الصيانة والتحديثات والتطوير المستمر وفق نطاق ومستويات خدمة محددة.",
  },
  {
    question: "هل يمكن توفير فريق هندسي للعمل مع فريقنا الحالي؟",
    answer: "نعم. نوفر فرقًا ومتخصصين وفق نموذج عمل متفق عليه، سواء لمشروع محدد أو تعاون مستمر.",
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
          title="هندسة البرمجيات وتطوير الحلول المخصصة"
          text="تقدم ترانسفورمكس خدمات هندسة البرمجيات وتطوير الحلول الرقمية، من بناء الأنظمة والتطبيقات المخصصة إلى تطوير المنتجات والمنصات الرقمية وتشغيلها. نجمع الخبرات الهندسية وتصميم تجربة المستخدم وتكامل الأنظمة، مع توظيف الذكاء الاصطناعي والتكنولوجيا الحديثة وفق طبيعة المشروع."
          actions={[{ cta: ask("ناقش مشروعك معنا"), look: "light" }]}
        />

        <V2Section labelledBy="software-capabilities-heading" loose>
          <V2Intro
            id="software-capabilities-heading"
            title="خدمات هندسة البرمجيات"
            text={<p>خدمات متخصصة لبناء البرمجيات وتطويرها وصيانتها بما يتناسب مع احتياجات الأعمال.</p>}
            large
          />
          <V2Rows items={CAPABILITIES} />
        </V2Section>

        <V2Section labelledBy="software-journey-heading">
          <V2Intro
            id="software-journey-heading"
            title="كيف نعمل معك؟"
            text={<p>نختار نموذج التنفيذ وفق طبيعة المشروع وحجم الفريق ومسؤوليات كل طرف.</p>}
            spaced
          />
          <StepsAccordion steps={STEPS} />
        </V2Section>

        <V2Section labelledBy="software-tech-heading">
          <V2Intro
            id="software-tech-heading"
            title="تقنيات تدعم تطوير منتجاتك"
            text={
              <p>
                نستخدم تقنيات وأطر تطوير متعددة وفق متطلبات المشروعات، تشمل Flutter وNext.js
                وPython و.NET وDocker، إلى جانب قواعد البيانات وأدوات التكامل والنشر. كما نوظف
                قدرات الذكاء الاصطناعي والأتمتة وعلوم البيانات داخل التطبيقات عند الحاجة. حلول
                مترابطة ضمن منظومة ترانسفورمكس
              </p>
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
                طوّر مشروعك مع ترانسفورمكس
              </h2>
              <p className={v2.lead}>
                سواء كنت تطور منتجًا رقميًا جديدًا، أو توسع قدرات أنظمتك الحالية، أو تبحث عن
                شريك هندسي لتنفيذ مشروعاتك، توفر ترانسفورمكس الخبرات التقنية ونماذج التعاون
                المناسبة لأعمالك.
              </p>
            </Reveal>
            <Reveal className={v2.closingForm} delay={120}>
              <ServiceRequestForm id="software-form" title="بيانات الطلب" form="software" path="technology" />
            </Reveal>
          </div>
        </V2Section>

        <V2Section labelledBy="software-faq-heading">
          <V2Intro id="software-faq-heading" title="الأسئلة الشائعة" />
          <FaqAccordion items={QUESTIONS} />
        </V2Section>
      </main>
      <Footer />
    </>
  );
}
