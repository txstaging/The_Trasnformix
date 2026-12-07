import type { Metadata } from "next";
import { academies, SectionIntro } from "@/components/academies/AcademiesKit";
import { CreativeIntro, CreativeNav, creativePage, SectorBanner } from "@/components/creative/CreativeKit";
import { RequestClosing } from "@/components/creative/redesign/RequestClosing";
import { ServiceCards } from "@/components/creative/redesign/ServiceCards";
import { StepsAccordion } from "@/components/impact/StepsAccordion";
import { EngagementGrid, JourneyCard, WhySplit } from "@/components/creative/seo/SeoParts";
import { FaqAccordion } from "@/components/impact/FaqAccordion";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { Reveal } from "@/components/ui/Reveal";
import flow from "@/components/ui/SectionFlow.module.css";
import { tajawal } from "@/lib/fonts";
import page from "./page.module.css";

const IMAGES = "/images/creative/redesign";

export const metadata: Metadata = {
  title: "تحسين الظهور في البحث والذكاء الاصطناعي ومتاجر التطبيقات | Transformix",
  description:
    "ساعد عملاءك على العثور على خدماتك، وفهم ما تقدمه، والوصول إليك عبر البحث والخرائط ومتاجر التطبيقات. نطوّر حضورك الرقمي بمحتوى واضح، وتحسينات تقنية ومدروسة، وإدارة احترافية لملف نشاطك التجاري وتقييمات العملاء.",
};

/* Figma 4852:7720 — the customer's path from a search to a visit, in order. */
const JOURNEY = [
  { icon: "/icons/creative/globe.svg", label: "يبحث عميل عن خدمة أو منتج" },
  { icon: "/icons/creative/lightbulb.svg", label: "التعرف على عرضك" },
  { icon: "/icons/academies/layers.svg", label: "مقارنته بالخيارات الأخرى" },
  { icon: "/icons/creative/calendar-check-24.svg", label: "زيارة موقعك أو التواصل أو الحجز أو الشراء" },
] as const;

/* Figma 5307:44644: seven service cards, each with its own photo and the first
   paragraph of its copy; the longer paragraphs belong to the earlier sticky
   frame and are not drawn any more. */
const SERVICE_IMAGES = ["0b90f.jpg", "65a62.jpg", "47c50.jpg", "9ad59.jpg", "390c2.jpg", "44a59.jpg", "1e14c.jpg"];

const SERVICES = [
  {
    title: "خدمات تحسين محركات البحث",
    text: [
      "نراجع بنية الموقع وصفحاته ومحتواه وعبارات البحث المرتبطة بنشاطك، ثم نحدد ما يستحق التحسين بحسب أهدافك والأسواق المستهدفة.",
      "يشمل العمل تهيئة العناوين والأوصاف، وتنظيم صفحات المنتجات والخدمات، وتطوير الروابط الداخلية، وتحسين إمكانية الزحف والفهرسة، ومراجعة الأداء وتجربة التصفح على الهاتف.",
      "نستطيع التعاون مع فريق البرمجة الداخلي أو مع مختبر هندسة البرمجيات في ترانسفورمكس لتنفيذ التعديلات التقنية التي يتطلبها المشروع.",
    ],
  },
  {
    title: "المحتوى والبحث بالذكاء الاصطناعي",
    text: [
      "عندما يستخدم العميل مساعدًا ذكيًا ليسأل عن الخيارات أو يقارن الخدمات، تصبح المعلومات الواضحة والمفيدة والمحددة جزءًا أساسيًا من حضور المؤسسة الرقمي.",
      "نعمل على تحسين تعريف الشركة وخدماتها، وتوضيح الخبرات والمخرجات والأسئلة المهمة، وتوثيق المعلومات حيثما يلزم، وتنظيم الصفحات وروابطها بصورة مفهومة للقارئ ومحركات البحث.",
      "العمل في GEO مبني على أساس جيد من SEO والمحتوى الأصلي؛ لا توجد وسيلة مضمونة لظهور موقع بعينه في إجابة أحد أنظمة الذكاء الاصطناعي، ولا يصح الادعاء بأن GEO يرفع المبيعات بنسبة ثابتة أو أنه بديل عن SEO.",
    ],
  },
  {
    title: "خرائط جوجل وملف النشاط التجاري",
    text: [
      "نساعد الأنشطة المؤهلة على إعداد ملف النشاط التجاري في جوجل أو استلام إدارته وتحديثه، بحيث يجد العملاء معلومات صحيحة عند البحث على جوجل أو خرائط جوجل. الاسم الحالي للخدمة هو Google Business Profile، وكانت تعرف سابقًا باسم Google My Business.",
      "تشمل الإدارة مراجعة بيانات الاسم والفئة والعنوان أو منطقة الخدمة والهاتف والرابط وساعات العمل، وتحديث الخدمات والمنتجات والوصف والصور والفيديوهات المسموح بها، وإضافة المنشورات والتحديثات والعروض حين تكون الميزة متاحة للنشاط.",
      "نراجع أيضًا الصور والمحتوى القديم، والملفات المكررة أو البيانات غير الدقيقة، ونتابع تحديثات النشاط والمواسم والإجازات بالتنسيق مع مسؤول العميل. تظل ملكية الملف التجاري وإدارته الأساسية لدى العميل، وتُمنح لفريقنا الصلاحيات اللازمة فقط.",
    ],
  },
  {
    title: "إدارة التقييمات والسمعة على جوجل",
    text: [
      "التقييمات ليست رقمًا نعد بتغييره، بل تعبير عن تجربة العملاء. نتابع التقييمات الجديدة والقديمة، ونصنف الشكاوى والملاحظات المتكررة، ونعد ردودًا مهنية تحترم العميل وتحمي بياناته، وننسق حل الحالات الفعلية مع فريق المؤسسة.",
      "إذا كان متوسط التقييم 3.4 من 5 مثلًا، نبدأ بتحليل أسباب الملاحظات ومراجعة التجربة التشغيلية، ثم وضع خطة لمعالجة المشكلات، وطلب تقييمات صادقة من العملاء بعد تعاملات حقيقية دون حوافز مشروطة أو انتقاء المراجعات الإيجابية فقط. وقد يتحسن المتوسط بمرور الوقت، لكن لا يمكن ضمان الوصول إلى 4.5 أو 5.0.",
      "بالنسبة إلى السب أو الإساءة أو التقييمات الوهمية أو المخالفة لسياسات جوجل، نوثق الحالة ونبلغ عنها بالطريقة الرسمية، مع متابعة قرار جوجل والطعن عندما تتاح الآلية. لا يمكن حذف تقييم صحيح لمجرد أنه سلبي، ولا نستخدم تقييمات مزيفة أو اتفاقات لإخفاء الشكاوى.",
      "يمكن إعداد تقرير دوري يتضمن عدد المراجعات، ومتوسط التقييم، ونسبة الردود، والوقت المستغرق للتعامل مع الشكاوى، والموضوعات المتكررة، والإجراءات التصحيحية التي نفذتها المؤسسة.",
    ],
  },
  {
    title: "تحسين الظهور في البحث المحلي",
    text: [
      "نراجع حضور المؤسسة في البحث المحلي والصفحات المرتبطة بالفروع والمناطق التي تخدمها فعليًا، ونتأكد من صحة معلومات الاتصال والخدمات والمواقع والتوقيتات.",
      "نعمل على تحسين البيانات والوصف والصور والمحتوى المحلي بصورة طبيعية. لا ننشئ مواقع وهمية أو صفحات جغرافية مكررة. ويتأثر الظهور المحلي بالملاءمة والمسافة والشهرة وعوامل أخرى تديرها جوجل.",
    ],
  },
  {
    title: "إعلانات خرائط جوجل",
    text: [
      "يمكن إظهار إعلانات محلية على خرائط جوجل ضمن أنواع حملات Google Ads المؤهلة، وفق إعدادات الحساب وتوفر الميزة وشروط المنصة. ويمكن ربط ملف النشاط التجاري بحساب الإعلانات واستخدام بيانات الموقع في الإعلانات.",
      "هذه خدمة إعلانية مدفوعة تختلف عن إدارة الملف التجاري وتحسين ظهوره العضوي. لذلك نحيل إدارة الميزانية والحملات المدفوعة إلى صفحة «إدارة الحملات الإعلانية والتسويق بالأداء»، مع إمكانية التنسيق بين الخدمتين عند الحاجة.",
      "لا نعد بظهور إعلان في موضع محدد على الخريطة أو بترتيب عضوي أعلى مقابل الإنفاق.",
    ],
  },
  {
    title: "تحسين ظهور التطبيقات في المتاجر",
    text: [
      "نساعد أصحاب التطبيقات على تطوير صفحاتها في Apple App Store وGoogle Play من خلال مراجعة الاسم والوصف ومصطلحات البحث والصور ولقطات الشاشة والرسائل التعريفية والترجمة المناسبة للأسواق المستهدفة.",
      "نراجع زيارات صفحة التطبيق ومعدلات التثبيت والبيانات المتاحة في لوحات المتاجر، ونقترح تحسينات قابلة للاختبار بحسب سياسات كل متجر. ولا نخلط بين تحسين ظهور التطبيق عضويًا وبين إعلانات تنزيل التطبيقات المدفوعة.",
    ],
  },
].map((service, index) => ({
  title: service.title,
  text: service.text[0],
  image: `${IMAGES}/${SERVICE_IMAGES[index]}`,
}));

/* Figma 5311:4832 (V2/Steps Accordion — SEO): 01 sits at the start edge, each
   step with its own photo. */
const STEPS = [
  {
    title: "تقييم أولي",
    text: "نفهم طبيعة نشاطك والجمهور والأسواق المستهدفة، ونراجع الموقع أو التطبيق وملفات النشاط التجاري والبيانات المتاحة.",
    image: `${IMAGES}/e6fc2.jpg`,
  },
  {
    title: "الأولويات",
    text: "نحدد التحسينات التقنية والتحريرية والمحلية ومتطلبات المحتوى أو السمعة، مع الاتفاق على المسؤوليات والصلاحيات.",
    image: `${IMAGES}/04c55.jpg`,
  },
  {
    title: "التنفيذ",
    text: "نطور المحتوى والصفحات وبيانات النشاط والصور والردود وسياسات المتابعة بحسب الخدمات المتفق عليها.",
    image: `${IMAGES}/939c6.jpg`,
  },
  {
    title: "القياس والتحسين",
    text: "نتابع ما يمكن قياسه بموثوقية، مثل الزيارات العضوية، والاستفسارات، والمكالمات، وطلبات الاتجاهات، وبيانات التقييمات، وأداء صفحات التطبيقات؛ ونراجع النتائج مع العميل.",
    image: `${IMAGES}/be6df.jpg`,
    /* The frame draws this variant at 520 with the picture over the third line
       of copy; the columns run 34px taller so the whole text reads. */
    height: 554,
    imageTop: 254,
  },
] as const;

/* Figma 5307:44716, in reading order (01 and 02 on the first row). */
const ENGAGEMENTS = [
  {
    title: "تقييم وتقرير أولي",
    text: "مراجعة حالة البحث والخرائط والملف التجاري والمحتوى وتقديم قائمة أولويات.",
    icon: "/icons/creative/chart-24.svg",
  },
  {
    title: "مشروع تحسين محدد",
    text: "تنفيذ تحديثات فنية أو تحريرية أو محلية بنطاق واضح.",
    icon: "/icons/creative/trending-24.svg",
  },
  {
    title: "إدارة شهرية",
    text: "متابعة المحتوى والملف التجاري والتقييمات والتحسينات والتقارير حسب العدد المتفق عليه من المواقع أو الفروع.",
    icon: "/icons/creative/calendar.svg",
  },
  {
    title: "خدمة إدارة السمعة",
    text: "مراقبة المراجعات والردود وتصعيد الشكاوى ومتابعة الإجراءات التصحيحية، دون ضمان حذف تقييمات أو رفع الدرجة إلى رقم محدد.",
    icon: "/icons/creative/shield-check-24.svg",
  },
] as const;

/* Only the first answer is drawn on the artboard; the others restate what the
   page's own service copy says. */
const QUESTIONS = [
  {
    question: "هل SEO يزيد المبيعات؟",
    answer:
      "قد يساعد على جذب زيارات مهتمة بما تبيعه، لكن تحويلها إلى مبيعات يعتمد أيضًا على عرضك وتجربة العميل. نحدد مؤشرات النتائج الممكن قياسها منذ البداية.",
  },
  {
    question: "هل GEO أهم من SEO؟",
    answer:
      "لا. العمل في GEO مبني على أساس جيد من SEO والمحتوى الأصلي، وليس بديلًا عنه. ولا توجد وسيلة مضمونة لظهور موقع بعينه في إجابة أحد أنظمة الذكاء الاصطناعي.",
  },
  {
    question: "هل تديرون Google My Business؟",
    answer:
      "نعم، للأنشطة المؤهلة. الاسم الحالي للخدمة هو Google Business Profile، وتظل ملكية الملف التجاري وإدارته الأساسية لدى العميل، وتُمنح لفريقنا الصلاحيات اللازمة فقط.",
  },
  {
    question: "هل تحذفون التعليقات السلبية؟",
    answer:
      "لا يمكن حذف تقييم صحيح لمجرد أنه سلبي. نتابع الملاحظات ونرد عليها بمهنية وننسق حل المشكلات، ونبلغ جوجل عن التقييمات الوهمية أو المخالفة لسياساتها.",
  },
  {
    question: "هل ترفعون التقييم من 3.4 إلى 4.5؟",
    answer:
      "لا يمكن ضمان الوصول إلى 4.5 أو 5.0. نبدأ بتحليل أسباب الملاحظات ومراجعة التجربة التشغيلية، ثم نضع خطة لمعالجة المشكلات ونطلب تقييمات صادقة من العملاء بعد تعاملات حقيقية، وقد يتحسن المتوسط بمرور الوقت.",
  },
  {
    question: "هل تشمل الخدمة إعلانات خرائط جوجل؟",
    answer:
      "إعلانات خرائط جوجل خدمة إعلانية مدفوعة تختلف عن إدارة الملف التجاري وتحسين ظهوره العضوي. نحيل إدارة الميزانية والحملات المدفوعة إلى صفحة «إدارة الحملات الإعلانية والتسويق بالأداء»، مع إمكانية التنسيق بين الخدمتين عند الحاجة.",
  },
] as const;

/** Figma 4852:7590 — تحسين الظهور في البحث والذكاء الاصطناعي ومتاجر التطبيقات. */
export default function SeoCreativePage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${creativePage} ${tajawal.variable}`}>
        <CreativeNav current="seo" />

        <SectorBanner
          id="seo-banner-heading"
          className={page.banner}
          image={`${IMAGES}/9538a.jpg`}
          title="تحسين الظهور في محركات البحث والبحث بالذكاء الاصطناعي ومتاجر التطبيقات"
          text="ساعد عملاءك على العثور على خدماتك، وفهم ما تقدمه، والوصول إليك عبر البحث والخرائط ومتاجر التطبيقات. نطوّر حضورك الرقمي بمحتوى واضح، وتحسينات تقنية ومدروسة، وإدارة احترافية لملف نشاطك التجاري وتقييمات العملاء."
          actions={[{ label: "ناقش إدارة ملف نشاطك على جوجل", tone: "inverse" }]}
        />

        <section className={`${academies.section} ${page.compact}`} aria-labelledby="seo-why-heading">
          <CreativeIntro id="seo-why-heading" title="لماذا الاستثمار في الظهور الرقمي؟" />
          <WhySplit
            lead="عندما يبحث عميل عن خدمة أو منتج، فإن ظهور مؤسستك بمعلومات واضحة وموثوقة يمنحه فرصة للتعرف على عرضك، ومقارنته بالخيارات الأخرى، ثم زيارة موقعك أو التواصل أو الحجز أو الشراء."
            text="يساعد تحسين محركات البحث على جذب زيارات مرتبطة بما يقدمه نشاطك، بينما يركز تحسين المحتوى للبحث المدعوم بالذكاء الاصطناعي على وضوح المعلومات وقابليتها للفهم والاستفادة منها في تجارب البحث الجديدة. أما البحث المحلي وخرائط جوجل فيخدمان العملاء الذين يحتاجون إلى زيارة مكان أو الاتصال أو معرفة ساعات العمل."
            journey={<JourneyCard steps={JOURNEY} />}
          />
        </section>

        <section className={`${academies.section} ${page.compact} ${page.cardsSection}`} aria-labelledby="seo-services-heading">
          <CreativeIntro id="seo-services-heading" title="خدماتنا في تحسين الظهور الرقمي" />
          <ServiceCards items={SERVICES} />
        </section>

        <section className={`${academies.section} ${page.compact}`} aria-labelledby="seo-plan-heading">
          <CreativeIntro id="seo-plan-heading" title="خطة التنفيذ والقياس" blue />
          <Reveal>
            <StepsAccordion steps={STEPS} />
          </Reveal>
        </section>

        <section className={`${academies.section} ${page.compact}`} aria-labelledby="seo-models-heading">
          <CreativeIntro id="seo-models-heading" title="نماذج التعاون" />
          <EngagementGrid items={ENGAGEMENTS} />
        </section>

        <section className={academies.section} aria-labelledby="seo-faq-heading">
          <SectionIntro id="seo-faq-heading" title="الأسئلة الشائعة" start />
          <FaqAccordion items={QUESTIONS} />
        </section>

        <section className={`${academies.section} ${page.compact}`} aria-labelledby="seo-closing-heading">
          <RequestClosing
            id="seo-closing-heading"
            formId="seo-request"
            title="طوّر حضورك الرقمي مع ترانسفورمكس"
            text="شاركنا رابط موقعك أو تطبيقك أو ملف نشاطك التجاري على جوجل، والأسواق التي تعمل بها، والتحديات التي ترغب في معالجتها. نحدد معك أولويات التنفيذ ونطاق التعاون."
          />
        </section>
      </main>
      <Footer />
    </>
  );
}
