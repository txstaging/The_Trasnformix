import type { Metadata } from "next";
import Image from "next/image";
import { CreativeNav, creativePage, SectorBanner } from "@/components/creative/CreativeKit";
import styles from "@/components/creative/media-buying/MediaBuying.module.css";
import { RequestSection } from "@/components/creative/redesign/RequestClosing";
import { FaqAccordion } from "@/components/impact/FaqAccordion";
import { StepsAccordion } from "@/components/impact/StepsAccordion";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { ServiceAction } from "@/components/services/ServiceAction";
import { Reveal } from "@/components/ui/Reveal";
import flow from "@/components/ui/SectionFlow.module.css";
import { tajawal } from "@/lib/fonts";
import page from "./page.module.css";

export const metadata: Metadata = {
  title: "إدارة الحملات الإعلانية والتسويق بالأداء | Transformix",
  description:
    "سواء كانت شركتك تطلق منتجًا جديدًا، أو تسعى إلى زيادة المبيعات، أو تستهدف عملاء في سوق جديد، نساعدك على اختيار المنصات المناسبة وإدارة ميزانيتك الإعلانية وفق أهداف واضحة ومؤشرات قابلة للقياس.",
};

const IMG = "/images/creative/media-buying/v2";
const ICON = "/icons/creative";

/* Figma 5307:44978, in reading order. */
const PLATFORMS = [
  {
    icon: `${ICON}/media-globe-22.svg`,
    title: "إعلانات جوجل",
    text: "إعلانات البحث للوصول إلى المهتمين بخدماتك ومنتجاتك، وحملات العرض والتسوق وفق ملاءمة النشاط وتوافر المتطلبات.",
  },
  {
    icon: `${ICON}/media-message-22.svg`,
    title: "إعلانات إنستجرام",
    text: "إعلانات الريلز والقصص والمنشورات لتعريف الجمهور بالمنتجات وتحفيز الاهتمام والطلبات.",
  },
  {
    icon: `${ICON}/media-users-22.svg`,
    title: "إعلانات فيسبوك",
    text: "حملات الوعي بالعلامة، وجذب العملاء المحتملين، والمبيعات وإعادة الاستهداف وفق إعدادات الحساب والبيانات المتاحة.",
  },
  {
    icon: `${ICON}/media-sparkles-22.svg`,
    title: "إعلانات تيك توك",
    text: "حملات الفيديو القصير للوصول إلى الجمهور المناسب بمحتوى إبداعي يتماشى مع طبيعة المنصة.",
  },
  {
    icon: `${ICON}/media-megaphone-22.svg`,
    title: "إعلانات سناب شات",
    text: "حملات مرئية للمنتجات والخدمات والأنشطة التي يناسبها جمهور سناب شات، خاصة عند استهداف شرائح محددة في الأسواق الخليجية.",
  },
  {
    icon: `${ICON}/media-briefcase-22.svg`,
    title: "إعلانات لينكدإن",
    text: "حملات موجهة للشركات وأصحاب القرار، للتعريف بالخدمات المهنية وجذب فرص التواصل التجاري.",
  },
  {
    icon: `${ICON}/media-layers-22.svg`,
    title: "إعلانات يوتيوب",
    text: "إعلانات الفيديو للتعريف بالعلامة والمنتجات وشرح الخدمات، ضمن أهداف وميزانيات محددة.",
  },
] as const;

/* Figma 5307:44964 — the seven service cards. */
const CAPABILITIES = [
  {
    title: "استراتيجية الإعلان وتخطيط الميزانية",
    image: `${IMG}/service-1.png`,
    text: "نحدد معك هدف الحملة والجمهور والسوق والميزانية، ثم نضع خطة توضح القنوات المقترحة، والرسائل الإعلانية، وتوزيع الإنفاق، ومؤشرات نجاح قابلة للمتابعة.",
  },
  {
    title: "إدارة إعلانات محركات البحث",
    image: `${IMG}/service-2.png`,
    text: "نعد الحملات على جوجل ومحركات البحث الملائمة، بما يشمل دراسة عبارات البحث، وكتابة الإعلانات، وتنظيم المجموعات الإعلانية، وإدارة الإنفاق، وقياس الاستجابة.",
  },
  {
    title: "إدارة إعلانات وسائل التواصل",
    image: `${IMG}/service-3.png`,
    text: "نجهز إعلانات إنستجرام وفيسبوك وتيك توك وسناب شات ولينكدإن وفق طبيعة جمهور كل منصة، ونختبر الرسائل والتصاميم، ونتابع الإنفاق والنتائج.",
  },
  {
    title: "حملات جذب العملاء المحتملين",
    image: `${IMG}/service-4.png`,
    text: "نطور حملات ونماذج تواصل تساعد على جذب استفسارات مرتبطة بنشاطك، مع متابعة جودة الطلبات وتكلفتها وإمكانية تحويلها إلى فرص مبيعات، وليس عددها فقط.",
  },
  {
    title: "حملات إعادة الاستهداف",
    image: `${IMG}/service-5.png`,
    text: "نواصل التواصل مع الجمهور الذي سبق أن تفاعل مع علامتك أو زار موقعك، عندما تتوافر بيانات صالحة وموافقات مناسبة، برسائل تتوافق مع مرحلة اهتمامه.",
  },
  {
    title: "تحسين الإعلانات والتحويلات",
    image: `${IMG}/service-6.png`,
    text: "نراجع الاستهداف والإعلانات والميزانيات وصفحات الوصول. نوضح ما نجح، وما يحتاج إلى تغيير، وكيف يمكن توجيه الإنفاق على أساس النتائج الفعلية.",
  },
  {
    title: "تحليلات الأداء والتقارير",
    image: `${IMG}/service-7.png`,
    text: "نقدم تقارير واضحة عن الإنفاق والوصول والطلبات والتحويلات ومؤشرات العائد عند إمكان قياسها بدقة، مع توصيات عملية للمرحلة التالية.",
  },
] as const;

/* Figma 4973:9160, in reading order (the first sits on the right). */
const GOALS = [
  {
    icon: { src: `${ICON}/media-cart.svg`, size: 26 },
    title: "زيادة المبيعات والطلبات",
    text: "حملات للمنتجات والخدمات والمتاجر الرقمية، مع قياس الطلبات والتحويلات متى توافرت بيانات التتبع المناسبة.",
  },
  {
    icon: { src: "/icons/academies/briefcase.svg", size: 26 },
    title: "استقطاب عملاء للشركات",
    text: "حملات موجهة لصناع القرار والمهتمين بالخدمات المهنية، مع التركيز على جودة الاستفسارات وفرص المتابعة.",
  },
  {
    icon: { src: `${ICON}/media-launch.svg`, size: 26 },
    title: "إطلاق علامة أو منتج",
    text: "حملات تعريف وإطلاق، واختبار الرسائل الإعلانية، وبناء حضور أولي يمكن تطويره وفق الاستجابة.",
  },
  {
    icon: { src: `${ICON}/media-globe-26.svg`, size: 26 },
    title: "التوسع في سوق جديد",
    text: "اختيار المنصات والرسائل واللغة وفق خصائص السوق، والبدء باختبارات قبل التوسع في الميزانية.",
  },
  {
    icon: { src: `${ICON}/media-calendar-check-26.svg`, size: 26 },
    title: "الترويج للفعاليات والبرامج",
    text: "حملات لدعم التسجيل والحجز والمشاركة في الفعاليات والبرامج التعليمية والمهنية.",
  },
] as const;

/* Figma 5311:5643 — each step has its own photo. */
const STEPS = [
  {
    icon: { src: `${ICON}/media-users-26.svg`, size: 26 },
    title: "الفهم والتخطيط",
    text: "نتعرف على نشاطك، وجمهورك، وميزانيتك، وحساباتك الحالية، والنتائج التي تريد قياسها.",
    image: `${IMG}/step-1.jpg`,
  },
  {
    icon: { src: `${ICON}/media-megaphone-26.svg`, size: 26 },
    title: "التجهيز والإطلاق",
    text: "نحدد القنوات والرسائل، ونعد الإعلانات والاستهداف وأدوات القياس، ونراجع جاهزية الحسابات وصفحات الوصول.",
    image: `${IMG}/step-2.jpg`,
  },
  {
    icon: { src: `${ICON}/media-trending-26.svg`, size: 26 },
    title: "المتابعة والتحسين",
    text: "نتابع الإنفاق والأداء، ونختبر التعديلات المناسبة على الرسائل والجمهور والميزانية.",
    image: `${IMG}/step-3.jpg`,
  },
  {
    icon: { src: `${ICON}/media-chart-26.svg`, size: 26 },
    title: "التقارير والقرارات",
    text: "نشاركك النتائج وما تعنيه، والإجراءات التي نُفذت، والفرص المقترحة للفترة التالية.",
    image: `${IMG}/step-4.jpg`,
  },
] as const;

/* Figma 4973:8718, in reading order (01 on the right of the first row). */
const ENGAGEMENTS = [
  {
    icon: `${ICON}/media-calendar-check-24.svg`,
    title: "حملة محددة",
    text: "تخطيط وتنفيذ ومتابعة حملة مرتبطة بهدف أو فترة زمنية محددة.",
  },
  {
    icon: `${ICON}/media-calendar-24.svg`,
    title: "إدارة شهرية",
    text: "إدارة مستمرة للحملات ومراجعة الميزانيات وتحسين الأداء والتقارير.",
  },
  {
    icon: `${ICON}/media-shield-check-24.svg`,
    title: "مراجعة الحسابات والاستشارات",
    text: "تقييم الحملات الحالية وتقديم خطة للتحسين، مع أو دون تولي التنفيذ.",
  },
  {
    icon: `${ICON}/media-layers-24.svg`,
    title: "برنامج تسويقي متكامل",
    text: "ربط إدارة الإعلان بإنتاج المحتوى والتصميم والتحليلات وفق اتفاق واضح.",
  },
] as const;

/* Figma 4973:8809. The artboard draws the first answer only; the others
   follow the page's own copy. */
const QUESTIONS = [
  {
    question: "هل تديرون إعلانات إنستجرام وفيسبوك وجوجل؟",
    answer:
      "نعم، ويمكن إدارة حملات على منصات أخرى مثل تيك توك وسناب شات ولينكدإن ويوتيوب، حسب الجمهور وأهداف المشروع وجاهزية الحسابات.",
  },
  {
    question: "هل يمكنكم العمل على حساباتي الإعلانية الحالية؟",
    answer:
      "نعم، نراجع حساباتك الإعلانية الحالية أولًا، ثم نحدد معك ما يمكن تحسينه وما يلزم إعداده، مع توضيح الصلاحيات المطلوبة وملكية الحسابات.",
  },
  {
    question: "كيف نحدد الميزانية المناسبة؟",
    answer:
      "نبدأ من هدف الحملة والجمهور والسوق والمنصات المقترحة، ثم نقترح توزيعًا للإنفاق يمكن مراجعته وتعديله وفق الأداء الفعلي بعد الإطلاق.",
  },
  {
    question: "هل تشمل الإدارة تصميم الفيديوهات والإعلانات؟",
    answer:
      "لا تُعد هذه الخدمات إضافات مشمولة تلقائيًا في إدارة الإعلانات، لكن يمكن إضافتها ضمن نطاق التعاون عند الحاجة إلى التصميم أو إنتاج الفيديو.",
  },
  {
    question: "هل تشمل الأتعاب تكلفة الإعلان؟",
    answer:
      "لا، تُحدد ميزانية الإنفاق الإعلاني منفصلة عن أتعاب الإدارة، ويُوضح ذلك في العرض التجاري مع الصلاحيات والموافقات ودورية التقارير.",
  },
  {
    question: "هل تضمنون عددًا محددًا من العملاء أو المبيعات؟",
    answer:
      "لا نعرض أرقامًا أو عوائد افتراضية. نحدد مؤشرات نجاح قابلة للقياس، ونشاركك النتائج الفعلية والتوصيات لتحسينها.",
  },
  {
    question: "كيف أتابع النتائج؟",
    answer:
      "نقدم تقارير واضحة عن الإنفاق والوصول والطلبات والتحويلات، مع شرح لما تعنيه الأرقام والإجراءات التي نُفذت والفرص المقترحة للفترة التالية.",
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
          title="إدارة الحملات الإعلانية والتسويق بالأداء"
          text={
            <>
              <p>
                <strong>حملات إعلانية بخطة واضحة، وإدارة احترافية لكل منصة.</strong>
                {" "}
                سواء كانت شركتك تطلق منتجًا جديدًا، أو تسعى إلى زيادة المبيعات، أو تستهدف عملاء في سوق جديد، نساعدك على اختيار المنصات المناسبة وإدارة ميزانيتك الإعلانية وفق أهداف واضحة ومؤشرات قابلة للقياس.
              </p>
              <p>
                تدير ترانسفورمكس الحملات المدفوعة على جوجل وإنستجرام وفيسبوك وتيك توك وسناب شات ولينكدإن ويوتيوب، بدءًا من التخطيط وتحديد الجمهور وإعداد الإعلانات، حتى متابعة النتائج وتحسين الأداء. ونجمع عند الحاجة بين إدارة الإعلانات والتصميم الإبداعي وتحليل البيانات وتجربة المستخدم.
              </p>
            </>
          }
          actions={[{ label: "ناقش حملتك الإعلانية", tone: "inverse" }]}
        />

        <section className={`${page.section} ${page.tight}`} aria-labelledby="media-capabilities-heading">
          <div className={`${page.inner} ${page.tightGap}`}>
            <Reveal className={page.intro}>
              <h2 id="media-capabilities-heading" className={page.title}>
                قدراتنا في إدارة الحملات
              </h2>
            </Reveal>
            <ul className={page.cards}>
              {CAPABILITIES.map((item) => (
                <Reveal as="li" key={item.title} className={page.card}>
                  <div className={page.cardCopy}>
                    <h3 className={page.cardTitle}>{item.title}</h3>
                    <p className={page.cardText}>{item.text}</p>
                    <ServiceAction className={page.cardAction}>
                      تعرّف على الخدمة
                      <Arrow />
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
                المنصات الإعلانية التي نعمل من خلالها
              </h2>
              <p className={page.lead}>
                لكل منصة جمهورها وطبيعة استخدامها. نحدد القنوات وفق المنتج والسوق والميزانية وهدف الحملة، وقد نوصي بمنصة واحدة أو بخطة متعددة القنوات.
              </p>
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
                حملات تناسب ما تريد تحقيقه
              </h2>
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
                كيف ندير حملتك؟
              </h2>
            </Reveal>
            <StepsAccordion steps={STEPS} />
          </div>
        </section>

        <section className={page.integrated} aria-labelledby="media-integrated-heading">
          <div className={page.inner}>
            <div className={page.split}>
              <Reveal className={page.splitCopy}>
                <h2 id="media-integrated-heading" className={page.splitTitle}>
                  الإبداع والتصميم والبيانات في خدمة إعلانك
                </h2>
                <p className={page.splitText}>
                  قد تحتاج حملتك إلى أكثر من إدارة الحسابات الإعلانية. لذلك يمكن الاستفادة من قدرات ترانسفورمكس في تصميم الإعلانات وإنتاج الفيديو، وتطوير هوية الرسائل، وتحسين صفحات الوصول، وتهيئة التحليلات، وربط طلبات العملاء بأنظمة المتابعة. تُحدد هذه الخدمات ضمن نطاق التعاون، ولا تُعد إضافات مشمولة تلقائيًا في إدارة الإعلانات.
                </p>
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
                طرق التعاون
              </h2>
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
              الأسئلة الشائعة
            </Reveal>
            <FaqAccordion items={QUESTIONS} />
          </div>
        </section>

        <RequestSection
          id="media-request-heading"
          formId={REQUEST}
          form="mediaBuying"
          title="لنخطط لحملتك القادمة"
          text="أخبرنا بطبيعة نشاطك، وما تريد تحقيقه، والمنصات التي تستخدمها، والميزانية التقريبية. سنناقش معك نطاق الإدارة والقنوات والقدرات الإبداعية التي يحتاجها مشروعك."
        />
      </main>
      <Footer />
    </>
  );
}
