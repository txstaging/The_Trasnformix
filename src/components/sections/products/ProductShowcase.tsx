import Image from "next/image";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/Reveal";
import { AI_SUITE_WEBSITE, PRODUCT_WEBSITES } from "@/lib/serviceNavigation";
import styles from "./ProductShowcase.module.css";

type Product = {
  id: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  text?: string;
  /** The "لمن هذه المنصة" row under the copy. */
  audience?: string;
  audienceLabel?: string;
  cta: string;
  /** Without one the pill opens the contact form; another site opens in a
      new tab. */
  href?: string;
  media: "tablet" | "agents" | "governance" | "logistics" | "marketplace" | "academy" | "reservations" | "manufacturing" | "hub" | "events" | "sports";
};

/* Figma 3817:48405 and 3817:48431 — two 548-wide columns 88 apart, a 556
   high row, the copy in one column and a 420 high blue card in the other. */
const PRODUCTS: Product[] = [
  {
    id: "cooperatives",
    title: "منصة المستثمرين للجمعيات التعاونية",
    lead: "منصة من تطوير ترانسفورمكس مخصّصة للجمعيات التعاونية.",
    text: "تخدم الجمعيات التعاونية أعضاءها وتدير أصولها وترفع تقاريرها إلى المجالس وأصحاب المصلحة.",
    audience: "للجمعيات التعاونية السعودية ومجالس إدارتها",
    cta: "قم بزيارة المنصة",
    href: PRODUCT_WEBSITES.cooperatives,
    media: "tablet",
  },
  {
    id: "governance",
    title: "منصة حوكمة الشركات المساهمة المقفلة",
    text: "حلول رقمية متخصصة لدعم مجالس الإدارة والمساهمين وإدارة الاجتماعات والقرارات والتصويت والسجلات المؤسسية.",
    audience: "لأصحاب الشركات والمؤسسات",
    cta: "قم بزيارة المنصة",
    href: PRODUCT_WEBSITES.governance,
    media: "governance",
  },
  {
    id: "logistics",
    title: "من قنوات البيع إلى المستودع. عملية مترابطة، منصة واحدة.",
    text: "تجمع DX Logistics إدارة الطلبات متعددة القنوات، والتجار، والأصناف والمجموعات، والمستودعات، والتجهيز والشحن في نظام تشغيلي واحد؛ مع متابعة دقيقة للحالات والإجراءات التي تحتاج تدخلاً.",
    audience: "مهيأة للشركات التي تدير عمليات متعددة الأطراف: شركات التنفيذ اللوجستي، التجارة الإلكترونية، مراكز التخزين والتوزيع.",
    cta: "احجز عرضًا توضيحيًا",
    href: PRODUCT_WEBSITES.logistics,
    media: "logistics",
  },
  {
    id: "marketplace",
    title: "منصة الأسواق متعددة البائعين جاهزة للإطلاق",
    text: "أطلق سوقك الإلكتروني متعدد البائعين بتحكم كامل في البائعين والعملاء والبيانات ونموذج الإيرادات، واجهة عربية كاملة، ولوحات تحكم للبائع والإدارة منذ اليوم الأول.",
    audience: "مصممة لأصحاب الأسواق في كل مرحلة: سوق متخصص في قطاع واحد، سوق إقليمي لمدينة أو دولة، أو تحويل متجر تقليدي إلى سوق.",
    cta: "ناقش مشروعك",
    media: "marketplace",
  },
  {
    id: "academy",
    title: "أكاديميتك أونلاين باسمك أنت، من النطاق حتى الشهادة",
    text: "أطلق منصة تعليمية كاملة بشعارك وألوانك وطاقاتك وتطبيقاتك، دون أي إشارة لمزود المنصة. اعرض دوراتك، اختبر متدربيك، أصدر شهاداتك، وبع اشتراكاتك من مكان واحد.",
    audience: "المدربون المستقلون، الأكاديميات، الشركات، المدارس والجامعات، مراكز التدريب، الجهات الحكومية، الجمعيات.",
    cta: "ابدأ أكاديميتك",
    media: "academy",
  },
  {
    id: "reservations",
    title: "منصة حجز أو تطبيق مصمم لطريقة عملك",
    text: "نطوّر المنصات السياحية وتطبيقات المشغلين والعملاء والمرشدين وفق رحلة الاستخدام الفعلية، مع مراعاة أدوار الموظفين والموردين والأعضاء والإدارة. نربط واجهات الحجز المباشر وبوابات المشغلين والأعضاء بالمدفوعات والأنظمة الخارجية.",
    audience: "مشغلو الأنشطة والتجارب وشركات السياحة، شركات العمرة وخدمات الزوار، المتاحف والمواقع التراثية، المرشدون والجهات ذات العضوية.",
    cta: "ناقش تطوير منصتك",
    media: "reservations",
  },
  {
    id: "manufacturing",
    title: "مصنعك كله على شاشة واحدة",
    lead: "من أمر التشغيل حتى الفاتورة",
    text: "منظومة تشغيل متكاملة للمصانع: إنتاج ومخزون ومشتريات ومبيعات وصيانة ومحاسبة على منصة واحدة، تُسلَّم باسم مصنعك وعلى نطاقك الخاص، ومعها مساعد ذكي بالعربية يقرأ بيانات مصنعك.",
    audience: "أغذية ومشروبات، غزل ونسيج، بلاستيك وتعبئة، كيماويات ودهانات، حديد وصناعات هندسية، ورق وكرتون، أدوية ومستحضرات، مواد بناء وأسمنت، أثاث وأخشاب.",
    cta: "أنشئ منصة مصنعك",
    media: "manufacturing",
  },
  {
    id: "ai-agents",
    eyebrow: "وكلاء ذكاء اصطناعي لأعمالك",
    title: "5 وكلاء ذكاء اصطناعي يساعدك في عملك",
    lead: "أدوات ذكية تساعد الشركات على التحليل، الأتمتة، خدمة العملاء، التسويق، واتخاذ قرارات أسرع.",
    text: "مجموعة من وكلاء الذكاء الاصطناعي المصممين لمساعدة شركتك على الرد، التأهيل، المتابعة، التحليل، واتخاذ قرارات أسرع.",
    cta: "تعرف على وكلاء الذكاء الاصطناعي",
    href: AI_SUITE_WEBSITE,
    media: "agents",
  },
  {
    id: "tx-hub",
    title: "TX HUB",
    text: "منصة رقمية متكاملة لإدارة ومتابعة العمليات التجارية والتشغيلية، تشمل إدارة المخازن والمخزون والطلبات والبائعين والشحن والمرتجعات والفواتير، مع توفير تقارير وتحليلات تساعد على تحسين كفاءة العمليات واتخاذ القرارات.",
    audienceLabel: "لمن هذا التطبيق",
    audience: "مديرو العمليات، ومديرو المخازن، والتجار وأصحاب العلامات التجارية، وفرق المشتريات والمخزون والشحن والفرق المالية والإدارية.",
    cta: "قم بزيارة المنصة",
    href: "https://hub-dev.bedaysolutions.com/en",
    media: "hub",
  },
  {
    id: "tx-events",
    title: "TX EVENTS",
    text: "اكتشف الفعاليات القريبة منك، واحجز تذكرتك وادخل بها من هاتفك، وتابع جدول الفعالية وتحديثاتها، وتواصل مع الحضور في مجتمعات تبقى مفتوحة بعد انتهاء الفعالية. وللجهات المنظمة لوحة تحكم لإدارة الفعالية من النشر وبيع التذاكر حتى تسجيل الدخول يوم الحدث.",
    audienceLabel: "لمن هذا التطبيق",
    audience: "للجهات التي تنظّم الفعاليات والأشخاص المهتمين بحضور المؤتمرات والمعارض والفعاليات، والجهات التي تنظّمها.",
    cta: "حمّل التطبيق",
    href: "https://events.thetransformix.com/",
    media: "events",
  },
  {
    id: "planet-sports",
    title: "أدر رياضاتك كلها من لوحة واحدة",
    text: "منشآت بلانيت ومدربوها ولاعبوها في مكان واحد، ولكل دور مساعد ذكي يرى ما يخصه فقط. صلاحية تُفرز في مكان واحد على الخادم، والمساعد يقرأ بالحدود نفسها. لا يرى المدرب إلا فريقه، ولا يرى ولي الأمر إلا أبناءه.",
    audience: "إدارة بلانيت، مدير المنشأة، المدرب، ولي الأمر، اللاعب.",
    cta: "حمّل التطبيق",
    href: "https://sport-planet.thetransformix.com/",
    media: "sports",
  },
];

/** Figma 3817:48429 — the platform dashboard on a tablet, cast off the card
    by two drop shadows. */
function TabletMedia() {
  return (
    <div className={`${styles.media} ${styles.tabletCard}`}>
      <div className={styles.tablet}>
        <div className={styles.tabletCrop}>
          <Image
            className={styles.tabletImage}
            src="/images/products/cooperatives-platform.png"
            alt="لوحة تحكم منصة المستثمرين للجمعيات التعاونية على جهاز لوحي"
            width={1536}
            height={1024}
            sizes="(max-width: 1024px) 53vw, 520px"
          />
        </div>
      </div>
    </div>
  );
}

/** Figma 3817:48433 — the five agents standing in a pair of soft arcs, with
    two rings cut off by the card's top edge. */
function AgentsMedia() {
  return (
    <div className={`${styles.media} ${styles.agentsCard}`}>
      <Image
        className={styles.agentsImage}
        src="/images/products/ai-agents.png"
        alt="خمسة وكلاء ذكاء اصطناعي في هيئة شخصيات"
        width={1000}
        height={750}
        sizes="(max-width: 760px) 100vw, (max-width: 1024px) 36vw, 520px"
      />
    </div>
  );
}

function GovernanceMedia() {
  return (
    <div className={`${styles.media} ${styles.governanceCard}`}>
      <Image
        className={styles.governanceImage}
        src="/images/p20.png"
        alt="يد تكتب بقلم على مستندات اجتماعات الشركات"
        width={2030}
        height={850}
        sizes="(max-width: 760px) 100vw, (max-width: 1024px) 36vw, 520px"
      />
    </div>
  );
}

function LogisticsMedia() {
  return (
    <div className={`${styles.media} ${styles.logisticsCard}`}>
      <Image
        className={styles.logisticsImage}
        src="/images/p21.png"
        alt="مسؤولان يراجعان الطلبات وخطة الشحن عبر مستندات ولوحة بيانات"
        width={1254}
        height={1254}
        sizes="(max-width: 760px) 100vw, (max-width: 1024px) 36vw, 520px"
      />
    </div>
  );
}

function MarketplaceMedia() {
  return (
    <div className={`${styles.media} ${styles.marketplaceCard}`}>
      <Image
        className={styles.marketplaceImage}
        src="/images/p16.jpg"
        alt="فريق يناقش إطلاق سوق إلكتروني متعدد البائعين"
        width={1600}
        height={600}
        sizes="(max-width: 760px) 100vw, (max-width: 1024px) 36vw, 520px"
      />
    </div>
  );
}

function AcademyMedia() {
  return (
    <div className={`${styles.media} ${styles.academyCard}`}>
      <Image
        className={styles.academyImage}
        src="/images/p22.png"
        alt="قبعة تخرج على حاسوب محمول وكتب تعليمية"
        width={1600}
        height={1200}
        sizes="(max-width: 760px) 100vw, (max-width: 1024px) 36vw, 520px"
      />
    </div>
  );
}

function ReservationsMedia() {
  return (
    <div className={`${styles.media} ${styles.reservationsCard}`}>
      <Image
        className={styles.reservationsImage}
        src="/images/p23.png"
        alt="استخدام تطبيق لحجز التجارب السياحية على الهاتف والحاسوب"
        width={1536}
        height={1024}
        sizes="(max-width: 760px) 100vw, (max-width: 1024px) 36vw, 520px"
      />
    </div>
  );
}

function ManufacturingMedia() {
  return (
    <div className={`${styles.media} ${styles.manufacturingCard}`}>
      <Image
        className={styles.manufacturingImage}
        src="/images/p24.png"
        alt="عامل مصنع يتابع الإنتاج والمخزون على لوحة رقمية"
        width={1536}
        height={1024}
        sizes="(max-width: 760px) 100vw, (max-width: 1024px) 36vw, 520px"
      />
    </div>
  );
}

function HubMedia() {
  return (
    <div className={`${styles.media} ${styles.hubCard}`}>
      <Image className={styles.hubImage} src="/images/p25.png" alt="واجهة منصة TX HUB لإدارة العمليات والطلبات والمخزون" width={1600} height={1200} sizes="(max-width: 760px) 100vw, (max-width: 1024px) 36vw, 520px" />
    </div>
  );
}

function EventsMedia() {
  return (
    <div className={`${styles.media} ${styles.eventsCard}`}>
      <div className={styles.eventsArt}>
        <Image
          className={styles.eventsComposition}
          src="/images/p28.png"
          alt="تصميم TX EVENTS مع هاتف يعرض التطبيق"
          width={841}
          height={623}
          sizes="(max-width: 760px) 88vw, (max-width: 1024px) 32vw, 456px"
        />
      </div>
    </div>
  );
}

function SportsMedia() {
  return (
    <div className={`${styles.media} ${styles.sportsCard}`}>
      <Image
        className={styles.sportsImage}
        src="/images/p27.png"
        alt="تطبيق بلانيت لإدارة المنشآت والفرق الرياضية"
        width={1672}
        height={941}
        sizes="(max-width: 760px) 100vw, (max-width: 1024px) 36vw, 520px"
      />
    </div>
  );
}

export function ProductShowcase() {
  return (
    <section className={styles.section} aria-labelledby="products-heading">
      <div className={styles.inner}>
        <div className={styles.head}>
          <Reveal as="h2" id="products-heading" className={styles.heading}>منتجاتنا وحلولنا الرقمية</Reveal>
          <Reveal as="p" className={styles.sectionLead} delay={100}>
            منصات ومنتجات تقنية طُوّرت لدعم العمليات التجارية والمؤسسية، مع إمكانات للتكامل والتخصيص وفق احتياجات كل قطاع.
          </Reveal>
        </div>
        {[...PRODUCTS].sort((a, b) => Number(b.id === "ai-agents") - Number(a.id === "ai-agents")).map((product, index) => (
        <section
          key={product.id}
          id={product.id}
          className={`${styles.product} ${product.id === "ai-agents" ? styles.agentsProduct : styles.cooperativesProduct} ${product.id === "governance" ? styles.governanceProduct : ""} ${product.id === "logistics" ? styles.logisticsProduct : ""} ${product.id === "marketplace" ? styles.marketplaceProduct : ""} ${product.id === "academy" ? styles.academyProduct : ""} ${product.id === "reservations" ? styles.reservationsProduct : ""} ${product.id === "manufacturing" ? styles.manufacturingProduct : ""} ${product.id === "tx-hub" ? styles.hubProduct : ""} ${product.id === "tx-events" ? styles.eventsProduct : ""} ${product.id === "planet-sports" ? styles.sportsProduct : ""} ${index % 2 === 1 ? styles.imageRight : ""}`}
        >
          <div className={styles.row}>
            <div className={styles.copy}>
              {product.eyebrow && (
                <Reveal as="p" className={styles.eyebrow}>
                  {product.eyebrow}
                </Reveal>
              )}
              <Reveal as="h2" className={styles.title} delay={80}>
                {product.title}
              </Reveal>
              {product.lead && (
                <Reveal as="p" className={styles.lead} delay={160}>
                  {product.lead}
                </Reveal>
              )}
              {product.text && (
                <Reveal as="p" className={styles.text} delay={220}>
                  {product.text}
                </Reveal>
              )}
              {product.audience && (
                <Reveal as="dl" className={styles.audience} delay={280}>
                  <dt className={styles.audienceLabel}>{product.audienceLabel ?? "لمن هذه المنصة"}</dt>
                  <dd className={styles.audienceValue}>{product.audience}</dd>
                </Reveal>
              )}
              <Reveal
                className={styles.action}
                delay={product.audience ? 340 : 280}
              >
                <PillButton href={product.href} external={product.href?.startsWith("https://")} className={styles.cta}>
                  {product.cta}
                </PillButton>
              </Reveal>
            </div>

            <Reveal className={styles.mediaSlot} delay={120}>
              {product.media === "tablet" ? <TabletMedia /> : product.media === "governance" ? <GovernanceMedia /> : product.media === "logistics" ? <LogisticsMedia /> : product.media === "marketplace" ? <MarketplaceMedia /> : product.media === "academy" ? <AcademyMedia /> : product.media === "reservations" ? <ReservationsMedia /> : product.media === "manufacturing" ? <ManufacturingMedia /> : product.media === "hub" ? <HubMedia /> : product.media === "events" ? <EventsMedia /> : product.media === "sports" ? <SportsMedia /> : <AgentsMedia />}
            </Reveal>
          </div>
        </section>
      ))}
      </div>
    </section>
  );
}
