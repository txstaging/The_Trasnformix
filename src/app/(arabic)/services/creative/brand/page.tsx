import type { Metadata } from "next";
import Image from "next/image";
import { AcademyAction } from "@/components/academies/AcademyAction";
import { BrandDeliverables } from "@/components/creative/brand/BrandDeliverables";
import { brand, Touchpoints } from "@/components/creative/brand/BrandParts";
import { RequestSection } from "@/components/creative/redesign/RequestClosing";
import { StepsAccordion } from "@/components/impact/StepsAccordion";
import { CreativeIntro, CreativeNav, creativePage, SectorBanner } from "@/components/creative/CreativeKit";
import {
  Connected,
  InfoCards,
  SocialSection,
  social,
  type Info,
  type Linked,
} from "@/components/creative/social-media/SocialMedia";
import { FaqAccordion } from "@/components/impact/FaqAccordion";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { ServiceAction } from "@/components/services/ServiceAction";
import { Reveal } from "@/components/ui/Reveal";
import flow from "@/components/ui/SectionFlow.module.css";
import { creativeHref } from "@/lib/creativeNav";
import { tajawal } from "@/lib/fonts";
import page from "./page.module.css";

export const metadata: Metadata = {
  title: "استراتيجية العلامة التجارية والهوية | Transformix",
  description:
    "نساعد الشركات على بناء علامات تجارية تعبر عن هويتها وقيمتها، وتعزز قدرتها على التواصل مع عملائها والتميز في الأسواق التي تعمل بها. تجمع خدمات ترانسفورمكس بين أبحاث السوق والجمهور، واستراتيجية العلامة التجارية، والتصميم الإبداعي، لتطوير هويات متكاملة.",
};

const image = (name: string) => `/images/creative/brand/${name}.jpg`;
const icon = (name: string) => `/icons/creative/brand-${name}.svg`;

/* Figma 5307:45399: six service cards, each with its own photo and a short
   note; every call to action opens the contact form. */
const SERVICES = [
  {
    title: "استشارات العلامة التجارية",
    text: "نقدم استشارات متخصصة تساعد المؤسسات على تقييم علاماتها التجارية وتحديد فرص تطويرها، بالاستناد إلى طبيعة النشاط والسوق والجمهور المستهدف.",
  },
  {
    title: "استراتيجية العلامة التجارية",
    text: "نطور استراتيجيات تحدد موقع العلامة التجارية في السوق، والقيمة التي تقدمها، والجمهور الذي تخاطبه، والطريقة التي تعبر بها عن شخصيتها.",
  },
  {
    title: "تسمية العلامات التجارية",
    text: "نطور أسماء وعناصر هوية لفظية للعلامات التجارية والمنتجات والخدمات، تعكس طبيعة النشاط وتناسب الجمهور والأسواق المستهدفة.",
  },
  {
    title: "تصميم الهوية البصرية",
    text: "نصمم هويات بصرية تعكس شخصية العلامة التجارية، وتوفر لغة تصميم واضحة يمكن استخدامها في مختلف تطبيقاتها.",
  },
  {
    title: "تطوير العلامات وإعادة بناء الهوية",
    text: "نساعد المؤسسات على تطوير علاماتها التجارية الحالية بما يتناسب مع التغيرات في نشاطها أو جمهورها أو موقعها في السوق.",
  },
  {
    title: "أدلة الهوية وتطبيقاتها",
    text: "نعد أدلة تساعد المؤسسات وفرق التسويق والتصميم والشركاء على استخدام الهوية التجارية بصورة صحيحة في مختلف المواد والقنوات.",
  },
].map((item, index) => ({
  ...item,
  image: `/images/creative/brand/v2/card-${index + 1}.${index === 3 || index === 4 ? "png" : "jpg"}`,
  actionLabel: "اخبرنا عن مشروعك",
}));

/* Figma 5041:9985, in reading order (row by row from the right). */
const INDUSTRIES: readonly Info[] = [
  {
    icon: icon("ind-business"),
    title: "الشركات والمؤسسات",
    text: "تطوير الهويات المؤسسية، والعروض التجارية، والملفات التعريفية، وأدلة الهوية وتطبيقاتها في التواصل الداخلي والخارجي.",
  },
  {
    icon: icon("ind-startup"),
    title: "الشركات الناشئة والمنتجات الجديدة",
    text: "تطوير أسماء العلامات، وتحديد التموضع، وتصميم الهوية، وتجهيز المواد الأساسية لإطلاق المنتجات والخدمات.",
  },
  {
    icon: icon("ind-ecommerce"),
    title: "التجارة الإلكترونية والتجزئة",
    text: "تطوير العلامات التجارية للمتاجر والمنتجات، وتصميم العبوات والمواد التسويقية، وتطبيق الهوية على المتاجر والقنوات الرقمية.",
  },
  {
    icon: icon("ind-education"),
    title: "التعليم والتدريب",
    text: "بناء هويات المؤسسات والأكاديميات والبرامج التعليمية، وتطوير المواد التعريفية والترويجية والتصميمات المرتبطة بالتجربة التعليمية.",
  },
  {
    icon: icon("ind-industry"),
    title: "الصناعة والأعمال بين الشركات",
    text: "تطوير الهوية المؤسسية والكتالوجات والعروض التجارية والمواد التقنية، بما يدعم التعريف بالقدرات والمنتجات لدى العملاء والشركاء.",
  },
  {
    icon: icon("ind-tourism"),
    title: "السياحة والضيافة",
    text: "تطوير هويات الوجهات والمنشآت والخدمات السياحية، وتصميم المواد البصرية والتعريفية التي تعكس طبيعة التجربة والجمهور المستهدف.",
  },
];

/* Figma 5036:9939, 01 to 04 from the right. */
const STOPS = [
  { icon: icon("tp-megaphone"), title: "التعرف عليها" },
  { icon: icon("tp-globe"), title: "البحث عن خدماتها" },
  { icon: icon("tp-grid"), title: "استخدام منتجاتها" },
  { icon: icon("tp-message"), title: "التواصل مع فرقها" },
] as const;

/* Figma 5036:9975, the right card first. */
const NOTES = [
  {
    icon: icon("tp-link"),
    text: "ولهذا يمكن ربط خدمات بناء الهوية بتصميم المواقع والتطبيقات، وإنتاج المواد الإعلامية، وإدارة المحتوى والحملات التسويقية، بحيث تعكس هذه التطبيقات شخصية العلامة ورسائلها.",
  },
  {
    icon: icon("tp-users"),
    text: "ونقدم خدمات الاستراتيجية والتصميم بصورة مستقلة، أو ضمن مشروعات متكاملة تتطلب التعاون مع فرق التسويق والإنتاج الإبداعي وتجربة المستخدم.",
  },
] as const;

/* Figma 5311:6165, steps 01 to 05 from the right, each with its own photo. */
const STEPS = [
  {
    title: "البحث وفهم العلامة",
    text: "نبدأ بالتعرف على المؤسسة ونشاطها وجمهورها وأهدافها، ومراجعة العلامة الحالية إن وجدت، ودراسة العناصر التي تؤثر في موقعها التنافسي.",
    image: `/images/creative/brand/v2/step-1.jpg`,
  },
  {
    title: "بناء التوجه الاستراتيجي",
    text: "نحدد موقع العلامة ورسائلها وشخصيتها وأولويات تطويرها، ونناقش الخيارات مع أصحاب القرار قبل الانتقال إلى التصميم.",
    image: `/images/creative/brand/v2/step-2.jpg`,
  },
  {
    title: "التطوير الإبداعي",
    text: "نطور الاتجاهات البصرية واللفظية المناسبة، ونقدم نماذج توضح كيفية تطبيق العلامة عبر الاستخدامات المستهدفة.",
    image: `/images/creative/brand/v2/step-3.jpg`,
  },
  {
    title: "الاعتماد والتسليم",
    text: "نراجع المخرجات مع العميل، ونعتمد الهوية النهائية، ونجهز الملفات والأدلة والتطبيقات المتفق عليها ضمن نطاق المشروع.",
    image: `/images/creative/brand/v2/step-4.jpg`,
  },
  {
    title: "دعم التطبيق والتطوير",
    text: "يمكننا تقديم الدعم لتطبيق الهوية على القنوات الرقمية والمواد التسويقية، أو التعاون مع فرق المؤسسة وشركائها لتنفيذها.",
    image: `/images/creative/brand/v2/step-5.jpg`,
    /* The frame's fifth variant runs 543 tall, the picture at 254. */
    height: 543,
    imageTop: 254,
  },
] as const;

/* Figma 5046:10031, 01 to 08 from the top. */
const DELIVERABLES = [
  "تقرير مراجعة العلامة وتحليل السوق والمنافسين والجمهور.",
  "وثيقة استراتيجية العلامة والتموضع والرسائل الرئيسية.",
  "مقترحات التسمية والهوية اللفظية.",
  "الشعار والهوية البصرية وعناصر التصميم.",
  "دليل استخدام الهوية التجارية.",
  "قوالب العروض التقديمية والمراسلات والمواد التسويقية.",
  "تطبيقات الهوية الرقمية والمطبوعة.",
  "الملفات النهائية وملفات المصدر وفق اتفاق المشروع.",
] as const;

/* Figma 5036:9655. */
const RELATED: readonly Linked[] = [
  {
    icon: icon("rel-sparkles"),
    title: "التصميم والإنتاج الإعلامي",
    text: "تطوير المواد الإعلانية والفيديو والرسوم والمحتوى البصري.",
  },
  {
    icon: icon("rel-users"),
    title: "إدارة منصات التواصل الاجتماعي",
    text: "تطبيق الهوية والرسائل عبر المحتوى والقنوات الاجتماعية.",
  },
  {
    icon: icon("rel-book"),
    title: "التسويق بالمحتوى والعلاقات العامة الرقمية",
    text: "تطوير المحتوى المؤسسي والرسائل التسويقية والتواصل الإعلامي.",
  },
  {
    icon: icon("rel-grid"),
    title: "تصميم التجارب والواجهات الرقمية",
    text: "تطبيق الهوية على تجربة المستخدم وواجهات المواقع والتطبيقات.",
  },
  {
    icon: icon("rel-trending"),
    title: "إدارة الحملات الإعلانية والتسويق بالأداء",
    text: "توظيف العلامة التجارية ورسائلها في حملات تستهدف جماهير وأهدافًا محددة.",
  },
];

/* Figma 5036:9792: only the first answer is drawn open, so the rest have none
   in the artboard; these follow the page's own copy. */
const FAQ = [
  {
    question: "ما الفرق بين تصميم الشعار وبناء الهوية التجارية؟",
    answer:
      "الشعار عنصر من عناصر الهوية البصرية، بينما تشمل الهوية الألوان والخطوط والعناصر والتطبيقات التي تشكل المظهر العام للعلامة. أما استراتيجية العلامة التجارية فتحدد موقعها ورسائلها والقيمة التي تقدمها لجمهورها.",
  },
  {
    question: "هل يمكن تطوير الهوية الحالية دون تغيير العلامة بالكامل؟",
    answer:
      "نعم، يبدأ العمل بمراجعة عناصر العلامة الحالية وتحديد ما يمكن الاحتفاظ به وما يحتاج إلى تطوير، ثم تحديث الهوية أو الرسائل وفق الأهداف المعتمدة دون الحاجة إلى إعادة بناء العلامة كاملة.",
  },
  {
    question: "هل تشمل خدمات بناء العلامة تصميم الموقع الإلكتروني؟",
    answer:
      "يمكن ربط خدمات بناء الهوية بتصميم المواقع والتطبيقات، وتقديمها كمشروع متكامل أو كخدمات مستقلة، بحسب نطاق العمل المتفق عليه مع فريقنا.",
  },
  {
    question: "هل تقدمون خدمات العلامات التجارية للشركات الناشئة والمؤسسات القائمة؟",
    answer:
      "نعم، نعمل مع العلامات الجديدة والقائمة، سواء كان الهدف تأسيس هوية من البداية، أو تطوير علامة حالية، أو إعادة تقديمها بما يتناسب مع توجهات المؤسسة وفرص نموها.",
  },
  {
    question: "ما المدة اللازمة لتطوير هوية تجارية؟",
    answer:
      "تختلف المدة باختلاف نطاق المشروع وعدد المخرجات ومراحل المراجعة والاعتماد، ويحددها عرض العمل بعد التعرف على احتياجاتك وأهدافك.",
  },
  {
    question: "هل نحصل على ملفات التصميم الأصلية؟",
    answer:
      "نسلّم الملفات النهائية وملفات المصدر وفق اتفاق المشروع، مع تحديد المخرجات المشمولة في عرض العمل.",
  },
] as const;

/** Figma 5036:9551 — استراتيجية العلامة التجارية والهوية (desktop 1440). */
export default function BrandPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${creativePage} ${tajawal.variable} ${page.main}`}>
        <CreativeNav current="brand" />

        <SectorBanner
          id="brand-banner-heading"
          className={brand.banner}
          image="/images/creative/brand/v2/banner.png"
          focus="50% 40%"
          title="استراتيجية العلامة التجارية والهوية"
          text="نساعد الشركات على بناء علامات تجارية تعبر عن هويتها وقيمتها، وتعزز قدرتها على التواصل مع عملائها والتميز في الأسواق التي تعمل بها. تجمع خدمات ترانسفورمكس بين أبحاث السوق والجمهور، واستراتيجية العلامة التجارية، والتصميم الإبداعي، لتطوير هويات متكاملة يمكن تطبيقها عبر القنوات الرقمية والمطبوعات والمنتجات ونقاط التواصل المختلفة. ونعمل مع العلامات الجديدة والقائمة، سواء كان الهدف تأسيس هوية من البداية، أو تطوير علامة حالية، أو إعادة تقديمها بما يتناسب مع توجهات المؤسسة وفرص نموها."
          actions={[{ label: "ناقش مشروع علامتك التجارية", tone: "inverse" }]}
        />

        <section
          id="brand-capabilities"
          className={`${page.section} ${page.tight}`}
          aria-labelledby="brand-capabilities-heading"
        >
          <div className={`${page.inner} ${page.tightGap}`}>
            <Reveal className={page.intro}>
              <h2 id="brand-capabilities-heading" className={`${page.title} ${page.titleSmall}`}>
                خدماتنا في العلامة التجارية
              </h2>
            </Reveal>
            <ul className={page.cards} aria-label="خدماتنا في العلامة التجارية">
              {SERVICES.map((item) => (
                <Reveal as="li" key={item.title} className={page.card}>
                  <div className={page.cardCopy}>
                    <h3 className={page.cardTitle}>{item.title}</h3>
                    <p className={page.cardText}>{item.text}</p>
                    <ServiceAction className={page.cardAction}>
                      {item.actionLabel}
                      <Image src="/images/ecommerce/icon-arrow-light.svg" alt="" width={20} height={20} />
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

        <SocialSection labelledBy="brand-industries-heading">
          <CreativeIntro id="brand-industries-heading" title="علامات تجارية تناسب طبيعة أعمالك" />
          <InfoCards items={INDUSTRIES} columns={3} />
          <div className={social.sectionAction}>
            <AcademyAction action={{ label: "استكشف القطاعات التي نخدمها", href: "/sectors", tone: "outline" }} />
          </div>
        </SocialSection>

        <SocialSection compact labelledBy="brand-touchpoints-heading">
          <CreativeIntro id="brand-touchpoints-heading" title="هوية واحدة عبر مختلف نقاط التواصل" dark />
          <Touchpoints
            lead="تمتد العلامة التجارية إلى جميع التجارب التي يتعامل من خلالها الجمهور مع المؤسسة، بدءًا من التعرف عليها والبحث عن خدماتها، وحتى استخدام منتجاتها والتواصل مع فرقها."
            stops={STOPS}
            notes={NOTES}
            action={{ label: "استكشف خدمات التصميم والإبداع", href: creativeHref("creative"), tone: "outline" }}
          />
        </SocialSection>

        <section className={page.section} aria-labelledby="brand-approach-heading">
          <div className={page.inner}>
            <Reveal className={page.intro}>
              <h2 id="brand-approach-heading" className={`${page.title} ${page.titleDark}`}>
                كيف نطوّر علامتك التجارية؟
              </h2>
            </Reveal>
            <StepsAccordion steps={STEPS} collapsed={150} />
          </div>
        </section>

        <SocialSection band="card" labelledBy="brand-deliverables-heading">
          <CreativeIntro
            id="brand-deliverables-heading"
            title="مخرجات واضحة لكل مشروع"
            text="تختلف المخرجات باختلاف نطاق الخدمة ومرحلة العلامة التجارية، وقد تشمل:"
          />
          <Reveal>
            <BrandDeliverables
              label="مخرجات مشروع العلامة التجارية"
              items={DELIVERABLES}
              image={image("deliverables")}
              images={{ [DELIVERABLES.length - 1]: "/images/creative/brand/v2/deliverables-08.jpg" }}
              alt="فريق يراجع تقريرًا للميزانية الشهرية على حاسوب محمول حول طاولة اجتماعات"
            />
          </Reveal>
        </SocialSection>

        <SocialSection labelledBy="brand-related-heading">
          <Connected
            id="brand-related-heading"
            title="خدمات متكاملة تدعم علامتك"
            lead="يمكن أن تمتد مشروعات تطوير العلامات التجارية إلى خدمات أخرى تقدمها ترانسفورمكس، وفق أهداف المؤسسة ونطاق التعاون."
            items={RELATED}
            image={image("related")}
            alt="مطوران يراجعان شيفرة برمجية على شاشة حاسوب محمول"
            action={{ label: "استكشف خدمات الإبداع والتسويق الرقمي", href: creativeHref("overview") }}
          />
        </SocialSection>

        <section className={page.section} aria-labelledby="brand-faq-heading">
          <div className={page.inner}>
            <Reveal as="h2" id="brand-faq-heading" className={page.faqTitle}>
              الأسئلة الشائعة
            </Reveal>
            <FaqAccordion items={FAQ} />
          </div>
        </section>

        <RequestSection
          sectionId="brand-request"
          id="brand-closing-heading"
          formId="brand-request-form"
          title="لنطوّر علامتك التجارية"
          text={[
            "سواء كنت تؤسس علامة جديدة، أو تطور هوية قائمة، أو تستعد لإطلاق منتج أو دخول سوق جديد، يمكننا مساعدتك في تحديد التوجه الاستراتيجي والإبداعي المناسب لأعمالك.",
            "شاركنا طبيعة مشروعك والمرحلة التي وصلت إليها، وسنناقش معك نطاق الخدمات والمخرجات المناسبة.",
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
