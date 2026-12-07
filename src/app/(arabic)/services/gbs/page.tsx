import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { ServiceRequestForm } from "@/components/services/ServiceRequestForm";
import { FaqAccordion } from "@/components/servicesV2/FaqAccordion";
import { StepsAccordion } from "@/components/impact/StepsAccordion";
import {
  CtaLink,
  V2Banner,
  V2Info,
  V2Intro,
  V2Rows,
  V2Section,
  v2,
  type Cta,
  type Info,
  type Row,
} from "@/components/servicesV2/V2";
import { Reveal } from "@/components/ui/Reveal";
import flow from "@/components/ui/SectionFlow.module.css";

export const metadata: Metadata = {
  title: "Transformix GBS — خدمات الأعمال التقنية | Transformix",
  description:
    "ننفّذ المشروعات التقنية لصالح شركات التكنولوجيا وشركائها، ونتولى تطوير الأنظمة وتشغيلها وصيانتها وإدارة العمليات الرقمية للمؤسسات.",
};

/* Figma 5290:27761 — Transformix GBS. The artboard is drawn left to right, so
   every row below lists its items in reading order, from the right. The
   page's own navbar and footer are the site's. */

const FORM = "gbs-request";

/** A call that drops to the request form with an answer chosen. */
const ask = (label: string, values?: Cta["values"]): Cta => ({ label, href: `#${FORM}`, values });

/* The five service groups (5308:1675), each with its own photo. */
const SERVICES: readonly Row[] = [
  {
    image: "/images/services/gbs-v2/service-1.jpg",
    title: "تعهيد تنفيذ المشروعات التقنية",
    text: "ننفّذ البرمجيات والتطبيقات والمنصات والتكاملات والاختبارات، ونطوّر مكونات محددة لصالح شركات التكنولوجيا وشركائها والمؤسسات. نعمل عبر مشروعات محددة أو فرق مستمرة، وبالعلامة التجارية للشريك عند الاتفاق.",
    cta: ask("تعرّف على الخدمة", { interest: "projects" }),
  },
  {
    image: "/images/services/gbs-v2/service-2.jpg",
    title: "إدارة وتشغيل التقنية",
    text: "نتولى صيانة المواقع والتطبيقات والأنظمة وتحديثها وتشغيلها، بما يشمل الدعم والتكاملات والاختبارات والتعامل مع الحوادث ومتابعة الأداء. نعمل كفريق خارجي أو امتداد لفريقك الحالي.",
    cta: ask("تعرّف على الخدمة", { interest: "tech-ops" }),
  },
  {
    image: "/images/services/gbs-v2/service-3.jpg",
    title: "إدارة وتشغيل عمليات الأعمال",
    text: "نشغّل العمليات داخل أنظمة ERP وCRM: الفواتير والطلبات والسجلات والمخزون والبيانات والدعم الإداري والمحاسبي، وفق الصلاحيات والضوابط المعتمدة لدى العميل.",
    cta: ask("تعرّف على الخدمة", { interest: "business-ops" }),
  },
  {
    image: "/images/services/gbs-v2/service-4.jpg",
    title: "تشغيل التجارة والأعمال الرقمية",
    text: "ندير تشغيل المتاجر والمنصات والحجوزات والمنتجات والمحتوى والطلبات والدعم والحملات والتقارير. نربط المدفوعات والمخزون والمحاسبة والشحن وفق احتياجات العمل.",
    cta: ask("تعرّف على الخدمة", { interest: "digital-ops" }),
  },
  {
    image: "/images/services/gbs-v2/service-5.jpg",
    title: "القيادة والاستشارات التقنية",
    text: "ندير فرق التقنية لدى العميل ونتابع الموردين والمشروعات، ونراجع المعمارية والأداء وخطط التطوير. نوفر قيادة خارجية أو Fractional CTO أو استشارات دورية حسب الحاجة.",
    cta: ask("تعرّف على الخدمة", { interest: "leadership" }),
  },
];

/* 5290:27787 — who the services are for. */
const AUDIENCES: readonly Info[] = [
  {
    icon: "code",
    title: "شركات التكنولوجيا والبرمجيات",
    text: "تنفيذ المشروعات أو أجزاء منها، بما يشمل التطوير والتكامل والاختبار والصيانة والدعم. يمكن العمل بنموذج White-Label تحت علامة الشريك وفق اتفاق واضح.",
    cta: ask("ناقش احتياجات التنفيذ", { activity: "tech" }),
  },
  {
    icon: "briefcase",
    title: "الشركات والمؤسسات",
    text: "نطوّر أنظمة ERP وCRM المرتبطة بعملياتك، ثم نشغّل التطبيقات والمعاملات والفواتير والطلبات والبيانات بشكل مستمر ضمن نطاق متفق عليه.",
    cta: ask("استكشف تشغيل أعمالك", { activity: "enterprise" }),
  },
  {
    icon: "store",
    title: "الأعمال الرقمية والتجارة الإلكترونية",
    text: "دعم تقني وتشغيلي للمتاجر والمنصات، يشمل الصيانة والمحتوى والطلبات والفواتير والحملات والتكاملات، لتعمل تجربة البيع والخدمة بصورة مترابطة.",
    cta: ask("ناقش تشغيل منصتك", { activity: "digital" }),
  },
  {
    icon: "users",
    title: "المؤسسات ذات الفرق التقنية الداخلية",
    text: "إدارة الفرق الموجودة بالفعل وقيادة تقنية جزئية، ومراجعات دورية للحلول والمشروعات واستشارات متخصصة دون الحاجة إلى تعيين إدارة تقنية كاملة.",
    cta: ask("ناقش القيادة التقنية", { activity: "inhouse" }),
  },
];

/* 5290:27831 — the four ways of working, in reading order. */
const MODELS = [
  { title: "مشروع محدد", text: "نطاق واضح ومخرجات محددة وجدول زمني متفق عليه." },
  { title: "فريق مخصص", text: "متخصصون يعملون على أولوياتك، بينما يوجّه فريقك العمل." },
  { title: "خدمة مُدارة", text: "خدمة متكاملة بمخرجات وأداء ومستويات خدمة متفق عليها." },
  { title: "قيادة تقنية جزئية", text: "إدارة الفريق ومراجعة الخطط بشكل دوري دون قائد متفرغ." },
];

/* 5290:27848 — the dedicated team beside the managed service. */
const COMPARISON = [
  {
    title: "الفريق المخصص",
    rows: [
      { label: "ما الذي تحصل عليه؟", text: "وقت وخبرة فريق من المتخصصين." },
      { label: "من يدير الأولويات؟", text: "أنت أو فريقك تحددون الأولويات وتوجّهون العمل." },
      { label: "ما دورنا؟", text: "توفير الكفاءات وتنسيق الموارد وفق العقد." },
      { label: "مثال للتعاون", text: "مطوران يعملان ضمن فريق شركة برمجيات." },
    ],
  },
  {
    title: "الخدمة المُدارة",
    rows: [
      { label: "ما الذي تحصل عليه؟", text: "خدمة ومخرجات ومستوى أداء متفق عليه." },
      { label: "من يدير العمل اليومي؟", text: "ترانسفورمكس تدير التشغيل اليومي للخدمة." },
      { label: "ما دورنا؟", text: "التنفيذ والمتابعة والتحسين والتصعيد عند الحاجة." },
      { label: "مثال للتعاون", text: "إدارة شهرية للتجارة الإلكترونية تشمل الصيانة والتشغيل." },
    ],
  },
];

/* 5290:27882 */
const REASONS: readonly Info[] = [
  {
    icon: "layers",
    title: "خبرات هندسية وتشغيلية في منظومة واحدة",
    text: "نجمع تطوير البرمجيات والتطبيقات وأنظمة المؤسسات والتجارة الإلكترونية وعمليات الأعمال؛ لا نكتفي بتوفير أفراد، بل نربط الخبرة التقنية بالتشغيل.",
  },
  {
    icon: "trending",
    title: "مرونة في الحجم والمسؤولية",
    text: "ابدأ بنطاق صغير ثم توسّع إلى تعاون مستمر أو إدارة كاملة للخدمة. يتطور حجم الفريق ومسؤولياته مع احتياج العمل.",
  },
  {
    icon: "link",
    title: "نبدأ بأنظمتك الحالية",
    text: "نراجع التقنيات والعمليات القائمة لتحديد فرص الدعم والتكامل والتحسين، دون افتراض أن استبدال النظام هو الحل الأول.",
  },
  {
    icon: "shield-check",
    title: "تشغيل قائم على الحوكمة والأداء",
    text: "صلاحيات ومخرجات وتوثيق ومستويات خدمة وتقارير واضحة؛ مع استخدام الأتمتة والذكاء الاصطناعي عندما يكونان مناسبين.",
  },
];

/* 5290:27897 */
const SECTORS: readonly Info[] = [
  {
    icon: "code",
    title: "التكنولوجيا والبرمجيات",
    text: "تنفيذ المشروعات والاختبار والدعم وتوفير الفرق المتخصصة.",
  },
  {
    icon: "heart",
    title: "الجمعيات والمؤسسات",
    text: "إدارة العضويات والمنصات والعمليات الإدارية.",
  },
  {
    icon: "cart",
    title: "التجارة الإلكترونية والتجزئة",
    text: "تشغيل المتاجر والطلبات والمنتجات والدعم الرقمي.",
  },
  {
    icon: "building",
    title: "العقارات والمرافق",
    text: "المنصات والطلبات والتذاكر والبيانات التشغيلية.",
  },
  {
    icon: "truck",
    title: "التجارة والتوزيع",
    text: "الأنظمة والمشتريات والمخزون والفواتير.",
  },
  {
    icon: "plane",
    title: "السياحة والضيافة والحجوزات",
    text: "التوافر والأنظمة والعمليات الرقمية المرتبطة بالخدمة.",
  },
];

/* 5308:2775 — 01 sits at the right, each step with its own photo. */
const STEPS = [
  { title: "نفهم المطلوب", text: "نراجع نطاق العمل والأنظمة الحالية.", image: "/images/services/gbs-v2/step-1.jpg" },
  { title: "نختار النموذج", text: "مشروع أو فريق أو خدمة مُدارة أو قيادة جزئية.", image: "/images/services/gbs-v2/step-2.jpg" },
  { title: "نحدد الاتفاق", text: "الأدوار والمخرجات والتوقيت ومستويات الخدمة.", image: "/images/services/gbs-v2/step-3.jpg" },
  { title: "نبدأ التنفيذ", text: "الفرق والأدوات ونقل المعرفة والتكامل.", image: "/images/services/gbs-v2/step-4.jpg" },
  { title: "نتابع الأداء", text: "نراجع النتائج وفرص التحسين.", image: "/images/services/gbs-v2/step-5.jpg" },
];

/* 5306:2030 */
/* Figma 5321:4902 — two blog cards, in reading order (the artboard lists them
   left to right). */
const ARTICLES = [
  {
    image: "/images/services/gbs-v2/article.jpg",
    category: "خدمات الأعمال العالمية",
    title: "التعهيد الخارجي والخدمات المشتركة: إعادة تصميم تكلفة التشغيل وتعزيز مرونة الأعمال",
    text: "لم تعد المسألة خفض المصروفات وحده، بل القدرة على إعادة توزيع الموارد وتوسيع الفرق أو تقليصها. كيف تصمم نموذج تشغيل أكثر مرونة؟",
  },
  {
    image: "/images/services/gbs-v2/article-2.png",
    category: "التحول الرقمي",
    title: "الموظفون يتغيّرون… كيف تحافظ مؤسستك على معارفها وتطوّرها؟",
    text: "مع تغيّر الموظفين والأنظمة، تدعم التكنولوجيا استمرارية المعرفة داخل المؤسسة. تعرّف على دور التعليم الداخلي في فهم العمل وإتقان تنفيذه وتأهيل موظفين لتعليم زملائهم.",
  },
];

const QUESTIONS = [
  {
    question: "هل تعمل ترانسفورمكس مع شركات تكنولوجيا أخرى؟",
    answer: "نعم. ننفّذ مشروعات كاملة أو أجزاء منها، ونوفر فرقًا متخصصة وخدمات الصيانة والدعم، بما في ذلك العمل بنموذج White-Label وفق اتفاق واضح.",
  },
  {
    question: "هل يمكنكم أن تكونوا فريق التقنية الخارجي لشركتنا؟",
    answer: "نعم. نتولى تطوير التطبيقات والمواقع والأنظمة وتشغيلها ودعمها ضمن نطاق مسؤوليات ومستويات خدمة متفق عليها.",
  },
  {
    question: "هل يمكنكم إدارة فريق التقنية الموجود بالفعل لدينا؟",
    answer: "نعم. نوفر قيادة تقنية خارجية أو جزئية، مع الإشراف على الفرق والموردين ومراجعة الحلول والمشروعات ووضع خطط التطوير.",
  },
  {
    question: "هل تقدمون خدمات تشغيل ERP وعمليات المحاسبة والفواتير؟",
    answer: "نهيّئ الأنظمة ونشغّل العمليات المتفق عليها، بما يشمل دعم المحاسبة والفواتير والطلبات والبيانات. تبقى المسؤوليات النظامية والاعتمادات لدى الأطراف المخوّلة، وفق صلاحيات وضوابط العميل.",
  },
  {
    question: "ما الفرق بين الفريق المخصص والخدمة المُدارة؟",
    answer: "في الفريق المخصص، تدير أنت أو فريقك أولويات المتخصصين وعملهم. في الخدمة المُدارة، تتولى ترانسفورمكس إدارة الخدمة ومخرجاتها وأدائها وفق ما يتم الاتفاق عليه.",
  },
  {
    question: "هل يمكن البدء بمشروع واحد ثم الانتقال إلى تشغيل مستمر؟",
    answer: "نعم. يمكن البدء بمشروع محدد، ثم الانتقال إلى التشغيل أو الصيانة أو الدعم المستمر، أو توسيع نطاق التعاون تدريجيًا.",
  },
  {
    question: "كيف يتم تحديد تكلفة التعاون؟",
    answer: "وفق نطاق العمل وحجم الفريق أو المخرجات المطلوبة، والتغطية التشغيلية والأنظمة والتكاملات ومستويات الخدمة. يُحدّد النموذج والتكلفة ضمن اتفاق يناسب احتياجات التعاون.",
  },
];

/** /services/gbs (Figma 5290:27761) — Transformix GBS: outsourced delivery,
    managed operations and technology leadership. */
export default function GbsPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${v2.main}`}>
        <V2Banner
          id="gbs-heading"
          image="/images/services/gbs-v2/banner.jpg"
          title="فريق التقنية والتشغيل الذي يعمل مع أعمالك"
          text="ننفّذ المشروعات التقنية لصالح شركات التكنولوجيا وشركائها، ونتولى تطوير الأنظمة وتشغيلها وصيانتها وإدارة العمليات الرقمية للمؤسسات. نعمل كفريقك التقني الخارجي، أو كامتداد لفريقك الحالي، أو كشريك مسؤول عن تشغيل خدمة متكاملة."
          actions={[{ cta: ask("ناقش نموذج التعاون المناسب"), look: "light" }]}
        />

        <V2Section id="services" labelledBy="gbs-services-heading">
          <V2Intro
            id="gbs-services-heading"
            title="خدمات GBS"
            text={
              <>
                <p>
                  خمس مجموعات من الخدمات، منظّمة حول الأعمال التي ترغب في إسنادها. يمكن دمجها
                  ضمن اتفاق واحد يجمع التنفيذ والتشغيل والقيادة.
                </p>
                <p>
                  التكنولوجيا جزء من نموذج التشغيل حيث نوظّف أنظمة ERP وCRM والسحابة وأدوات
                  التعاون والبيانات والأتمتة والذكاء الاصطناعي حيث تضيف قيمة فعلية للعمل.
                  ونحدّد حماية البيانات والحوكمة ومسؤوليات الأطراف ضمن نموذج التشغيل، لا
                  باعتبارها إضافات منفصلة.
                </p>
              </>
            }
          />
          <V2Rows items={SERVICES} />
        </V2Section>

        <V2Section labelledBy="gbs-audience-heading">
          <V2Intro
            id="gbs-audience-heading"
            title="لمن نقدم خدمات GBS؟"
            text={
              <p>
                نكيّف خدماتنا وفق ما تحتاجه: تنفيذ مشروع، أو قدرة مستمرة، أو خدمة مُدارة
                متكاملة، أو قيادة فريقك التقني الحالي.
              </p>
            }
          />
          <V2Info items={AUDIENCES} />
        </V2Section>

        <V2Section labelledBy="gbs-models-heading">
          <V2Intro id="gbs-models-heading" title="كيف يمكن أن نعمل مع شركتك؟" />
          <ul className={v2.models}>
            {MODELS.map((model, index) => (
              <Reveal as="li" key={model.title} className={`${v2.info} ${v2.infoWhite}`} delay={index * 60}>
                <h3 className={v2.infoTitle}>{model.title}</h3>
                <p className={v2.infoText}>{model.text}</p>
              </Reveal>
            ))}
          </ul>
        </V2Section>

        <V2Section labelledBy="gbs-compare-heading">
          <V2Intro
            id="gbs-compare-heading"
            title="فريق مخصص أم خدمة مُدارة؟"
            text={
              <p>
                الاختيار لا يتعلق بحجم الفريق فقط؛ بل بمن يدير الأولويات ومن يتحمل مسؤولية
                التشغيل والنتائج.
              </p>
            }
          />
          <div className={v2.compare}>
            {COMPARISON.map((model, index) => (
              <Reveal key={model.title} className={v2.compareCard} delay={index * 80}>
                <h3 className={v2.infoTitle}>{model.title}</h3>
                {model.rows.map((row) => (
                  <div key={row.label} className={v2.dimension}>
                    <h4 className={v2.infoLabel}>{row.label}</h4>
                    <p className={v2.infoText}>{row.text}</p>
                  </div>
                ))}
              </Reveal>
            ))}
          </div>
        </V2Section>

        <V2Section labelledBy="gbs-why-heading">
          <V2Intro id="gbs-why-heading" title="لماذا Transformix GBS؟" />
          <V2Info items={REASONS} />
        </V2Section>

        <V2Section labelledBy="gbs-sectors-heading">
          <V2Intro
            id="gbs-sectors-heading"
            title="القطاعات التي نخدمها"
            text={
              <p>
                أمثلة للقطاعات ونطاقات التعاون التي يمكن أن ندعمها، وليست قائمة بعملاء أو نتائج
                مشروعات.
              </p>
            }
          />
          <V2Info items={SECTORS} />
        </V2Section>

        <V2Section labelledBy="gbs-process-heading">
          <V2Intro id="gbs-process-heading" title="من تحديد المطلوب إلى التشغيل" />
          <StepsAccordion steps={STEPS} collapsed={150} />
        </V2Section>

        <V2Section labelledBy="gbs-faq-heading">
          <V2Intro id="gbs-faq-heading" title="الأسئلة الشائعة" />
          <FaqAccordion items={QUESTIONS} />
        </V2Section>

        <V2Section id={FORM} labelledBy="gbs-closing-heading">
          <div className={v2.closing}>
            <Reveal className={v2.closingCopy}>
              <h2 id="gbs-closing-heading" className={`${v2.title} ${v2.titleBlue}`}>
                تعاون تقني وتشغيلي يناسب أعمالك
              </h2>
              <p className={v2.lead}>
                سواء كنت شركة تكنولوجيا تبحث عن شريك تنفيذ، أو مؤسسة تحتاج فريقًا خارجيًا، أو
                مشروعًا رقميًا يحتاج تشغيلًا متكاملًا؛ نختار النموذج وفق أهدافك وأنظمتك
                واحتياجاتك. خبرات وفرق عبر مصر والسعودية والإمارات، وتنفيذ عن بُعد وموزّع وفق
                الاتفاق.
              </p>
            </Reveal>
            <Reveal className={v2.closingForm} delay={120}>
              <ServiceRequestForm id="gbs-form" title="بيانات الطلب" form="gbs" path="outsourcing" />
            </Reveal>
          </div>
        </V2Section>

        <V2Section labelledBy="gbs-articles-heading">
          <V2Intro id="gbs-articles-heading" title="مقالات ذات صلة" />
          <ul className={v2.articles}>
            {ARTICLES.map((article, index) => (
              <Reveal as="li" key={article.title} className={v2.article} delay={index * 80}>
                <div className={v2.articleMedia}>
                  <Image
                    className={v2.photo}
                    src={article.image}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 90vw, 580px"
                  />
                </div>
                <div className={v2.articleBody}>
                  <p className={v2.articleCategory}>{article.category}</p>
                  <p className={v2.articleAuthor}>
                    <Image src="/images/services/v2-icons/icon-users.svg" alt="" width={16} height={16} />
                    بقلم د. إسلام جاد
                  </p>
                  <h3 className={v2.articleTitle}>{article.title}</h3>
                  <p className={v2.articleText}>{article.text}</p>
                </div>
                <div className={v2.articleFooter}>
                  <CtaLink cta={{ label: "اقرأ المقال", href: "/community/insights" }} look="link" />
                </div>
              </Reveal>
            ))}
          </ul>
        </V2Section>
      </main>
      <Footer />
    </>
  );
}
