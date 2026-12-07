import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { PrefillLink, ServiceRequestForm } from "@/components/services/ServiceRequestForm";
import { FaqAccordion } from "@/components/servicesV2/FaqAccordion";
import { StepsAccordion } from "@/components/impact/StepsAccordion";
import {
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
  title: "السياحة والضيافة والتراث | Transformix",
  description:
    "مسارات تقنية وتشغيلية لشركات السياحة والعمرة ومشغلي الأنشطة والمتاحف والمواقع التراثية: منصات مخصصة، إدارة توزيع وحجوزات، توثيق وتجارب رقمية، وتحليلات تدعم القرار.",
};

/* Figma 5290:27402 — السياحة والضيافة والتراث. The artboard is drawn left to
   right, so every row below lists its items in reading order, from the right.
   The page's own navbar and footer are the site's. */

/** The request form further down, which every call on the page drops to. */
const FORM = "tourism-request";

/** A call that drops to the request form with an answer chosen. */
const ask = (label: string, values?: Cta["values"]): Cta => ({ label, href: `#${FORM}`, values });

/* 5290:27427 — who the page is for; each call picks the activity in the form. */
const AUDIENCES: readonly Info[] = [
  {
    icon: "plane",
    title: "مشغلو الأنشطة والتجارب وشركات السياحة",
    text: "اعرض تجاربك في قنوات مناسبة، وأدِر الحجوزات والعملاء من منظومة واضحة: توزيع الأنشطة وإدارة القنوات، الحجز المباشر، الأسعار والتوافر، إدارة العملاء وتحليل المبيعات.",
    cta: ask("ابدأ من احتياج مؤسستك", { activity: "operators" }),
  },
  {
    icon: "users",
    title: "شركات العمرة وخدمات الزوار",
    text: "نظّم طلبات العملاء والمجموعات والخدمات والموردين، وامنح فريقك رؤية أوضح لكل حجز؛ من رحلة المعتمر أو الزائر إلى السداد والمتابعة والتقارير بحسب المتطلبات النظامية ونطاق المشروع.",
    cta: ask("ابدأ من احتياج مؤسستك", { activity: "umrah" }),
  },
  {
    icon: "building",
    title: "المتاحف والمواقع التراثية",
    text: "اجعل مقتنياتك وموقعك التاريخي أصولًا رقمية قابلة للتوثيق والعرض والتطوير: فهرسة المقتنيات والتوثيق الإلكتروني، التصوير الرقمي للموقع، الواقع الافتراضي وإتاحة المحتوى للزوار.",
    cta: ask("ابدأ من احتياج مؤسستك", { activity: "heritage" }),
  },
  {
    icon: "briefcase",
    title: "المرشدون والجهات ذات العضوية",
    text: "قدّم خدمات الأعضاء والمرشدين وإجراءاتهم ومدفوعاتهم من خلال منصة واحدة؛ بوابات العضوية والخدمات والطلبات والتواصل والحوكمة والمدفوعات والربط مع الجهات ذات العلاقة.",
    cta: ask("ابدأ من احتياج مؤسستك", { activity: "guides" }),
  },
];

/* 5308:1731 — the first three solution areas as service cards. */
const SERVICES: readonly Row[] = [
  {
    image: "/images/services/tourism-v2/service-1.jpg",
    title: "إدارة التوزيع السياحي",
    text: [
      "اجعل أنشطتك وتجاربك أقرب إلى العملاء القادرين على حجزها",
      "OTA Mark خدمة متخصصة لإدارة التوزيع التجاري للأنشطة والتجارب السياحية. تشمل إعداد القوائم وتشغيلها وتحسين المحتوى والظهور ومتابعة الحجوزات والأداء عبر القنوات الملائمة. تضم أعمال الخدمة إدارة الأسعار والتوافر، وتحسين الصور والوصف والكلمات المستهدفة في البحث، والحملات الرقمية وتقارير الأداء، وفق الاتفاق مع كل مشغل.",
      "خدمة توزيع مُدارة تستخدم منصات وتقنيات طرف ثالث بحسب احتياجات المشروع، وليست منصة حجوزات خاصة بترانسفورمكس.",
    ],
    cta: ask("اطلب مراجعة قنوات بيع أنشطتك", { interest: "distribution" }),
  },
  {
    image: "/images/services/tourism-v2/service-2.jpg",
    title: "تطوير المنصات والتطبيقات السياحية",
    text: [
      "منصة حجز أو تطبيق مصمم لطريقة عملك",
      "نطوّر المنصات السياحية وتطبيقات المشغلين والعملاء والمرشدين وفق رحلة الاستخدام الفعلية، مع مراعاة أدوار الموظفين والموردين والأعضاء والإدارة. نربط واجهات الحجز المباشر وبوابات المشغلين والأعضاء بالمدفوعات والأنظمة الخارجية. حلول مخصصة وفق طبيعة العمل، وليست منصة سياحية جاهزة بنظام اشتراك SaaS.",
    ],
    cta: ask("ناقش تطوير منصتك", { interest: "platforms" }),
  },
  {
    image: "/images/services/tourism-v2/service-3.jpg",
    title: "إدارة العمليات والعملاء والتكاملات",
    text: [
      "نظّم رحلة الخدمة من الطلب حتى إتمامها",
      "إذا كانت مؤسستك تدير برامج عمرة أو خدمات زوار أو حجوزات متعددة الأطراف، فيمكن تصميم العمليات الرقمية حول العميل والموظف والمورد: تقديم الطلب، ومتابعة الحالة، وإدارة الخدمات، والفوترة، والتقارير والتكاملات اللازمة.",
      "نربط سير العمل وإدارة علاقات العملاء بالأنظمة القائمة حيثما يناسب، بحسب المتطلبات النظامية ونطاق المشروع. لا نفرض على هذه الأنشطة نموذج بيع التجارب عبر منصات التوزيع؛ لكل نشاط رحلة وقنوات واشتراطات مختلفة.",
    ],
    cta: ask("حدد نطاق نظام التشغيل المطلوب", { interest: "operations" }),
  },
];

/* 5290:27481 — the museum solution: copy beside a photo. */
const HERITAGE = {
  icon: { src: "/icons/services/tech/creative.svg", width: 45, height: 54 },
  label: "تكنولوجيا المتاحف والتجارب الغامرة",
  title: "وثّق مقتنياتك، وامنح تاريخ المكان امتدادًا رقميًا",
  paragraphs: [
    "للمتاحف والمواقع التراثية احتياجات تتجاوز الموقع التعريفي. نوفر حلول التوثيق الإلكتروني للمقتنيات، والتصوير الرقمي للمباني والمحتوى، وتطوير تجارب الواقع الافتراضي والعرض الرقمي للمحتوى الثقافي.",
    "في بيت المتبولي بجدة التاريخية شملت الأعمال المنفذة التوثيق الإلكتروني للقطع المتحفية، وتصوير المكان، وأعمال الواقع الافتراضي.",
  ],
  cta: "ناقش توثيق موقعك ومقتنياتك",
};

/* 5290:27503 — the analytics solution: copy beside its scope card. */
const ANALYTICS = {
  icon: { src: "/icons/services/tourism/data.svg", width: 56, height: 52 },
  label: "تحليلات السياحة والذكاء الاصطناعي",
  title: "اكتشف ما تقوله بيانات عملائك عن فرص النمو",
  paragraphs: [
    "يمكن لبيانات الحجوزات والاشتراكات والأنشطة أن توضح ارتباط الخدمات ببعضها، وأنماط الطلب، والفرص المناسبة لتطوير الباقات والتوصيات وتحسين القرارات.",
    "في دراسة MerMates Market Basket Analysis جرى تحليل أكثر من 1,827 سجل تسجيل، شملت 16 دورة خلال الفترة من 2015 حتى مارس 2025، باستخدام قواعد الارتباط وتحليل سلة المشتريات. هذه بيانات دراسة حالة، وليست مؤشرات أداء لجميع العملاء.",
  ],
  cta: "ناقش تحليل بياناتك",
  scope: {
    title: "من البيانات إلى الرؤى",
    items: [
      { label: "المدخلات", text: "بيانات التسجيل والاشتراك والحجوزات والأنشطة الفعلية." },
      { label: "التحليل", text: "علاقات المنتجات وأنماط الارتباط والتكرار، باستخدام قواعد الارتباط وتحليل سلة المشتريات." },
      { label: "المخرجات", text: "رؤى للتوصيات التجارية وتطوير العروض والباقات ولوحات المتابعة والتطبيقات الذكية بحسب البيانات المتاحة." },
    ],
  },
};

/* 5290:27531 — the work done, in reading order. */
const PROJECTS = [
  {
    title: "بيت المتبولي – جدة التاريخية",
    text: "التوثيق الإلكتروني للقطع المتحفية، والتصوير الرقمي للموقع، وأعمال الواقع الافتراضي. خبرة في تحويل المقتنيات والمكان إلى أصول رقمية قابلة للتوثيق والعرض.",
    cta: ask("ناقش مشروعًا مشابهًا", { interest: "heritage" }),
  },
  {
    title: "منصة جايد للمرشدين السياحيين",
    text: "مشروع منفذ لمنصة تعاونية متخصصة في قطاع المرشدين السياحيين. شمل تطوير المنصة والتكاملات البنكية والأنظمة والجهات ذات العلاقة وفق نطاق المشروع.",
    cta: ask("ناقش منصة مخصصة", { interest: "platforms" }),
  },
  {
    title: "MerMates – تحليل سلة المشتريات",
    text: "تحليل أكثر من 1,827 سجل تسجيل في 16 دورة، من 2015 حتى مارس 2025، لاستخراج علاقات بين الأنشطة ودعم القرارات التجارية والتوصيات باستخدام قواعد الارتباط.",
    cta: ask("ناقش تحليل بياناتك", { interest: "analytics" }),
  },
  {
    title: "OTA Mark – أعمال تشغيل وتسويق",
    text: "تجارب تشغيلية منفذة في إدارة التوزيع والمحتوى والقنوات والتسويق السياحي؛ تشمل إعداد القوائم ومتابعة الأسعار والتوافر والحجوزات والظهور وتقارير الأداء.",
    cta: ask("اطلب تقييم التوزيع", { interest: "distribution" }),
  },
];

/* 5308:2953 — 01 sits at the right, each step with its own photo. */
const STEPS = [
  {
    title: "مناقشة النشاط والهدف",
    text: "تحدد الجهة نوع العمل والهدف المطلوب والأنظمة أو القنوات المستخدمة حاليًا.",
    image: "/images/services/tourism-v2/step-1.jpg",
  },
  {
    title: "تحديد الحل والمخرجات",
    text: "نحدد التطوير أو التشغيل المطلوب، والتكاملات والأولويات ومقاييس التقييم.",
    image: "/images/services/tourism-v2/step-2.jpg",
  },
  {
    title: "التنفيذ والمتابعة",
    text: "التسليم والتشغيل والتحسين ضمن اتفاق واضح يلائم طبيعة الخدمة والمشروع.",
    image: "/images/services/tourism-v2/step-3.jpg",
  },
];

/* 5306:1927 */
const QUESTIONS = [
  {
    question: "هل OTA Mark منصة حجوزات خاصة بترانسفورميكس؟",
    answer: "لا. OTA Mark خدمة متخصصة لإدارة التوزيع التجاري للأنشطة والتجارب السياحية، تشمل إعداد القوائم وتشغيلها وتحسين المحتوى والظهور ومتابعة الحجوزات والأداء. تستخدم منصات وتقنيات طرف ثالث بحسب احتياجات المشروع.",
  },
  {
    question: "هل تعملون مع شركة عمرة تحتاج نظام تشغيل وليس تسويقًا سياحيًا؟",
    answer: "يمكن تصميم عمليات رقمية مخصصة لإدارة العملاء والمجموعات والخدمات والموردين والسداد والمتابعة والتقارير والتكاملات، وفق المتطلبات النظامية ونطاق المشروع. لا نفرض نموذج بيع التجارب عبر قنوات التوزيع على هذا النشاط.",
  },
  {
    question: "هل لديكم منتج SaaS سياحي جاهز؟",
    answer: "الحلول المعروضة هنا منصات وتطبيقات مخصصة وفق طبيعة العمل ورحلة الاستخدام والأدوار والتكاملات المطلوبة، وليست منصة سياحية جاهزة بنظام اشتراك.",
  },
  {
    question: "ما المشروعات التي تعكس خبرتكم في المتاحف؟",
    answer: "بيت المتبولي – جدة التاريخية؛ شملت الأعمال المنفذة التوثيق الإلكتروني للقطع المتحفية، والتصوير الرقمي للموقع، وأعمال الواقع الافتراضي.",
  },
];

type Detail = typeof HERITAGE;

/** The copy of a solution area: its icon and kicker, the headline, the
    paragraphs and the call that drops to the form. */
function DetailCopy({ id, detail, interest }: { id: string; detail: Detail; interest: string }) {
  return (
    <Reveal className={v2.detailCopy}>
      <div className={v2.detailIntro}>
        <div className={v2.marker}>
          <Image src={detail.icon.src} alt="" width={detail.icon.width} height={detail.icon.height} />
        </div>
        <p className={v2.kicker}>{detail.label}</p>
        <h2 id={id} className={v2.detailTitle}>
          {detail.title}
        </h2>
        <div className={v2.detailText}>
          {detail.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
      <PrefillLink href={`#${FORM}`} values={{ interest }} className={v2.pill}>
        {detail.cta}
      </PrefillLink>
    </Reveal>
  );
}

/** /services/tourism (Figma 5290:27402) — tourism, hospitality and heritage. */
export default function TourismPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${v2.main}`}>
        <V2Banner
          id="tourism-heading"
          image="/images/services/tourism-v2/banner.jpg"
          title="وسّع أعمالك السياحية، وطوّر تجربة عملائك وزوارك"
          text="سواء كنت تدير شركة سياحة، أو خدمات عمرة، أو أنشطة وتجارب، أو متحفًا وموقعًا تراثيًا، نوفر لك مسارات تقنية وتشغيلية تناسب طبيعة نشاطك: منصات مخصصة، إدارة توزيع وحجوزات، توثيق وتجارب رقمية، وتحليلات تدعم قراراتك."
          actions={[{ cta: { label: "ابحث عن الحل المناسب لنشاطك", href: "#tourism-paths" }, look: "light" }]}
        />

        <V2Section id="tourism-paths" labelledBy="tourism-paths-heading">
          <V2Intro
            id="tourism-paths-heading"
            title="ما الذي تريد تطويره في أعمالك؟"
            text={
              <p>
                تختار مؤسستك النتيجة التشغيلية أو التجارية المستهدفة، ثم نحدد معها الخدمة أو
                نطاق التطوير المناسب، بدل تقديم برنامج واحد لجميع العملاء.
              </p>
            }
          />
          <V2Info items={AUDIENCES} rowHeights={[324, 304]} />
        </V2Section>

        <section className={`${v2.tinted} ${v2.band} ${v2.bandFlush}`} aria-labelledby="tourism-solutions-heading">
          <div className={v2.inner}>
            <V2Intro
              id="tourism-solutions-heading"
              title="ما الذي تريد تطويره في أعمالك؟"
              text={
                <p>
                  تختار مؤسستك النتيجة التشغيلية أو التجارية المستهدفة، ثم نحدد معها الخدمة أو
                  نطاق التطوير المناسب، بدل تقديم برنامج واحد لجميع العملاء.
                </p>
              }
            />
          </div>
        </section>

        <V2Section labelledBy="tourism-solutions-heading">
          <V2Rows items={SERVICES} heights={[595, 481, 519]} />
        </V2Section>

        <V2Section tight labelledBy="tourism-heritage-heading">
          <div className={v2.detail}>
            <DetailCopy id="tourism-heritage-heading" detail={HERITAGE} interest="heritage" />
            <Reveal className={v2.panel} delay={80} aria-hidden="true">
              <Image
                className={v2.photo}
                src="/images/services/tourism-v2/museum.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 90vw, 606px"
              />
            </Reveal>
          </div>
        </V2Section>

        <V2Section tight tinted labelledBy="tourism-analytics-heading">
          <div className={v2.detail} style={{ minHeight: "59.4rem" }}>
            <DetailCopy id="tourism-analytics-heading" detail={ANALYTICS} interest="analytics" />
            <Reveal className={`${v2.panel} ${v2.scope}`} delay={80}>
              <h3 className={v2.infoTitle}>{ANALYTICS.scope.title}</h3>
              {ANALYTICS.scope.items.map((item) => (
                <div key={item.label} className={v2.scopeItem}>
                  <h4 className={v2.scopeLabel}>{item.label}</h4>
                  <p className={v2.infoText}>{item.text}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </V2Section>

        <V2Section tight labelledBy="tourism-projects-heading">
          <V2Intro
            id="tourism-projects-heading"
            title="من أعمالنا وخبراتنا"
            text={
              <>
                <p>أعمال منفذة يمكنك الاستناد إليها في تقييم قدراتنا</p>
                <p>لكل مشروع نطاق مختلف؛ نعرض نوع العمل الذي نُفّذ، دون تعميم بيانات دراسة حالة على جميع العملاء.</p>
              </>
            }
          />
          <ul className={v2.projects}>
            {PROJECTS.map((project, index) => (
              <Reveal as="li" key={project.title} className={v2.project} delay={(index % 2) * 80}>
                <span className={v2.number} dir="ltr" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className={v2.infoTitle}>{project.title}</h3>
                <p className={v2.infoText}>{project.text}</p>
                <PrefillLink href={project.cta.href} values={project.cta.values!} className={v2.miniLink}>
                  {project.cta.label} ←
                </PrefillLink>
              </Reveal>
            ))}
          </ul>
        </V2Section>

        <V2Section tight tinted snug labelledBy="tourism-process-heading">
          <V2Intro id="tourism-process-heading" title="مسار واضح من احتياجك إلى نطاق عمل قابل للتنفيذ" />
          <StepsAccordion steps={STEPS} collapsed={220} />
        </V2Section>

        <V2Section tight tinted snug labelledBy="tourism-faq-heading">
          <V2Intro id="tourism-faq-heading" title="أسئلة قبل بدء المشروع" />
          <FaqAccordion items={QUESTIONS} />
        </V2Section>

        <V2Section id={FORM} labelledBy="tourism-closing-heading">
          <div className={v2.closing}>
            <Reveal className={v2.closingCopy}>
              <h2 id="tourism-closing-heading" className={`${v2.title} ${v2.titleBlue}`}>
                طوّر تجربتك السياحية مع ترانسفورمكس
              </h2>
              <p className={v2.lead}>
                <strong>أخبرنا بما تريد تطويره في مؤسستك</strong>
                <br />
                حدد نشاطك والنتيجة التي تسعى إليها، لنناقش نطاقًا مناسبًا بدل إرسال عرض عام لا
                يراعي طبيعة عملك.
                <br />
                من التوزيع والتشغيل إلى المنصات المخصصة والتجارب الرقمية والتحليلات؛ نحدد معك
                المسار الذي يلائم نشاطك واحتياجات عملائك وزوارك.
              </p>
            </Reveal>
            <Reveal className={v2.closingForm} delay={120}>
              <ServiceRequestForm id="tourism-form" title="بيانات الطلب" form="tourism" path="business" />
            </Reveal>
          </div>
        </V2Section>
      </main>
      <Footer />
    </>
  );
}
