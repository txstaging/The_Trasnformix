import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ApplicationForm } from "@/components/careers/ApplicationForm";
import { Callout } from "@/components/impact/Callout";
import { FaqAccordion } from "@/components/impact/FaqAccordion";
import { StepsAccordion } from "@/components/impact/StepsAccordion";
import styles from "@/components/impact/Impact.module.css";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { SectorButton } from "@/components/sections/sectors/SectorButton";
import { Reveal } from "@/components/ui/Reveal";
import flow from "@/components/ui/SectionFlow.module.css";

export const metadata: Metadata = {
  title: "الاستدامة والمسؤولية المجتمعية | Transformix",
  description:
    "ننظر في ترانسفورمكس إلى الاستدامة باعتبارها جزءًا من طريقة بناء المؤسسات وتشغيلها، وطريقة توظيف التكنولوجيا لخدمة الناس على المدى الطويل.",
};

/* Figma 5313:54256 — الاستدامة والمسؤولية المجتمعية. The artboard is drawn
   left to right, so every row of cards below lists its items in reading order,
   from the right. The page's own navbar and footer are the site's. */

const ICONS = "/images/sustainability";

const PATHS = [
  {
    icon: "building",
    title: "المؤسسات",
    text: "للمؤسسات الراغبة في تحسين جودة البيانات ومتابعة أدائها، نقدم حلول الاستدامة الرقمية بوصفها خدمات مهنية وتجارية.",
    label: "استكشف حلول الاستدامة الرقمية",
    href: "#digital-solutions",
  },
  {
    icon: "heart",
    title: "الجمعيات والمبادرات غير الربحية",
    text: "للجمعيات والمبادرات غير الربحية، ندرس فرص الرعاية التقنية التي تتيح تشغيل خدماتها والوصول إلى المستفيدين.",
    label: "تعرّف على الرعاية التقنية",
    href: "#tech-for-good",
  },
  {
    icon: "graduation",
    title: "الشباب والمتعلمون",
    text: "يرتبط الشباب والمتعلمون بمسار المنح والمقاعد التدريبية عبر الأكاديميات، وليس عبر برنامج الرعاية التقنية ذاته.",
    label: "اطّلع على فرص التعلم",
    href: "/academy",
  },
];

const SERVICES = [
  {
    image: "/images/sustainability/service-readiness.jpg",
    title: "تقييم الجاهزية الرقمية والبيانات",
    text: "نراجع الأنظمة المستخدمة حاليًا، ومصادر المعلومات، وآلية تسجيل البيانات والتحقق منها، والأدوار التي تعتمد المؤشرات. وتخرج المؤسسة بصورة عملية عن البيانات المتاحة والفجوات التي تحتاج معالجة، مع ترتيب أولويات التنفيذ بحسب أثرها والتكلفة والجاهزية.",
  },
  {
    image: "/images/sustainability/service-esg.jpg",
    title: "لوحات مؤشرات البيئة والمجتمع والحوكمة",
    text: "نصمم لوحات متابعة تجمع المؤشرات البيئية والاجتماعية والحوكمية والتشغيلية ذات الصلة بالمؤسسة، وتوضح مصدر كل مؤشر وتاريخ تحديثه والمسؤول عن اعتماده. والغاية أن يتمكن أصحاب القرار من قراءة الاتجاهات وتفسير الاختلافات واتخاذ إجراءات مدعومة ببيانات قابلة للتتبع.",
  },
  {
    image: "/images/sustainability/service-efficiency.jpg",
    title: "كفاءة الموارد والعمليات",
    text: "نستخدم قدرات الأنظمة والتحليلات والتكامل، وعند الملاءمة تقنيات الاستشعار، لمتابعة استهلاك الموارد والهدر والأعطال والمؤشرات المرتبطة بالجودة والإنتاج. ويُحدد الحل بحسب طبيعة الموقع أو النشاط، ونوعية البيانات الممكن جمعها، وقابلية المؤسسة للاستفادة منها.",
  },
  {
    image: "/images/sustainability/service-governance.jpg",
    title: "حوكمة البيانات ودعم الإفصاح",
    text: "نساعد على رقمنة السياسات ومسارات الموافقات وإجراءات المتابعة الداخلية، وإعداد البيانات والمخرجات اللازمة لفرق الاستدامة والتقارير. ونتعامل مع متطلبات الإفصاح باعتبارها متطلبات تحددها الجهة المعنية والسوق المنظم لها، دون الادعاء بأن الحلول التقنية بذاتها تمثل اعتمادًا مهنيًا أو تحققًا مستقلًا.",
  },
];

const SECTORS = [
  { icon: "factory", title: "الصناعة والتصنيع" },
  { icon: "graduation", title: "التعليم والتدريب" },
  { icon: "briefcase", title: "الخدمات" },
  { icon: "users", title: "التعاونيات والجمعيات" },
  { icon: "plane", title: "الأنشطة اللوجستية" },
];

const OPTIONS = [
  { icon: "globe", title: "موقع تعريفي", text: "تطوير موقع تعريفي ضمن نطاق محدد." },
  { icon: "book", title: "منصة تعليمية", text: "إتاحة منصة تعليمية لبرامج المبادرة." },
  { icon: "layers", title: "تجربة أحد منتجات الشركة", text: "تجربة أحد منتجات ترانسفورمكس لفترة متفق عليها." },
  { icon: "calendar-check", title: "نموذج تسجيل ومتابعة", text: "تطوير نموذج لتسجيل المشاركين ومتابعتهم." },
  { icon: "message", title: "إرشاد تقني متخصص", text: "تقديم إرشاد تقني متخصص بحسب احتياج المبادرة." },
];

/* 01 sits at the right, each step with its own photo. */
const STEPS = [
  {
    title: "تقديم الطلب",
    text: "تقدم الجهة تعريفًا بالمبادرة والمستفيدين والاحتياج التقني.",
    image: "/images/sustainability/step-1.jpg",
  },
  {
    title: "إشعار الاستلام",
    text: "يُرسل إشعار استلام يتضمن رقمًا مرجعيًا للطلب.",
    image: "/images/sustainability/step-2.jpg",
  },
  {
    title: "المراجعة والتقييم",
    text: "تُراجع الأهلية وملاءمة الحل والموارد وتكلفة التشغيل وإمكانية الاستمرار، وقد يُطلب استيضاح إضافي قبل اتخاذ القرار.",
    image: "/images/sustainability/step-3.jpg",
    /* The frame's third variant runs 18px taller, its copy wrapping to two lines. */
    height: 538,
    imageTop: 254,
  },
  {
    title: "القرار والاتفاق",
    text: "يُحدد القرار ونطاق الدعم ومدته ومسؤوليات الطرفين باتفاق مكتوب في حال الموافقة.",
    image: "/images/sustainability/step-4.jpg",
    height: 535,
    imageTop: 254,
  },
];

const LEARNING = [
  { icon: "graduation", title: "مقاعد مجانية محددة" },
  { icon: "trending", title: "دعم جزئي لرسوم التعلم" },
  { icon: "book", title: "مواد رقمية مختارة" },
  { icon: "users", title: "مقاعد بالتنسيق مع جهة غير ربحية شريكة" },
];

const QUESTIONS = [
  {
    question: "هل يشكل تقديم طلب الرعاية تعهدًا بالقبول؟",
    answer:
      "لا. تُراجع ملاءمة الحل والموارد وتكلفة التشغيل وإمكانية الاستمرار، ويُحدد القرار ونطاق الدعم ومدته ومسؤوليات الطرفين باتفاق مكتوب في حال الموافقة.",
  },
  {
    question: "هل تشمل الرعاية رسوم الاستضافة أو النطاقات؟",
    answer:
      "لا. لا تشمل الرعاية تلقائيًا رسوم الاستضافة أو النطاقات أو الاشتراكات الخارجية أو التطوير المستقبلي، ويُحدد نطاق الدعم ومسؤوليات الطرفين باتفاق مكتوب في حال الموافقة.",
  },
  {
    question: "من يمكنه التقدم بطلب رعاية تقنية؟",
    answer:
      "الجمعيات والمؤسسات غير الربحية والمبادرات التعليمية والبيئية والشبابية والمشروعات المجتمعية ذات المستفيدين الواضحين. وتُراجع أهلية كل جهة وفق طبيعة نشاطها ومتطلبات بلدها والوثائق اللازمة للتعامل معها.",
  },
  {
    question: "ماذا يحدث بعد إرسال الطلب؟",
    answer:
      "يُرسل إشعار استلام يتضمن رقمًا مرجعيًا، ثم يمر الطلب بمراجعة الأهلية والتقييم الفني والتكلفة والقرار الإداري بحسب الإجراءات المعتمدة. وقد يُطلب استيضاح إضافي قبل اتخاذ القرار.",
  },
  {
    question: "هل الالتحاق ببرنامج تدريبي في الأكاديميات وعد بالتوظيف؟",
    answer:
      "لا. لا يُعد الالتحاق ببرنامج تدريبي وعدًا بالتوظيف أو التدريب العملي داخل الشركة، وتعتمد طبيعة كل فرصة على البرنامج المتاح ومتطلبات المشاركة والموارد المعتمدة.",
  },
  {
    question: "هل تمثل الحلول التقنية اعتمادًا مهنيًا لبيانات الإفصاح؟",
    answer:
      "لا. نتعامل مع متطلبات الإفصاح باعتبارها متطلبات تحددها الجهة المعنية والسوق المنظم لها، ولا تمثل الحلول التقنية بذاتها اعتمادًا مهنيًا أو تحققًا مستقلًا.",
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
              الاستدامة والمسؤولية المجتمعية
            </Reveal>
            <Reveal as="p" className={styles.heroText} delay={60}>
              ننظر في ترانسفورمكس إلى الاستدامة باعتبارها جزءًا من طريقة بناء المؤسسات وتشغيلها، وطريقة توظيف التكنولوجيا لخدمة الناس على المدى الطويل. فبالنسبة إلى مؤسسة صناعية أو تعاونية أو تعليمية، ترتبط الاستدامة بقدرتها على استخدام مواردها بوعي، وحماية استمرارية خدماتها، وفهم أثر قراراتها على العاملين والمستفيدين والمجتمع. وهذه الجوانب لا تتحقق بشعار عام، بل ببيانات قابلة للاستخدام، ومسؤوليات واضحة، وتطبيقات رقمية تتناسب مع واقع المؤسسة.
            </Reveal>
            <Reveal className={styles.heroActions} delay={120}>
              <Link href="#digital-solutions" className={`${styles.button} ${styles.heroPrimary}`}>
                استكشف حلول الاستدامة الرقمية
                <Arrow tone="dark" />
              </Link>
              <Link href="#tech-for-good" className={`${styles.button} ${styles.heroSecondary}`}>
                تعرّف على الرعاية التقنية
                <Arrow tone="light" />
              </Link>
            </Reveal>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="impact-overview-heading">
          <div className={styles.inner}>
            <Split
              id="impact-overview-heading"
              title="استدامة لها قيمة للأعمال والمجتمع"
              image={`${ICONS}/overview.jpg`}
              tall={334}
            >
              <Reveal as="p" className={styles.body} delay={60}>
                تعمل ترانسفورمكس في هذا المجال عبر ثلاثة مسارات متكاملة في الهدف ومختلفة في طبيعة العمل: تطوير ممارساتها الداخلية للاستدامة، وتقديم خدمات تقنية واستشارية للمؤسسات التي تدير مؤشرات الاستدامة والحوكمة، وإتاحة جزء من خبراتها التقنية للمبادرات التعليمية والمجتمعية وفق برامج دعم انتقائية. ويرتبط بذلك مسار تعليمي ضمن أكاديمياتنا يركز على إتاحة فرص التعلم وبناء القدرات عند اعتماد البرامج والموارد المخصصة لها.
              </Reveal>
            </Split>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="impact-paths-heading">
          <div className={styles.inner}>
            <Intro id="impact-paths-heading" title="مسارات واضحة بحسب احتياج كل جهة" />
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
              title="استدامتنا المؤسسية"
              image={`${ICONS}/institutional.png`}
              tall={830}
            >
              <Reveal as="p" className={styles.body} delay={60}>
                نبدأ الاستدامة من داخل الشركة، حيث ترتبط القرارات اليومية باستخدام الموارد، وتطوير قدرات العاملين، وحوكمة العمليات، وجودة الخدمات المقدمة للعملاء. ونعمل على تطوير منهج تدريجي لقياس هذه الجوانب بدل الإعلان عن نتائج لا نمتلك بعد بيانات مكتملة لإثباتها. ويشمل ذلك تحديد المؤشرات المناسبة لطبيعة أعمالنا، ومصادر البيانات، ومن المسؤول عن مراجعتها، وكيف يمكن استخدامها لتحسين القرارات التشغيلية.
              </Reveal>
              <Reveal as="p" className={styles.body} delay={100}>
                تنعكس هذه المقاربة على اختياراتنا التقنية أيضًا. فالأنظمة التي يسهل تشغيلها وتحديثها، والمعرفة التي يمكن نقلها بين الفرق، والانتباه لخصوصية البيانات وأمنها، كلها عناصر تساعد على بناء خدمات أكثر استمرارية وأقل اعتمادًا على المعالجات المؤقتة. ويمثل تطوير تقارير استدامة دورية مبنية على أداء فعلي هدفًا تنظيميًا نعمل على تأسيسه، لا شهادة نعلن امتلاكها أو التزامًا رقميًا نعد بتحقيقه قبل القياس.
              </Reveal>
              <Callout
                label="الإنسان والحوكمة وكفاءة التشغيل"
                text="نولي أهمية لتطوير المهارات، ووضوح الأدوار والمسؤوليات، وحوكمة البيانات، واستدامة المعرفة داخل فرق العمل، إلى جانب الممارسات المرتبطة بالاستخدام المسؤول للتكنولوجيا. ونقيّم فرص التحسين في ضوء أثرها على جودة العمل وتجربة العملاء وقدرتنا على الاستمرار، وليس بعدد المبادرات التي نعلنها."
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
              title="حلول الاستدامة الرقمية للمؤسسات"
              text="تحتاج إدارات الاستدامة والعمليات والحوكمة إلى صورة متماسكة عن أداء المؤسسة، تتجاوز الجداول المنفصلة والتقارير التي تُجمع يدويًا في نهاية كل فترة. وتساعد ترانسفورمكس المؤسسات على تنظيم بياناتها وربطها بالأنظمة القائمة، وتطوير أدوات تعرض المؤشرات بصورة يمكن مراجعتها وتحويلها إلى قرارات."
            />
            <ul className={styles.serviceList}>
              {SERVICES.map((service) => (
                <Reveal as="li" key={service.title} className={styles.service}>
                  <div className={styles.serviceBody}>
                    <h3 className={styles.serviceTitle}>{service.title}</h3>
                    <p className={styles.serviceText}>{service.text}</p>
                    <SectorButton className={styles.primaryButton}>
                      تعرّف على الخدمة
                      <Arrow tone="light" />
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
              label="نطاق الخدمة"
              text="تجمع هذه الخدمة بين فهم العمليات وتصميم نظم البيانات وتطوير التطبيقات ولوحات المتابعة. وقد يشمل نطاق المشروع التكامل مع الأنظمة المؤسسية، وتحسين إجراءات جمع البيانات والتحقق منها، وأتمتة بعض العمليات، وبناء تقارير تساعد الإدارة على مقارنة الأداء خلال فترات محددة. وتبقى مسؤولية اعتماد بيانات الإفصاح وأي مراجعة أو تأكيد مستقل وفق الجهات المختصة والتكليف المتفق عليه."
            />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="impact-sectors-heading">
          <div className={styles.inner}>
            <Intro
              id="impact-sectors-heading"
              title="القطاعات وتطبيقات الاستخدام"
              text="يمكن تكييف هذه القدرات لقطاعات مختلفة وفق اختلاف العمليات والبيانات والمتطلبات في كل قطاع. وتتحدد المخرجات مع العميل بعد فهم نطاق العمل الفعلي بدل تقديم حزمة واحدة للجميع."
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
                ناقش متطلبات الاستدامة الرقمية لمؤسستك
                <Arrow tone="light" />
              </SectorButton>
            </Reveal>
          </div>
        </section>

        <section id="tech-for-good" className={styles.section} aria-labelledby="impact-tech-heading">
          <div className={styles.inner}>
            <Split
              id="impact-tech-heading"
              title="التكنولوجيا من أجل الخير"
              image={`${ICONS}/tech-for-good.jpg`}
              tall={582}
            >
              <Reveal as="p" className={styles.body} delay={60}>
                تملك كثير من الجمعيات والمبادرات المجتمعية خبرة عميقة في خدمة المستفيدين، لكنها تحتاج إلى أدوات رقمية مناسبة لإدارة برامجها وتسهيل التواصل ومتابعة المشاركين. ويتيح برنامج «ترانسفورمكس للتكنولوجيا من أجل الخير» إطارًا لدراسة تقديم رعاية تقنية انتقائية إلى الجهات غير الربحية والمبادرات التعليمية والاجتماعية والبيئية، بما يتوافق مع طبيعة نشاطها وما تستطيع الشركة توفيره من موارد.
              </Reveal>
              <Reveal as="p" className={styles.body} delay={100}>
                لا ننظر إلى الرعاية باعتبارها تقديم موقع إلكتروني ثم انتهاء العلاقة، بل باعتبارها مساعدة الجهة على تشغيل خدمة واضحة يستفيد منها أشخاص حقيقيون. لهذا يبدأ التقييم بفهم المستفيدين، وما يحتاجه فريق المبادرة لإدارة العمل، وقدرته على استمرار تشغيل الحل بعد التسليم. وقد تكون الخطوة المناسبة موقعًا بسيطًا ونموذج تسجيل، أو نظام تعلم، أو أداة لإدارة المشاركين، أو استشارة تقنية محددة؛ وليس من الضروري أن يكون الحل الأكبر هو الأنسب.
              </Reveal>
            </Split>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="impact-options-heading">
          <div className={styles.inner}>
            <Intro
              id="impact-options-heading"
              title="أشكال الرعاية التي يمكن دراستها"
              text="يتوقف تقديم أي خيار على أهلية الجهة والموافقة على نطاق الدعم والموارد والتكاليف والمسؤوليات."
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
              label="من يمكنه التقدم؟"
              text="الجمعيات والمؤسسات غير الربحية والمبادرات التعليمية والبيئية والشبابية والمشروعات المجتمعية ذات المستفيدين الواضحين. وتُراجع أهلية كل جهة وفق طبيعة نشاطها ومتطلبات بلدها والوثائق اللازمة للتعامل معها."
            />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="impact-approach-heading">
          <div className={styles.inner}>
            <Intro
              id="impact-approach-heading"
              title="كيف نتعامل مع الطلبات؟"
              text="لا يشكل تقديم الطلب تعهدًا بالقبول، ولا تشمل الرعاية تلقائيًا رسوم الاستضافة أو النطاقات أو الاشتراكات الخارجية أو التطوير المستقبلي."
            />
            <StepsAccordion steps={STEPS} />
          </div>
        </section>

        <section id="learning" className={styles.section} aria-labelledby="impact-learning-heading">
          <div className={styles.inner}>
            <Split
              id="impact-learning-heading"
              title="التعلم وبناء القدرات"
              image={`${ICONS}/learning.png`}
              tall={460}
            >
              <Reveal as="p" className={styles.body} delay={60}>
                يصبح أثر التكنولوجيا أكثر استدامة عندما تتاح المعرفة للأشخاص القادرين على استخدامها وتطويرها. ولهذا يرتبط جانب من مساهمات ترانسفورمكس المجتمعية بأكاديمياتها ومساراتها التدريبية، حيث ندرس إتاحة مقاعد مجانية أو مدعومة في برامج مختارة للشباب والخريجين والمستفيدين الذين ترشحهم جهات شريكة. ويُبنى هذا المسار على التعلم التطبيقي والمهارات المهنية، مع الحفاظ على استقلال المحتوى التدريبي وإدارته عن برنامج الرعاية التقنية للجمعيات.
              </Reveal>
              <Reveal as="p" className={styles.body} delay={100}>
                تعتمد طبيعة كل فرصة على البرنامج المتاح، ومستوى المتقدم، ومتطلبات المشاركة والموارد المعتمدة. ولا نعلن أعدادًا أو نسبًا ثابتة قبل اعتمادها، كما لا يُعد الالتحاق ببرنامج تدريبي وعدًا بالتوظيف أو التدريب العملي داخل الشركة.
              </Reveal>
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
              label="كيف تُعرض الفرص وتُختار الطلبات؟"
              text="تُنشر كل فرصة عبر صفحة البرنامج في الأكاديمية، مع وصف المهارات والمستوى والموعد وشروط الأهلية والعدد المتاح إن كان معتمدًا. وتُراجع الطلبات على أساس ملاءمة البرنامج والاستعداد للاستفادة والمعايير المعلنة، مع وضوح المسؤولية عن القبول والتواصل."
            />
            <Reveal className={styles.centered}>
              <Link href="/academy" className={`${styles.button} ${styles.primaryButton}`}>
                تعرّف على برامج الأكاديميات وفرص الدعم المعتمدة
                <Arrow tone="light" />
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
              title="طلب الرعاية التقنية"
              text="يساعدنا هذا النموذج على فهم طبيعة المبادرة، والأشخاص الذين تخدمهم، والاحتياجات العملية لفريقها قبل تقييم مدى ملاءمة الدعم التقني. نرجو تقديم وصف واقعي للمبادرة وخدماتها، وتوضيح المرحلة الحالية وأهم ما تحتاجه لتطوير عملها."
            />
            <Reveal className={styles.formSlot} delay={80}>
              <ApplicationForm form="sponsorship" labelledBy="impact-application-heading" variant="v2" />
            </Reveal>
            <div className={styles.formSlot}>
              <Callout
                label="ماذا يحدث بعد الإرسال؟"
                text="يُرسل إشعار استلام يتضمن رقمًا مرجعيًا، ثم يمر الطلب بمراجعة الأهلية والتقييم الفني والتكلفة والقرار الإداري بحسب الإجراءات المعتمدة. وقد يُطلب استيضاح إضافي قبل اتخاذ القرار. تُستخدم البيانات لمراجعة الطلب والتواصل بشأنه وفق سياسة الخصوصية المعتمدة."
              />
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.faqSection}`} aria-labelledby="impact-faq-heading">
          <div className={styles.inner}>
            <Reveal as="h2" id="impact-faq-heading" className={styles.faqTitle}>
              الأسئلة الشائعة
            </Reveal>
            <FaqAccordion items={QUESTIONS} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
