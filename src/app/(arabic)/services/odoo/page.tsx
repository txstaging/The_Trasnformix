import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { SectorButton } from "@/components/sections/sectors/SectorButton";
import { ServiceAction } from "@/components/services/ServiceAction";
import { ServiceRequestForm } from "@/components/services/ServiceRequestForm";
import { Reveal } from "@/components/ui/Reveal";
import flow from "@/components/ui/SectionFlow.module.css";
import { FaqAccordion } from "./FaqAccordion";
import { StepsAccordion } from "@/components/impact/StepsAccordion";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "خدمات Odoo المتخصصة | Transformix",
  description:
    "حلول أودو تتوافق مع طريقة عمل مؤسستك: تنفيذ وتخصيص وتكامل وتحديث ودعم، مع حلول قطاعية للسياحة والمقاولات والوساطة.",
};

const IMAGES = "/images/services/odoo";

/* Figma 5308:1585 — the five services as full-width cards. */
const SERVICES = [
  {
    image: `${IMAGES}/service-1-v3.png`,
    title: "تنفيذ أنظمة ERP وإدارة علاقات العملاء",
    text: "نربط المالية والمشتريات والمخزون والمبيعات وعلاقات العملاء بإجراءات مؤسستك. نحدّد التطبيقات والصلاحيات والبيانات والتدريب وفق نطاق المشروع، لتصبح الأنظمة جزءًا من العمل اليومي.",
  },
  {
    image: `${IMAGES}/service-2-v3.png`,
    title: "تطوير وتخصيص أودو",
    text: "نطوّر الوحدات والوظائف ومسارات الاعتماد والتقارير والواجهات والصلاحيات، بما يتناسب مع احتياجات العمل ونطاق التطوير المتفق عليه.",
  },
  {
    image: `${IMAGES}/service-3-v3.png`,
    title: "تكامل الأنظمة والأتمتة الذكية",
    text: "نربط أودو بمتاجر التجارة الإلكترونية ومنصات الحجوزات والتطبيقات والخدمات الخارجية، ونوظّف الأتمتة والذكاء الاصطناعي عندما يقدّمان قيمة تشغيلية فعلية.",
  },
  {
    image: `${IMAGES}/service-4-v3.png`,
    title: "تحديث الأنظمة وترحيلها",
    text: "نراجع الإصدار الحالي والتخصيصات والبيانات والتكاملات، ونضع خطة للتحديث والاختبار والترحيل تراعي استمرارية العمل والتوافق التقني.",
  },
  {
    image: `${IMAGES}/service-5-v3.png`,
    title: "الدعم والتطوير المستمر",
    text: "دعم وصيانة وتحديثات وتطوير للتقارير والتكاملات وفق احتياجات المؤسسة. ويمكن توسيع التعاون إلى تشغيل عمليات الأعمال من خلال Transformix GBS.",
  },
];

/* Figma 5308:1641 — the industry foundations. */
const INDUSTRIES = [
  {
    image: `${IMAGES}/industry-1-v3.png`,
    title: "أودو للسياحة",
    text: "أساس متكامل لإدارة الأنشطة والأعمال السياحية، قابل للتهيئة وفق الخدمات والإجراءات والعلاقات التجارية والتكاملات الخاصة بمؤسستك.",
  },
  {
    image: `${IMAGES}/industry-2-v3.png`,
    title: "أودو للمقاولات",
    text: "نظام مؤسسي مع تطويرات متخصصة في المقاولات؛ تُهيّأ الوظائف والإجراءات والتقارير والتكاملات بما يتوافق مع المشروعات وطبيعة الشركة.",
  },
  {
    image: `${IMAGES}/industry-3-v3.png`,
    title: "أودو لشركات الوساطة",
    text: "إدارة العلاقات والمعاملات وإجراءات الوساطة وربطها بالتطبيقات المؤسسية، مع تطويرات تتوافق مع طبيعة نشاط الشركة.",
  },
];

/* Figma 5287:24424 — the two editions, right to left. */
const EDITIONS = [
  {
    name: "Odoo Community",
    title: "نسخة مفتوحة المصدر",
    text: "تنفيذ الوحدات والتكاملات اللازمة ضمن إمكانات النسخة، مع التهيئة والتطوير وفق الوظائف التي تحتاجها أعمالك.",
  },
  {
    name: "Odoo Enterprise",
    title: "نسخة مرخّصة وفق احتياجات المؤسسة",
    text: "الاستفادة من التطبيقات المتاحة ضمن التراخيص، مع خدمات التنفيذ والتطوير والتكامل والترحيل والتدريب والدعم وفق المشروع.",
  },
];

/* 01 sits at the right, each step with its own photo (Figma 5308:2473). */
const STEPS = [
  { title: "تحليل الأعمال", text: "فهم الإجراءات والبيانات والاحتياجات.", image: `${IMAGES}/step-1.jpg` },
  { title: "تصميم الحل", text: "تحديد التطبيقات والتكاملات وخطة التنفيذ.", image: `${IMAGES}/step-2.jpg` },
  { title: "التهيئة والتطوير", text: "تهيئة النظام وتطوير الوظائف المطلوبة.", image: `${IMAGES}/step-3.jpg` },
  { title: "الاختبار والإطلاق", text: "التحقق والتدريب وبدء التشغيل.", image: `${IMAGES}/step-4.jpg` },
  { title: "الدعم والتحسين", text: "المتابعة والتحديث والتوسع.", image: `${IMAGES}/step-5.jpg` },
];

/* Figma 5287:24453 — right to left. */
const TOPICS = ["تحسين إجراءات العمل", "الأتمتة وتكامل البيانات", "تحديثات أودو وتوافق الأنظمة"];

/* Figma 5306:1808 */
const QUESTIONS = [
  {
    question: "هل يمكن تنفيذ Odoo وفق طبيعة أعمال مؤسستنا؟",
    answer: "نعم. نهيّئ التطبيقات ونطوّر الوظائف والتكاملات وفق احتياجات مؤسستك، مع توضيح ما يمكن تنفيذه بالإمكانات القياسية وما يتطلب تطويرًا مخصصًا.",
  },
  {
    question: "هل تعمل ترانسفورمكس على Odoo Community وEnterprise؟",
    answer: "نعم. نقدم التنفيذ والتخصيص والتكامل والدعم للنسختين، وفق نطاق المشروع وإمكانات النسخة والتراخيص المطلوبة.",
  },
  {
    question: "هل لديكم حلول قطاعية جاهزة؟",
    answer: "لدينا أسس حلول متخصصة للسياحة والمقاولات وشركات الوساطة، قابلة للتهيئة والتوسع وفق الإجراءات والمتطلبات الخاصة بكل مؤسسة.",
  },
  {
    question: "هل يمكن تحديث نظام Odoo الحالي؟",
    answer: "نراجع الإصدار والتخصيصات والبيانات والتكاملات أولًا، ثم نحدّد متطلبات التحديث والتوافق والترحيل وخطة الاختبار المناسبة.",
  },
  {
    question: "هل يمكن ربط Odoo بمنصات أخرى؟",
    answer: "نعم، وفق واجهات الربط المتاحة ومتطلبات الأمان والتشغيل؛ بما يشمل منصات التجارة والحجوزات والتطبيقات والخدمات الخارجية.",
  },
  {
    question: "هل تقدمون الدعم بعد الإطلاق؟",
    answer: "يمكن الاتفاق على الصيانة والدعم والتطوير المستمر، أو توسيع النطاق إلى تشغيل مُدار أشمل وفق احتياجات المؤسسة.",
  },
];

/** The artboard's arrow-forward icon: dark on the white button, white on blue. */
function ArrowIcon({ dark = false }: { dark?: boolean }) {
  return (
    <Image
      className={styles.buttonIcon}
      src={dark ? "/images/ecommerce/icon-arrow-dark.svg" : "/images/ecommerce/icon-arrow-light.svg"}
      alt=""
      width={20}
      height={20}
    />
  );
}

/** A section's centred heading with the lead the artboard sets under it. */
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

/** /services/odoo (Figma 5287:24336) — Odoo services. The page's own navbar
    and footer are the site's. */
export default function OdooPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${styles.main}`}>
        <section className={styles.hero} aria-labelledby="odoo-heading">
          <div className={styles.heroMedia} aria-hidden="true">
            <Image className={styles.heroImage} src={`${IMAGES}/banner-v3.png`} alt="" fill preload sizes="100vw" />
          </div>
          <div className={styles.heroCopy}>
            <Reveal as="h1" id="odoo-heading" className={styles.heroTitle}>
              حلول أودو تتوافق مع طريقة عمل مؤسستك
            </Reveal>
            <Reveal as="p" className={styles.heroText} delay={60}>
              اربط إدارة الموارد والعمليات وعلاقات العملاء ضمن بيئة مؤسسية تتطور مع أعمالك. سواء بدأت التنفيذ لأول مرة، أو حدّثت نظامًا قائمًا، أو احتجت حلًا قطاعيًا؛ نُنفّذ ونُخصّص ونربط أودو وفق عملياتك وخطط نموك.
            </Reveal>
            <Reveal className={styles.heroActions} delay={120}>
              <SectorButton tone="light" className={styles.heroButton}>
                ناقش مشروعك
                <ArrowIcon dark />
              </SectorButton>
            </Reveal>
          </div>
        </section>

        <section id="services" className={styles.section} aria-labelledby="odoo-services-heading">
          <div className={`${styles.inner} ${styles.innerWide}`}>
            <Intro
              id="odoo-services-heading"
              title="حلول أودو وفق احتياجات أعمالك"
              text="نتعامل مع التطبيقات والبيانات والإجراءات باعتبارها جزءًا من التشغيل اليومي، لا برمجيات منفصلة عن طريقة عمل المؤسسة."
            />
            <ul className={styles.serviceList}>
              {SERVICES.map((service) => (
                <Reveal as="li" key={service.title} className={styles.service}>
                  <div className={styles.serviceBody}>
                    <h3 className={styles.serviceTitle}>{service.title}</h3>
                    <p className={styles.serviceText}>{service.text}</p>
                    <ServiceAction className={styles.serviceButton}>
                      تعرّف على الخدمة
                      <ArrowIcon />
                    </ServiceAction>
                  </div>
                  <div className={styles.serviceMedia}>
                    <Image
                      className={styles.cover}
                      src={service.image}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 90vw, 600px"
                    />
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="industries" className={styles.section} aria-labelledby="odoo-industries-heading">
          <div className={styles.inner}>
            <Intro
              id="odoo-industries-heading"
              title="حلول متخصصة لقطاعات الأعمال"
              text="أسس حلول مطوّرة تجمع أودو والوظائف القطاعية. نبدأ من قاعدة جاهزة للتهيئة والتوسع بدلًا من إعادة بناء كل شيء من البداية."
            />
            <ul className={styles.serviceList}>
              {INDUSTRIES.map((industry) => (
                <Reveal as="li" key={industry.title} className={styles.service}>
                  <div className={styles.serviceBody}>
                    <h3 className={styles.serviceTitle}>{industry.title}</h3>
                    <p className={styles.serviceText}>{industry.text}</p>
                    <ServiceAction className={styles.serviceButton}>
                      استكشف الحل
                      <ArrowIcon />
                    </ServiceAction>
                  </div>
                  <div className={styles.serviceMedia}>
                    <Image
                      className={styles.cover}
                      src={industry.image}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 90vw, 600px"
                    />
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="odoo-editions-heading">
          <div className={styles.inner}>
            <Intro
              id="odoo-editions-heading"
              title="النسخة المناسبة تبدأ من متطلبات مؤسستك"
              text="نقيّم الوظائف والتخصيصات والتكاملات والتكلفة الإجمالية قبل اختيار النسخة أو الترقية، بدلًا من البدء بافتراض واحد لجميع المؤسسات."
            />
            <Reveal className={styles.centered}>
              <ServiceAction className={styles.pill}>ناقش اختيار النسخة المناسبة</ServiceAction>
            </Reveal>
            <ul className={styles.editions}>
              {EDITIONS.map((edition, index) => (
                <Reveal as="li" key={edition.name} className={styles.edition} delay={index * 80}>
                  <p className={styles.editionName} lang="en" dir="ltr">
                    {edition.name}
                  </p>
                  <h3 className={styles.editionTitle}>{edition.title}</h3>
                  <p className={styles.editionText}>{edition.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="odoo-process-heading">
          <div className={styles.inner}>
            <Intro
              id="odoo-process-heading"
              title="من فهم الأعمال إلى التشغيل والتحسين"
              text="تحليل وتطوير واختبار ودعم بمخرجات واضحة ومسؤوليات محددة في كل مرحلة."
            />
            <StepsAccordion steps={STEPS} collapsed={150} />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="odoo-insights-heading">
          <div className={styles.inner}>
            <Intro
              id="odoo-insights-heading"
              title="خبرات تطبيقية ورؤى متخصصة"
              text="تنعكس خبرتنا في المشروعات والتطبيقات القطاعية والمحتوى المتخصص في تحديثات أودو والأتمتة وتحسين الإجراءات. نبدأ النقاش بما يلائم مؤسستك، ونحدّد معك ما يحتاج إلى تنفيذ أو تطوير أو تكامل."
            />
            <ul className={styles.topics}>
              {TOPICS.map((topic, index) => (
                <Reveal as="li" key={topic} className={styles.topic} delay={index * 60}>
                  <h3 className={styles.topicTitle}>{topic}</h3>
                  <p className={styles.topicText}>محاور للنقاش حول تطبيق أودو وتطويره في سياق أعمالك.</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="odoo-faq-heading">
          <div className={styles.inner}>
            <Reveal as="h2" id="odoo-faq-heading" className={styles.title}>
              الأسئلة الشائعة
            </Reveal>
            <FaqAccordion items={QUESTIONS} />
          </div>
        </section>

        <section className={styles.cta} aria-labelledby="odoo-closing-heading">
          <div className={styles.ctaCard}>
            <Reveal className={styles.ctaCopy}>
              <h2 id="odoo-closing-heading" className={styles.ctaTitle}>
                طوّر نظام أعمالك مع ترانسفورمكس
              </h2>
              <p className={styles.ctaText}>
                سواء كنت تبدأ مع أودو، أو تطوّر نظامًا قائمًا، أو تبحث عن حل قطاعي؛ نساعدك على تحديد نطاق التنفيذ والتخصيص والدعم الذي يناسب مؤسستك.
              </p>
            </Reveal>
            <Reveal className={styles.ctaForm} delay={80}>
              <ServiceRequestForm id="odoo-request" title="بيانات الطلب" form="odoo" path="business" />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
