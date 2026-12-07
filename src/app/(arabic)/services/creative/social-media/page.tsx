import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CreativeNav, creativePage, SectorBanner } from "@/components/creative/CreativeKit";
import { PlatformTabs, type PlatformTab } from "@/components/creative/social-media/PlatformTabs";
import { social } from "@/components/creative/social-media/SocialMedia";
import { RequestSection } from "@/components/creative/redesign/RequestClosing";
import v2 from "@/components/creative/social-media/SocialV2.module.css";
import { FaqAccordion } from "@/components/impact/FaqAccordion";
import { StepsAccordion } from "@/components/impact/StepsAccordion";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { ServiceAction } from "@/components/services/ServiceAction";
import { Reveal } from "@/components/ui/Reveal";
import flow from "@/components/ui/SectionFlow.module.css";
import { tajawal } from "@/lib/fonts";
import { creativeHref } from "@/lib/creativeNav";

type Info = { icon: string; title: string; text: string };
type Linked = Info;
type Model = Info & { number: string };

const IMG = "/images/creative/social-media/v2";
const icon = (name: string) => `/icons/creative/${name}.svg`;

export const metadata: Metadata = {
  title: "إدارة منصات التواصل الاجتماعي | Transformix",
  description:
    "تساعدك ترانسفورمكس على إدارة حضور علامتك التجارية عبر منصات التواصل الاجتماعي، من تطوير استراتيجية المحتوى وإنتاج المواد الإبداعية إلى النشر وإدارة التفاعل وتحليل الأداء.",
};

/* Figma 5307:45189 — the seven service cards. */
const CAPABILITIES = [
  {
    title: "استراتيجية التواصل الاجتماعي",
    text: "نساعدك على تحديد دور منصات التواصل في نشاطك التجاري، والجمهور الذي ترغب في الوصول إليه، والموضوعات التي تستحق اهتمامه.",
    image: `${IMG}/card-1.jpg`,
  },
  {
    title: "تخطيط المحتوى وإدارته",
    text: "نطور خطة محتوى تتناسب مع طبيعة نشاطك ومناسباتك التجارية والمنتجات والخدمات التي ترغب في إبرازها.",
    image: `${IMG}/card-2.png`,
  },
  {
    title: "التصميم وإنتاج المحتوى",
    text: "ننتج محتوى بصريًا وتحريريًا يناسب شخصية علامتك التجارية وطبيعة القنوات المستخدمة.",
    image: `${IMG}/card-3.png`,
  },
  {
    title: "إدارة الحسابات والنشر",
    text: "نتولى تنظيم النشر وإدارة المحتوى على حساباتك وفق خطة متفق عليها، مع الحفاظ على هوية علامتك التجارية وطريقة تواصلها مع الجمهور.",
    image: `${IMG}/card-4.png`,
  },
  {
    title: "إدارة التفاعل والمجتمع الرقمي",
    text: "تمثل التعليقات والرسائل والتفاعلات فرصة لفهم جمهورك والتواصل معه بصورة مباشرة.",
    image: `${IMG}/card-5.png`,
  },
  {
    title: "متابعة السمعة الرقمية وتحليل الجمهور",
    text: "نتابع ما يُنشر عن علامتك التجارية والموضوعات المرتبطة بنشاطك، باستخدام المعلومات المتاحة وأدوات المتابعة المناسبة.",
    image: `${IMG}/card-6.jpg`,
  },
  {
    title: "تحليل الأداء وتطوير المحتوى",
    text: "لا يقتصر تقييم المحتوى على عدد الإعجابات أو المتابعين.",
    image: `${IMG}/card-7.png`,
  },
] as const;

/* Figma 5074:10127 — the seven tabs, in reading order. */
const PLATFORMS: readonly PlatformTab[] = [
  {
    title: "إنستجرام",
    text: "المحتوى البصري والريلز والقصص.",
    icon: "/images/sustainability/icon-heart.svg",
    image: `${IMG}/platform-1.png`,
  },
  {
    title: "فيسبوك",
    text: "الصفحات والمحتوى والتفاعل المجتمعي.",
    icon: "/images/sustainability/icon-users.svg",
    image: `${IMG}/platform-2.jpg`,
  },
  {
    title: "لينكدإن",
    text: "الحضور المهني والمحتوى المؤسسي والتواصل بين الشركات.",
    icon: "/images/sustainability/icon-briefcase.svg",
    image: `${IMG}/platform-3.jpg`,
  },
  {
    title: "تيك توك",
    text: "الفيديوهات القصيرة والمحتوى الإبداعي.",
    icon: "/icons/creative/sparkles.svg",
    image: `${IMG}/platform-4.png`,
  },
  {
    title: "سناب شات",
    text: "القصص والمحتوى المرئي والتغطيات.",
    icon: "/icons/creative/social-megaphone.svg",
    image: `${IMG}/platform-5.png`,
  },
  {
    title: "إكس",
    text: "الأخبار والتحديثات والتواصل المباشر.",
    icon: "/icons/creative/social-message.svg",
    image: `${IMG}/platform-6.png`,
  },
  {
    title: "يوتيوب",
    text: "محتوى الفيديو وإدارة القنوات.",
    icon: "/images/sustainability/icon-layers.svg",
    image: `${IMG}/platform-7.png`,
  },
]

/* Figma 4977:9020. */
const INDUSTRIES: readonly Info[] = [
  {
    icon: icon("hub-sector-business"),
    title: "الشركات والمؤسسات",
    text: "محتوى يعرض الخبرات والخدمات والمشروعات والأخبار المؤسسية، ويساعد على تطوير التواصل مع العملاء والشركاء وأصحاب القرار.",
  },
  {
    icon: icon("hub-sector-ecommerce"),
    title: "التجارة الإلكترونية والتجزئة",
    text: "محتوى يقدم المنتجات والعروض وتجارب الاستخدام، ويدعم التواصل مع المتسوقين والعملاء الحاليين.",
  },
  {
    icon: icon("hub-sector-education"),
    title: "التعليم والتدريب",
    text: "محتوى للتعريف بالبرامج والدورات، ونشر المعرفة، وتغطية الأنشطة، والتواصل مع المتعلمين والجهات التعليمية.",
  },
  {
    icon: icon("hub-sector-tourism"),
    title: "السياحة والضيافة",
    text: "محتوى بصري يقدم الوجهات والتجارب والأنشطة والخدمات السياحية، ويراعي طبيعة الجمهور والمواسم.",
  },
  {
    icon: icon("hub-sector-industry"),
    title: "الصناعة والخدمات المتخصصة",
    text: "محتوى يشرح المنتجات والعمليات والقدرات الفنية، ويعرض المشروعات والتطبيقات العملية بلغة مناسبة للجمهور المهني.",
  },
  {
    icon: icon("hub-sector-community"),
    title: "المؤسسات والمبادرات المجتمعية",
    text: "محتوى للتوعية، وتغطية الفعاليات، وإبراز المبادرات والأنشطة والإنجازات، وتطوير التواصل مع المستفيدين والأعضاء والشركاء.",
  },
];

/* Figma 5311:5867 — each step has its own photo. */
const STEPS = [
  {
    title: "فهم علامتك التجارية",
    text: "نتعرف على نشاطك وجمهورك وأهدافك وحساباتك الحالية، ونراجع المحتوى المنشور وفرص تطويره.",
    image: `${IMG}/step-1.jpg`,
  },
  {
    title: "التخطيط والإنتاج",
    text: "نضع استراتيجية المحتوى والتقويم التحريري، ونجهز النصوص والتصاميم والمواد المطلوبة وفق أولوياتك.",
    image: `${IMG}/step-2.jpg`,
  },
  {
    title: "المراجعة والنشر",
    text: "نقدم المحتوى للاعتماد، ثم ننشره وفق المواعيد المتفق عليها، مع تنظيم التفاعل والمتابعة حسب نطاق العمل.",
    image: `${IMG}/step-3.jpg`,
  },
  {
    title: "التحليل والتطوير",
    text: "نراجع النتائج معك، ونوضح أداء المحتوى، ونستخدم البيانات والملاحظات لتحسين الخطة التالية.",
    image: `${IMG}/step-4.jpg`,
  },
] as const;

/* Figma 4984:9733. */
const CONNECTED: readonly Linked[] = [
  {
    icon: icon("social-layers-20"),
    title: "استراتيجية العلامة التجارية والهوية",
    text: "لتطوير شخصية العلامة ورسائلها وأسلوبها البصري.",
  },
  {
    icon: icon("social-sparkles-20"),
    title: "التصميم والإنتاج الإعلامي",
    text: "لإنتاج الفيديو والرسوم والمواد الإبداعية المتخصصة.",
  },
  {
    icon: icon("social-book-20"),
    title: "التسويق بالمحتوى والعلاقات العامة الرقمية",
    text: "لتطوير المحتوى المؤسسي والتغطيات والأخبار والرسائل التسويقية.",
  },
  {
    icon: icon("social-trending-20"),
    title: "إدارة الحملات الإعلانية والتسويق بالأداء",
    text: "خدمة مستقلة للحملات المدفوعة، يمكن إضافتها إلى خطة إدارة حساباتك عند الحاجة.",
  },
  {
    icon: icon("social-chart-20"),
    title: "أتمتة التسويق وتحليل البيانات",
    text: "لتنظيم المتابعة وقياس النتائج وربط البيانات بالأنظمة المناسبة.",
  },
];

/* Figma 4977:9099, cards 01 to 04. */
const MODELS: readonly Model[] = [
  {
    number: "01",
    icon: icon("social-calendar-24"),
    title: "إدارة شهرية للحسابات",
    text: "خدمة مستمرة تشمل التخطيط والمحتوى والنشر والمتابعة والتقارير، وفق عدد الحسابات والمخرجات المتفق عليها.",
  },
  {
    number: "02",
    icon: icon("social-shield-check-24"),
    title: "استراتيجية ومراجعة الحسابات",
    text: "تقييم الحضور الحالي وتطوير استراتيجية المحتوى والقنوات، مع تقديم خطة يستطيع فريقك تنفيذها داخليًا.",
  },
  {
    number: "03",
    icon: icon("social-sparkles-24"),
    title: "إنتاج المحتوى فقط",
    text: "إنتاج النصوص والتصاميم والفيديوهات المطلوبة، وتسليمها لفريقك لاستخدامها عبر حساباته.",
  },
  {
    number: "04",
    icon: icon("social-layers-24"),
    title: "إدارة تسويقية متكاملة",
    text: "الجمع بين إدارة الحسابات وخدمات المحتوى والإنتاج الإعلامي والخدمات التسويقية المكملة، ضمن نطاق عمل مشترك.",
  },
];

/* Figma 4977:9190. */
const FAQ = [
  {
    question: "هل يمكنكم إدارة حساباتنا الحالية؟",
    answer: "نعم، يمكننا مراجعة حساباتك الحالية وإدارتها باستخدام الصلاحيات المناسبة، مع احتفاظ مؤسستك بملكية الحسابات.",
  },
  {
    question: "هل يجب أن نتواجد على جميع المنصات؟",
    answer: "لا. يعتمد اختيار المنصات على جمهورك وأهدافك والموارد المتاحة لإدارة المحتوى والتفاعل بصورة مناسبة.",
  },
  {
    question: "هل تشمل الخدمة التصاميم والفيديوهات؟",
    answer: "يمكن تضمين التصميم وإنتاج المحتوى ضمن الخدمة، مع تحديد نوع المخرجات وعددها في عرض العمل.",
  },
  {
    question: "هل تتولون الرد على الرسائل والتعليقات؟",
    answer: "يمكن تضمين إدارة التفاعل والردود، مع الاتفاق على ساعات المتابعة وأنواع الاستفسارات التي يتولاها فريقنا وآلية تحويل الطلبات إلى فريقك.",
  },
  {
    question: "هل يمكننا مراجعة المحتوى قبل النشر؟",
    answer: "نعم، نحدد آلية للمراجعة والاعتماد تتناسب مع طريقة عمل مؤسستك.",
  },
  {
    question: "هل تشمل إدارة الحسابات الإعلانات المدفوعة؟",
    answer: "إدارة الإعلانات المدفوعة خدمة مستقلة يمكن إضافتها إلى نطاق التعاون، مع تحديد ميزانيتها وأتعاب إدارتها بصورة منفصلة.",
  },
  {
    question: "كيف يتم قياس نجاح إدارة الحسابات؟",
    answer: "نحدد مؤشرات مناسبة لأهدافك، ونتابع النتائج باستخدام بيانات المنصات وأدوات القياس المتاحة، مع تقديم تقارير وتوصيات دورية.",
  },
] as const;


/** The V2 button's arrow: white on blue, dark on an outline. */
function Arrow({ dark = false }: { dark?: boolean }) {
  return (
    <Image
      src={dark ? "/images/ecommerce/icon-arrow-dark.svg" : "/images/ecommerce/icon-arrow-light.svg"}
      alt=""
      width={20}
      height={20}
    />
  );
}

/** Figma 5307:45184 — إدارة منصات التواصل الاجتماعي (desktop 1440). */
export default function SocialMediaPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${creativePage} ${tajawal.variable} ${v2.main}`}>
        <CreativeNav current="social" />

        <SectorBanner
          id="social-banner-heading"
          className={social.banner}
          image={`${IMG}/banner.png`}
          focus="50% 0%"
          title="إدارة منصات التواصل الاجتماعي"
          text={
            <p>
              <strong>محتوى يعكس علامتك التجارية، وتواصل يبني علاقتك بجمهورك.</strong>
              {" "}
              تساعدك ترانسفورمكس على إدارة حضور علامتك التجارية عبر منصات التواصل الاجتماعي، من تطوير استراتيجية المحتوى وإنتاج المواد الإبداعية إلى النشر وإدارة التفاعل وتحليل الأداء. سواء كنت تطلق علامة جديدة، أو ترغب في تطوير حساباتك الحالية، أو تحتاج إلى فريق يدير التواصل مع جمهورك، نقدم خدمات تتناسب مع طبيعة أعمالك وأهدافك التسويقية. نجمع بين التخطيط والتحرير والتصميم وفهم سلوك الجمهور، لتقديم محتوى يعبر عن علامتك التجارية ويمنح عملاءك أسبابًا حقيقية للمتابعة والتفاعل.
            </p>
          }
          actions={[{ label: "ناقش إدارة حساباتك", tone: "inverse" }]}
        />

        <section className={`${v2.section} ${v2.tight}`} aria-labelledby="social-capabilities-heading">
          <div className={`${v2.inner} ${v2.tightGap}`}>
            <Reveal className={v2.intro}>
              <h2 id="social-capabilities-heading" className={v2.title}>
                خدمات إدارة منصات التواصل الاجتماعي
              </h2>
            </Reveal>
            <ul className={v2.cards}>
              {CAPABILITIES.map((item) => (
                <Reveal as="li" key={item.title} className={v2.card}>
                  <div className={v2.cardCopy}>
                    <h3 className={v2.cardTitle}>{item.title}</h3>
                    <p className={v2.cardText}>{item.text}</p>
                    <ServiceAction className={v2.cardAction}>
                      تعرّف على الخدمة
                      <Arrow />
                    </ServiceAction>
                  </div>
                  <div className={v2.cardMedia}>
                    <Image className={v2.cover} src={item.image} alt="" fill sizes="(max-width: 1024px) 100vw, 600px" />
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className={v2.section} aria-labelledby="social-platforms-heading">
          <div className={v2.inner}>
            <Reveal className={v2.intro}>
              <h2 id="social-platforms-heading" className={v2.title}>
                المنصات التي نديرها
              </h2>
              <p className={v2.lead}>نساعدك على إدارة حساباتك على المنصات التي تناسب جمهورك وطبيعة نشاطك.</p>
            </Reveal>
            <Reveal delay={80}>
              <PlatformTabs items={PLATFORMS} />
            </Reveal>
          </div>
        </section>

        <section className={`${v2.section} ${v2.industries}`} aria-labelledby="social-industries-heading">
          <div className={v2.inner}>
            <Reveal className={v2.intro}>
              <h2 id="social-industries-heading" className={v2.title}>
                محتوى يناسب طبيعة أعمالك
              </h2>
            </Reveal>
            <ul className={v2.sectors}>
              {INDUSTRIES.map((item, index) => (
                <Reveal as="li" key={item.title} className={v2.sector} delay={(index % 3) * 80}>
                  <span className={v2.tileIcon}>
                    <Image src={item.icon} alt="" width={26} height={26} />
                  </span>
                  <h3 className={v2.sectorTitle}>{item.title}</h3>
                  <p className={v2.sectorText}>{item.text}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal className={v2.afterCards}>
              <Link href="/sectors" className={v2.outlineAction}>
                استكشف القطاعات التي نخدمها
                <Arrow dark />
              </Link>
            </Reveal>
          </div>
        </section>

        <section className={`${v2.section} ${v2.tight}`} aria-labelledby="social-approach-heading">
          <div className={v2.inner}>
            <Reveal className={v2.intro}>
              <h2 id="social-approach-heading" className={`${v2.title} ${v2.titleBlue}`}>
                كيف نعمل معك؟
              </h2>
            </Reveal>
            <StepsAccordion steps={STEPS} />
          </div>
        </section>

        <section className={`${v2.section} ${v2.tight}`} aria-labelledby="social-connected-heading">
          <div className={v2.inner}>
            <div className={v2.split}>
              <Reveal className={v2.splitCopy}>
                <h2 id="social-connected-heading" className={v2.splitTitle}>
                  خدمات إبداعية وتسويقية متكاملة
                </h2>
                <p className={v2.splitText}>
                  يمكن أن تتكامل إدارة حسابات التواصل الاجتماعي مع خدمات أخرى تقدمها ترانسفورمكس، وفق احتياجات مشروعك.
                </p>
                <ul className={v2.linked}>
                  {CONNECTED.map((item) => (
                    <li key={item.title} className={v2.linkedItem}>
                      <span className={v2.linkedIcon}>
                        <Image src={item.icon} alt="" width={20} height={20} />
                      </span>
                      <div className={v2.linkedCopy}>
                        <h3 className={v2.linkedTitle}>{item.title}</h3>
                        <p className={v2.linkedText}>{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <Link href={creativeHref("overview")} className={v2.primaryAction}>
                  استكشف خدمات الإبداع والتسويق الرقمي
                  <Arrow />
                </Link>
              </Reveal>
              <Reveal className={v2.splitMedia} delay={80}>
                <Image className={v2.cover} src={`${IMG}/connected.png`} alt="" fill sizes="(max-width: 1024px) 90vw, 540px" />
              </Reveal>
            </div>
          </div>
        </section>

        <section className={`${v2.section} ${v2.tight}`} aria-labelledby="social-models-heading">
          <div className={v2.inner}>
            <Reveal className={v2.intro}>
              <h2 id="social-models-heading" className={v2.title}>
                نماذج التعاون
              </h2>
            </Reveal>
            <ul className={v2.engagements}>
              {MODELS.map((item, index) => (
                <Reveal as="li" key={item.title} className={v2.engagement} delay={(index % 2) * 80}>
                  <div className={v2.engagementHead}>
                    <span className={v2.engagementIcon}>
                      <Image src={item.icon} alt="" width={22} height={22} />
                    </span>
                    <h3 className={v2.engagementTitle}>{item.title}</h3>
                  </div>
                  <p className={v2.engagementText}>{item.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className={v2.section} aria-labelledby="social-faq-heading">
          <div className={v2.inner}>
            <Reveal as="h2" id="social-faq-heading" className={v2.faqTitle}>
              الأسئلة الشائعة
            </Reveal>
            <FaqAccordion items={FAQ} />
          </div>
        </section>

        <RequestSection
          id="social-closing-heading"
          formId="social-request"
          title="طوّر حضور علامتك التجارية"
          text={[
            "سواء كنت تبدأ حضورك على منصات التواصل الاجتماعي، أو تطور حسابات قائمة، أو تحتاج إلى فريق متخصص في إدارة المحتوى والتواصل مع الجمهور، نساعدك على تحديد الخدمات المناسبة لأعمالك.",
            "شاركنا حساباتك الحالية وأهدافك، لنتعرف على احتياجاتك ونناقش نطاق التعاون المناسب.",
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
