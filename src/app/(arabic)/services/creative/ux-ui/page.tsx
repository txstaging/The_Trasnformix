import type { Metadata } from "next";
import Image from "next/image";
import { academies, SectionIntro, Split } from "@/components/academies/AcademiesKit";
import { CreativeIntro, CreativeNav, creativePage, SectorBanner } from "@/components/creative/CreativeKit";
import { RequestClosing } from "@/components/creative/redesign/RequestClosing";
import { ServiceCards } from "@/components/creative/redesign/ServiceCards";
import { StepsAccordion } from "@/components/impact/StepsAccordion";
import { CapabilityCards, EngagementCards, ExperienceGrid } from "@/components/creative/ux-ui/UxUiParts";
import styles from "@/components/creative/ux-ui/UxUi.module.css";
import { FaqAccordion } from "@/components/impact/FaqAccordion";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { Reveal } from "@/components/ui/Reveal";
import flow from "@/components/ui/SectionFlow.module.css";
import { tajawal } from "@/lib/fonts";

const IMAGES = "/images/creative/redesign";

export const metadata: Metadata = {
  title: "تصميم تجربة المستخدم والواجهات الرقمية | Transformix",
  description:
    "تصميم التجربة الرقمية قرار يؤثر في سهولة استخدام المنتج، وكفاءة إجراءاته، وقدرته على خدمة العملاء والموظفين. تقدم ترانسفورمكس تصميمًا يجمع الفهم الدقيق للأعمال مع خبرة تجربة المستخدم وجمال الواجهات، لتصبح المعلومات والخدمات والوظائف أكثر وضوحًا واستجابة لاحتياجات مستخدميها.",
};

/* Figma 4845:7043, in reading order (01 on the start edge). */
const PILLARS = [
  { icon: "/icons/creative/pillar-briefcase.svg", title: "أهداف المؤسسة", chips: ["المنتج", "العمليات", "الأولويات"] },
  { icon: "/icons/creative/pillar-users.svg", title: "احتياجات المستخدم", chips: ["الأبحاث", "الرحلات", "سهولة الاستخدام"] },
  { icon: "/icons/creative/pillar-layers.svg", title: "تصميم قابل للتنفيذ", chips: ["الواجهات", "النماذج", "المكونات"] },
] as const;

/* Figma 5307:44358: eight service cards, each with its own photo. The artboard
   gives the copy alone, so the "possible outputs" lines of the earlier frame
   are gone. */
const SERVICE_IMAGES = ["1a11b.jpg", "a87a5.jpg", "7342d.jpg", "c57cb.jpg", "84bd3.jpg", "1f90e.jpg", "f248e.jpg", "3f798.jpg"];

const SERVICES = [
  {
    title: "استراتيجية تجربة المستخدم",
    text: "تحدد استراتيجية تجربة المستخدم الدور الذي يؤديه المنتج في أعمال المؤسسة، وما يحتاج إليه كل مستخدم لإنجاز مهامه بوضوح. نراجع أهداف المنتج وأدوار المستخدمين والعمليات الأساسية، ونضع مبادئ التصميم وأولويات التطوير التي تستند إليها القرارات اللاحقة.",
  },
  {
    title: "تصميم الواجهات الرقمية",
    text: "تصميم واجهات احترافية للمواقع والتطبيقات ولوحات التحكم والمنصات المؤسسية، مع تنظيم العناصر والمعلومات والحالات التفاعلية بما ينسجم مع هوية المنتج ووظائفه. تراعي التصميمات الأجهزة المختلفة وطبيعة الاستخدام والصلاحيات، وتوفر تفاصيل كافية للانتقال إلى التنفيذ التقني.",
  },
  {
    title: "رحلات المستخدم وهندسة المعلومات",
    text: "تنظيم الخدمات والمحتوى والوظائف في مسارات يسهل فهمها واستخدامها، بما يشمل التسجيل والشراء والحجز والموافقات وإدارة الطلبات. ونعالج تجارب المنتجات متعددة الأدوار، حيث تختلف احتياجات العميل والموظف والمشرف والإدارة.",
  },
  {
    title: "النماذج الأولية والتصميم التفاعلي",
    text: "نماذج قابلة للتجربة تكشف مبكرًا شكل التفاعل ومسارات الاستخدام قبل تخصيص موارد التطوير. تتيح هذه النماذج لأصحاب القرار والفرق التقنية مناقشة الخيارات والتأكد من وضوح المتطلبات واستيعاب الملاحظات.",
  },
  {
    title: "تقييم تجربة المستخدم واختبار سهولة الاستخدام",
    text: "تقييم تجربة المواقع والتطبيقات القائمة للكشف عن العقبات في التنقل والبحث وإتمام الإجراءات، مع مراجعة الملاحظات والبيانات المتاحة وتنفيذ اختبارات استخدام عند الاتفاق عليها. تُرتّب فرص التطوير بحسب أهمية المهمة وتأثيرها في التجربة.",
  },
  {
    title: "أبحاث المستخدمين واكتشاف المتطلبات",
    text: "دراسة الجمهور وسياقات الاستخدام والاحتياجات الفعلية عبر مقابلات واستبيانات وملاحظة الاستخدام وتحليل المنتجات المشابهة بحسب نطاق المشروع. تتحول نتائج الأبحاث إلى قرارات تصميم محددة، بدل الاعتماد على الانطباعات والتفضيلات الشخصية وحدها.",
  },
  {
    title: "أنظمة التصميم والمكونات الرقمية",
    text: "إنشاء مكتبات مكونات وقواعد تصميم تسهّل تطوير المنتجات الرقمية والمحافظة على وضوح الواجهات عبر الشاشات والفرق. تشمل المكونات والألوان والخطوط والحالات التفاعلية وإرشادات استخدامها، مع مراعاة متطلبات التسليم لفرق التطوير.",
  },
  {
    title: "التصميم متعدد اللغات وإمكانية الوصول",
    text: "تصميم واجهات تراعي اتجاه العربية وخصوصية التجربة متعددة اللغات، مع الاهتمام بوضوح النصوص والتباين والتنقل واستخدام النماذج. ويُحدد مستوى متطلبات إمكانية الوصول واختباراتها وفق طبيعة المنتج ونطاق التعاقد.",
  },
].map((item, index) => ({
  title: item.title,
  text: item.text,
  image: `${IMAGES}/${SERVICE_IMAGES[index]}`,
  /* The fifth card hugs its copy on the artboard (375px); the rest are 505. */
  height: index === 4 ? 375 : undefined,
}));

/* Figma 4846:7040, in reading order (row by row from the start edge). */
const EXPERIENCES = [
  { icon: { src: "/icons/creative/ux-apps.svg", size: 26 }, title: "التطبيقات الرقمية", text: "تجارب مناسبة للهواتف والأجهزة اللوحية ومتطلبات التفاعل اليومية." },
  { icon: { src: "/icons/creative/ux-website.svg", size: 26 }, title: "المواقع المؤسسية والتجارية", text: "صفحات واضحة تعرض الخدمات وتيسر البحث عن المعلومات والتواصل." },
  { icon: { src: "/icons/creative/ux-dashboard.svg", size: 26 }, title: "أنظمة المؤسسات ولوحات التحكم", text: "واجهات العمليات والموافقات والبيانات والأدوار والصلاحيات." },
  { icon: { src: "/icons/creative/ux-cart.svg", size: 26 }, title: "التجارة الإلكترونية والأسواق الرقمية", text: "رحلات البحث والمقارنة والشراء وإدارة الطلبات للمستخدمين والبائعين." },
  { icon: { src: "/icons/creative/ux-booking.svg", size: 26 }, title: "منصات الحجز والخدمات", text: "تجارب الاستكشاف والحجز والدفع والخدمات الذاتية." },
  { icon: { src: "/icons/academies/graduation.svg", size: 26 }, title: "التعليم والتدريب", text: "تجارب المتعلمين والمدربين والإداريين والمحتوى والتقييمات." },
] as const;

/* Figma 5311:4608 (V2/Steps Accordion — UI/UX): 01 sits at the start edge,
   each step with its own photo. */
const STEPS = [
  { title: "فهم متطلبات المشروع", text: "مراجعة أهداف الأعمال وأدوار المستخدمين والعمليات والقيود التقنية.", image: `${IMAGES}/4a6bf.jpg` },
  { title: "بناء تجربة الاستخدام", text: "تنظيم المعلومات والمسارات والمخططات والنماذج الأولية.", image: `${IMAGES}/529f1.jpg` },
  { title: "تصميم الواجهات والتفاعلات", text: "تطوير الشاشات والمكونات والحالات المختلفة وربطها بهوية المنتج.", image: `${IMAGES}/7f021.jpg` },
  { title: "المراجعة والاختبار والتسليم", text: "التحقق من الاستخدام وفق النطاق، واعتماد ملفات ومواصفات تسليم فرق التطوير.", image: `${IMAGES}/fe0b6.jpg` },
] as const;

/* Figma 4846:7237, in reading order. */
const ENGAGEMENTS = [
  {
    icon: "/icons/creative/repeat.svg",
    title: "إعادة تصميم منتج قائم",
    text: "مراجعة التجربة وتطوير المسارات والواجهات وفق أولويات متفق عليها.",
    image: `${IMAGES}/51508.jpg`,
    alt: "يد على لوحة مفاتيح أمام شاشات تعرض لوحات بيانات",
  },
  {
    icon: "/icons/creative/sparkles.svg",
    title: "تصميم منتج جديد",
    text: "تحديد تجربة المنتج، والواجهات، والنماذج التفاعلية، والملفات المعتمدة.",
    image: `${IMAGES}/462ed.jpg`,
    alt: "جهاز لوحي يعرض واجهة منتج رقمي بجوار مجسم مضيء",
  },
  {
    icon: "/icons/academies/users.svg",
    title: "دعم فرق المنتجات",
    text: "تنفيذ مهام تصميم متخصصة بالتعاون مع فرق المؤسسة أو مطوريها.",
    image: `${IMAGES}/df08e.jpg`,
    alt: "مصمم ومطور يراجعان شاشة برمجية معًا",
  },
  {
    icon: "/icons/creative/shield-check-24.svg",
    title: "تقييم تجربة المستخدم",
    text: "تقرير متخصص يوضح فرص التحسين وأهميتها والتوصيات المناسبة.",
    image: `${IMAGES}/d91c6.jpg`,
    alt: "متخصص يشير إلى بيانات على شاشة حاسوب",
  },
] as const;

/* Questions 2 to 5 are drawn collapsed, so their answers are not in the artboard. */
const QUESTIONS = [
  {
    question: "ما الفرق بين تجربة المستخدم وتصميم الواجهات؟",
    answer:
      "تصميم تجربة المستخدم يحدد منطق المنتج وطريقة استخدامه وتنظيم مهامه ومعلوماته، بينما يهتم تصميم الواجهات بالعناصر المرئية والتفاعلية التي يتعامل معها المستخدم.",
  },
  {
    question: "هل يمكن التعاقد على التصميم دون تطوير برمجي؟",
    answer:
      "نعم، يمكن التعاقد على التصميم كخدمة مستقلة، وتسليم ملفاته ومواصفاته إلى فريقك أو إلى مطورين آخرين، أو إضافة التطوير البرمجي ضمن مشروع آخر محدد النطاق.",
  },
  {
    question: "هل يمكن تحسين منتج قائم بدل إعادة تصميمه بالكامل؟",
    answer:
      "نعم، يبدأ العمل عادة بتقييم التجربة القائمة وتحديد العقبات الأهم، ثم تطوير المسارات والواجهات التي تستحق التحسين وفق أولويات متفق عليها، دون الحاجة إلى إعادة التصميم كاملًا.",
  },
  {
    question: "هل تدعمون العربية والتصميم متعدد اللغات؟",
    answer:
      "نعم، نصمم واجهات تراعي اتجاه العربية وخصوصية التجربة متعددة اللغات، مع الاهتمام بوضوح النصوص والتباين والتنقل واستخدام النماذج.",
  },
  {
    question: "ما مخرجات مشروع التصميم؟",
    answer:
      "تختلف المخرجات بحسب النطاق، وقد تشمل رحلات المستخدم وهيكل المحتوى، ومخططات ونماذج تفاعلية، وتصميمات واجهات متجاوبة، ومكتبة مكونات، وتقرير تقييم، ومواصفات تسليم لفرق التطوير.",
  },
];

/** Figma 4843:6923 — تصميم تجربة المستخدم والواجهات الرقمية (desktop 1440). */
export default function UxUiPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${creativePage} ${tajawal.variable}`}>
        <CreativeNav current="uiux" />

        <SectorBanner
          id="uiux-banner-heading"
          image={`${IMAGES}/19989.jpg`}
          focus="50% 28%"
          className={styles.banner}
          title="تصميم تجربة المستخدم والواجهات الرقمية"
          text="تصميم التجربة الرقمية قرار يؤثر في سهولة استخدام المنتج، وكفاءة إجراءاته، وقدرته على خدمة العملاء والموظفين. تقدم ترانسفورمكس تصميمًا يجمع الفهم الدقيق للأعمال مع خبرة تجربة المستخدم وجمال الواجهات، لتصبح المعلومات والخدمات والوظائف أكثر وضوحًا واستجابة لاحتياجات مستخدميها."
          actions={[{ label: "ناقش مشروع التصميم", tone: "inverse" }]}
        />

        {/* Figma 5307:44299: a 580 × 532 photo under a blue tint, the copy beside it. */}
        <section className={`${academies.section} ${styles.compact}`} aria-labelledby="uiux-overview-heading">
          <div className={styles.overview}>
            <div className={styles.overviewCopy}>
              <Reveal as="h2" id="uiux-overview-heading" className={styles.subtitle}>
                تجارب رقمية ترتقي بجودة المنتج، وتمنح كل تفاعل قيمة واضحة.
              </Reveal>
              <Reveal className={styles.overviewText} delay={80}>
                <p>
                  تشمل خبراتنا المواقع والتطبيقات والمنصات وأنظمة الأعمال ولوحات التحكم، مع الاهتمام بالتجارب العربية ومتعددة اللغات، وإمكانية الوصول، والتكامل المدروس مع فرق هندسة البرمجيات.
                </p>
                <p>
                  <span className={styles.valueLabel}>قيمة الخدمة</span> تحسين وضوح رحلة الاستخدام، وتحديد متطلبات المنتج بدقة أكبر، ودعم التعاون بين أصحاب القرار وفرق التصميم والتطوير، مع إمكانية تقييم الخيارات قبل تنفيذها برمجيًا.
                </p>
              </Reveal>
            </div>
            <Reveal className={styles.overviewMedia} delay={80}>
              <Image
                className={styles.overviewImage}
                src={`${IMAGES}/be6df.jpg`}
                alt="مدير يعرض لوحة مؤشرات أداء رقمية على شاشة كبيرة"
                fill
                sizes="(max-width: 1024px) 90vw, 580px"
              />
              <span className={styles.overviewTint} aria-hidden="true" />
            </Reveal>
          </div>
        </section>

        <section className={academies.section} aria-labelledby="uiux-framework-heading">
          <Reveal className={styles.frameworkHead}>
            <h2 id="uiux-framework-heading" className={styles.frameworkTitle}>
              كيف تتكامل قدرات تصميم التجربة؟
            </h2>
            <p className={styles.frameworkLead}>منظومة واحدة تجمع قيمة الأعمال وتجربة المستخدم وجاهزية التنفيذ</p>
          </Reveal>
          <CapabilityCards items={PILLARS} />
        </section>

        <section className={`${academies.section} ${styles.compact}`} aria-labelledby="uiux-capabilities-heading">
          <CreativeIntro
            id="uiux-capabilities-heading"
            title="قدراتنا في تصميم التجارب الرقمية"
            text="نقدم خدمات تصميم مستقلة أو مترابطة، ويحدد نطاق المشروع ما يلزمه من بحث وتحليل وتصميم واختبار. يأتي ترتيب العرض التالي بحسب وضوح القيمة التجارية للعميل، وليس بحسب التسلسل الزمني للتنفيذ."
          />
          <ServiceCards items={SERVICES} />
        </section>

        <section className={academies.section} aria-labelledby="uiux-experiences-heading">
          <CreativeIntro id="uiux-experiences-heading" title="تجارب رقمية لمنتجات وأعمال متنوعة" />
          <ExperienceGrid items={EXPERIENCES} />
        </section>

        <section className={academies.section} aria-labelledby="uiux-method-heading">
          <CreativeIntro id="uiux-method-heading" title="منهجية العمل" blue />
          <Reveal>
            <StepsAccordion steps={STEPS} />
          </Reveal>
        </section>

        <section className={academies.section} aria-labelledby="uiux-integration-heading">
          <Split
            photo={{
              src: `${IMAGES}/063e9.jpg`,
              alt: "مصمم ومطور يراجعان شاشة برمجية معًا",
              height: 400,
              shade: 0,
            }}
            far
          >
            <h2 id="uiux-integration-heading" className={academies.title}>
              التصميم والهندسة التقنية
            </h2>
            <p className={academies.leadDark}>
              تتيح خبرات ترانسفورمكس في البرمجيات والأنظمة المؤسسية تعاونًا عمليًا بين فرق التصميم والتطوير، مع مراعاة متطلبات التنفيذ أثناء صياغة التجربة. يمكن التعاقد على التصميم كخدمة مستقلة، أو إضافة التطوير البرمجي ضمن مشروع آخر محدد النطاق.
            </p>
            <p className={academies.leadDark}>
              نهتم بتجارب الأنظمة المعقدة والمنتجات متعددة الأدوار، ولا يقتصر نطاقنا على المواقع التسويقية والصفحات التعريفية.
            </p>
          </Split>
        </section>

        <section className={`${academies.section} ${styles.band}`} aria-labelledby="uiux-engagement-heading">
          <CreativeIntro id="uiux-engagement-heading" title="نماذج التعاون والمخرجات" />
          <EngagementCards items={ENGAGEMENTS} />
        </section>

        <section className={academies.section} aria-labelledby="uiux-faq-heading">
          <SectionIntro id="uiux-faq-heading" title="الأسئلة الشائعة" start />
          <FaqAccordion items={QUESTIONS} />
        </section>

        <section className={`${academies.section} ${styles.compact}`} aria-labelledby="uiux-closing-heading">
          <RequestClosing
            id="uiux-closing-heading"
            formId="uiux-request"
            title="تجربة رقمية تستحق أن تُصمَّم بعناية"
            text="شاركنا فكرة المنتج أو رابط التجربة الحالية، لنناقش نطاق التصميم والقدرات المطلوبة والخيارات المناسبة لفريقك ومستخدميك."
          />
        </section>
      </main>
      <Footer />
    </>
  );
}
