import type { Metadata } from "next";
import Image from "next/image";
import { Fragment } from "react";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { SectorButton } from "@/components/sections/sectors/SectorButton";
import { ServiceAction } from "@/components/services/ServiceAction";
import { ServiceRequestForm } from "@/components/services/ServiceRequestForm";
import { Reveal } from "@/components/ui/Reveal";
import flow from "@/components/ui/SectionFlow.module.css";
import { StepsAccordion } from "@/components/impact/StepsAccordion";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "علوم البيانات والذكاء الرقمي | Transformix",
  description:
    "نساعد المؤسسات على الاستفادة من بياناتها بحلول قابلة للتشغيل ترتبط بمؤشرات أداء محددة: الأتمتة والذكاء الاصطناعي، والتنبؤ وذكاء الأعمال، وذكاء العملاء، وبنية البيانات وحوكمتها.",
};

const IMAGES = "/images/services/data";

/* Figma 5287:23605 — the four services as full-width cards. */
const SERVICES = [
  {
    image: `${IMAGES}/service-1-v3.png`,
    title: "الأتمتة والكفاءة المدعومتان بالذكاء الاصطناعي",
    text: "نطوّر مسارات أتمتة ووكلاء ذكاء اصطناعي لتنفيذ مهام مترابطة بين الأنظمة، مع ضوابط للصلاحيات والمتابعة؛ من معالجة المستندات وتبادل البيانات إلى الاستجابة للطلبات المتكررة.",
  },
  {
    image: `${IMAGES}/service-2-v3.jpg`,
    title: "الذكاء التنبؤي وذكاء الأعمال",
    text: "نطوّر نماذج للتنبؤ بالطلب والمبيعات والمخاطر وسلوك العملاء، ونربط نتائجها بلوحات ذكاء أعمال تعرض المؤشرات وتفسر التغيرات وتدعم القرارات اليومية والتخطيطية.",
  },
  {
    image: `${IMAGES}/service-3-v3.png`,
    title: "التخصيص وذكاء العملاء",
    text: "نحلّل بيانات العملاء وتفاعلاتهم لتطوير شرائح أكثر دقة، وتوصيات ملائمة، وعروض تستند إلى أنماط الاستخدام والشراء. ونستخدم تحليل الآراء والمشاعر لفهم تجربة العميل وتحسين التواصل معه.",
  },
  {
    image: `${IMAGES}/service-4-v3.png`,
    title: "البنية الأساسية للبيانات وحوكمتها",
    text: "نصمم بنية بيانات تجمع المعلومات من مصادر المؤسسة وتنظمها بصورة قابلة للاستخدام، بما يشمل التكامل بين الأنظمة، ومستودعات البيانات، وضوابط الجودة والصلاحيات والحوكمة.",
  },
];

/* Figma 5287:23518 — in reading order, from the right. */
const PRINCIPLES = [
  {
    icon: `${IMAGES}/icon-chart.svg`,
    title: "نقيّم النجاح بفائدته للأعمال",
    text: "لا بمستوى الدقة التقنية وحده. نراعي قابلية التنفيذ والتشغيل، ووضوح النتائج للمستخدمين، واحتياجات التطوير المستقبلية.",
  },
  {
    icon: `${IMAGES}/icon-users.svg`,
    title: "خبرات متكاملة تعمل مع فريقك",
    text: "يضم فريق العمل خبرات في تحليل البيانات وتطوير النماذج وهندسة الحلول، بالتعاون مع المختصين بالعمليات داخل المؤسسة. نجمع فهم الأعمال والتنفيذ التقني لتحويل البيانات إلى حلول يمكن استخدامها يوميًا.",
  },
];

/* Figma 5287:23531, in reading order. */
const VALUE_FLOW = ["قرارات ومؤشرات قابلة للقياس", "حلول ونماذج قابلة للتشغيل", "مصادر وبيانات غير مستثمرة"];

/* Figma 5287:23574 — the five RADAR nodes around the centre. */
const RADAR_STEPS = ["التطبيق", "المنهج", "النتائج", "التحسين", "التقييم واستخلاص الدروس"];

/* 01 sits at the right, each step with its own photo (Figma 5311:6322). */
const STEPS = [
  {
    title: "المواءمة الاستراتيجية وتحديد النطاق",
    text: "نحدد القرار ومؤشرات الأداء والمسؤول عن اعتماد النتائج. نراجع جودة البيانات والميزانية والقيود التقنية ومتطلبات الاستخدام المسؤول قبل التطوير.",
    image: `${IMAGES}/step-1.jpg`,
    /* The frame's variants run 545, 560 and 545 tall, the picture at 254. */
    height: 545,
    imageTop: 254,
  },
  {
    title: "البناء والنشر بجودة تشغيلية",
    text: "مراحل تطوير قصيرة ومراجعة مستمرة. قد نستخدم لوحة مبكرة بأداة Streamlit لاختبار البيانات والمنطق التحليلي وتجربة الاستخدام مع الفريق المستفيد قبل التشغيل النهائي.",
    image: `${IMAGES}/step-2.jpg`,
    height: 560,
    imageTop: 254,
  },
  {
    title: "القياس والتحسين",
    text: "نتابع أداء الحل ومدى استخدامه ونتائجه الفعلية بعد الإطلاق. نستفيد من دورة RADAR لتقييم ما تحقق ومراجعة طريقة العمل وتحديد التحسينات.",
    image: `${IMAGES}/step-3.png`,
    focus: "top",
    height: 545,
    imageTop: 254,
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

/** /services/data-science (Figma 5287:23510) — data science and digital
    intelligence. The page's own navbar and footer are the site's. */
export default function DataSciencePage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${styles.main}`}>
        <section className={styles.hero} aria-labelledby="data-heading">
          <div className={styles.heroMedia} aria-hidden="true">
            <Image className={styles.heroImage} src={`${IMAGES}/banner-v3.jpg`} alt="" fill preload sizes="100vw" />
          </div>
          <div className={styles.heroCopy}>
            <Reveal as="h1" id="data-heading" className={styles.heroTitle}>
              ما وراء النماذج: قيمة تجارية قابلة للقياس من بياناتك
            </Reveal>
            <Reveal as="p" className={styles.heroText} delay={60}>
              نساعد المؤسسات على الاستفادة من البيانات الموجودة في أنظمتها، حتى عندما تكون موزعة بين الإدارات أو يصعب جمعها وتحليلها. نطوّر حلولًا قابلة للتشغيل، ترتبط بمؤشرات أداء محددة وتدعم قرارات تستند إلى معلومات موثوقة.
            </Reveal>
            <Reveal className={styles.heroActions} delay={120}>
              <SectorButton tone="light" className={styles.heroButton}>
                ناقش مشروعك معنا
                <ArrowIcon dark />
              </SectorButton>
            </Reveal>
          </div>
        </section>

        <section id="capabilities" className={styles.services} aria-labelledby="data-services-heading">
          <div className={styles.inner}>
            <Reveal as="h2" id="data-services-heading" className={styles.servicesTitle}>
              خدماتنا في علوم البيانات
            </Reveal>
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

        <section className={styles.section} aria-labelledby="data-approach-heading">
          <div className={styles.inner}>
            <div className={styles.intro}>
              <Reveal as="h2" id="data-approach-heading" className={styles.title}>
                نبدأ بالقرار، لا بالتقنية
              </Reveal>
              <Reveal as="p" className={`${styles.lead} ${styles.leadNarrow}`} delay={60}>
                نبدأ بتحديد القرار الذي تحتاج المؤسسة إلى دعمه، ثم نختار الحل التقني المناسب ونقيس نتائجه بعد التشغيل. وبذلك تصبح البيانات أصلًا يمكن الاعتماد عليه في أعمال المؤسسة وتطويرها.
              </Reveal>
            </div>
            <ul className={styles.principles}>
              {PRINCIPLES.map((principle, index) => (
                <Reveal as="li" key={principle.title} className={styles.principle} delay={index * 80}>
                  <span className={styles.principleIcon} aria-hidden="true">
                    <Image src={principle.icon} alt="" width={26} height={26} />
                  </span>
                  <div className={styles.principleBody}>
                    <h3 className={styles.principleTitle}>{principle.title}</h3>
                    <p className={styles.principleText}>{principle.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
            <Reveal className={styles.valueFlow}>
              <ol className={styles.valueFlowRow}>
                {VALUE_FLOW.map((label, index) => (
                  <Fragment key={label}>
                    <li className={styles.valueStep}>
                      <span className={styles.valueNumber} dir="ltr">{index + 1}</span>
                      {label}
                    </li>
                    {index < VALUE_FLOW.length - 1 && (
                      <li className={styles.valueArrow} role="presentation" aria-hidden="true">
                        <Image src={`${IMAGES}/flow-arrow.svg`} alt="" width={20} height={20} />
                      </li>
                    )}
                  </Fragment>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        <section className={styles.stages} aria-labelledby="data-stages-heading">
          <div className={styles.stagesInner}>
            <Reveal className={styles.radar}>
              <div className={styles.radarCopy}>
                <h3 className={styles.radarTitle}>حلقة مستمرة للتقييم والتحسين</h3>
                <p className={styles.radarText}>
                  يعاد التقييم بعد التحسين لبدء حلقة جديدة؛ نراجع النتائج والمنهج والتطبيق بصورة مستمرة.
                </p>
              </div>
              <div
                className={styles.radarDiagram}
                role="img"
                aria-label="مراحل RADAR: التطبيق، المنهج، النتائج، التحسين، التقييم واستخلاص الدروس"
              >
                <Image className={styles.radarRing} src={`${IMAGES}/radar-ring.png`} alt="" width={320} height={320} aria-hidden="true" />
                <span className={styles.radarCenter} aria-hidden="true">
                  <Image src={`${IMAGES}/radar-logo.svg`} alt="" width={85} height={72} />
                </span>
                {RADAR_STEPS.map((step, index) => (
                  <span className={`${styles.radarNode} ${styles[`radarNode${index + 1}`]}`} key={step} aria-hidden="true">
                    <b dir="ltr">{index + 1}</b>
                    {step}
                  </span>
                ))}
              </div>
            </Reveal>

            <div className={styles.stagesSteps}>
              <div className={styles.intro}>
                <Reveal as="h2" id="data-stages-heading" className={styles.title}>
                  من هدف واضح إلى حل يعمل ويتحسّن
                </Reveal>
                <Reveal as="p" className={styles.lead} delay={60}>
                  ثلاث مراحل مترابطة: الاتفاق على هدف ومؤشرات لقياسه، ثم تطوير الحل وتشغيله، وأخيرًا متابعة الأداء وتحسينه.
                </Reveal>
              </div>
              <StepsAccordion steps={STEPS} collapsed={220} />
            </div>
          </div>
        </section>

        <section className={styles.cta} aria-labelledby="data-closing-heading">
          <div className={styles.ctaCard}>
            <Reveal className={styles.ctaCopy}>
              <h2 id="data-closing-heading" className={styles.ctaTitle}>
                بيانات موثوقة، وتحليل قابل للاستخدام
              </h2>
              <p className={styles.ctaText}>
                نراجع مع مؤسستك مصادر البيانات واحتياجات فرق العمل، ونحدد الأولويات التي يمكن تحويلها إلى مشروع قابل للتنفيذ والقياس؛ من تأسيس البيانات وتطوير التحليلات إلى تشغيل النماذج والتكامل مع أنظمتك القائمة.
              </p>
            </Reveal>
            <Reveal className={styles.ctaForm} delay={80}>
              <ServiceRequestForm id="data-request" title="بيانات الطلب" form="dataScience" path="business" />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
