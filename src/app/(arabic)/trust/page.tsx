import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { SectorBanner, sectorPage } from "@/components/sectors/SectorKit";
import { trustPage } from "@/components/trust/TrustKit";
import { TRUST_NAV, trustHref } from "@/lib/trustNav";
import flow from "@/components/ui/SectionFlow.module.css";
import styles from "@/components/trust/TrustOverview.module.css";

export const metadata: Metadata = {
  title: "الثقة والحوكمة والمسؤولية المؤسسية | Transformix",
  description:
    "التشريعات المحلية أولًا، وأفضل الممارسات العالمية دائمًا. تعرّف على مبادئ Transformix الأخلاقية ومدونة السلوك ومنهج الامتثال التنظيمي.",
};

const RESOURCE_DESCRIPTIONS = [
  "التكنولوجيا المسؤولة، واختيار المشروعات، والأمانة المهنية والمساءلة.",
  "مسؤوليات العاملين والإدارة، والتعامل المهني مع العملاء والشركاء.",
  "متطلبات محلية وقطاعية، ومعايير دولية، وإدارة الامتثال في المشروعات.",
];

const RESOURCE_ACTIONS = ["استكشف المبادئ", "اطّلع على المدونة", "استكشف المنهج"];

const COMPLIANCE_ITEMS = [
  {
    title: "الامتثال المحلي",
    description: "تحديد المتطلبات المحلية ذات الصلة وآثارها والترتيبات الإضافية اللازمة.",
  },
  {
    title: "المتطلبات القطاعية",
    description: "ضوابط تتناسب مع القطاع وحساسية العمليات والمعلومات.",
  },
  {
    title: "المعايير الدولية",
    description: "مبادئ ISO/IEC 27001، مع التمييز بين تطبيق المبادئ والحصول على الشهادات.",
  },
  {
    title: "إدارة امتثال المشروعات",
    description: "المتطلبات والمسؤوليات والتوثيق ومراجعة التغييرات.",
  },
];

const RESPONSIBILITY_ITEMS = [
  {
    title: "العاملين والإدارة",
    description: "الالتزام بالأنظمة والسياسات، وسرية المعلومات وصلاحيات الوصول، والاستخدام المهني للتكنولوجيا والذكاء الاصطناعي.",
  },
  {
    title: "الشركاء والموردين",
    description: "اختيار الشركاء وتأهيلهم، وتحديد الأدوار والمسؤوليات، ومتابعة الأداء وجودة الخدمات.",
  },
];

const ROADMAP_ITEMS = [
  { title: "الاستدامة", description: "ضمن الخريطة المستقبلية." },
  { title: "الذكاء الاصطناعي المسؤول", description: "ضمن الخريطة المستقبلية." },
  { title: "الأمن", description: "ضمن الخريطة المستقبلية." },
  { title: "سيادة البيانات", description: "ضمن الخريطة المستقبلية." },
  {
    title: "مركز ضمان العملاء",
    description: "ضمن خريطة القسم المستقبلية؛ لا يمثل خدمة منشورة أو اعتمادًا حاصلًا.",
  },
];

export default function TrustOverviewPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${sectorPage} ${trustPage}`}>
        <SectorBanner
          id="trust-overview-heading"
          className={styles.banner}
          image="/images/p19.png"
          title="الثقة والحوكمة والمسؤولية المؤسسية"
          text="التشريعات المحلية أولًا. وأفضل الممارسات العالمية دائمًا. مسؤوليات مهنية واضحة، وممارسات تتناسب مع طبيعة المشروعات وأسواقها. اطّلع على مبادئنا الأخلاقية، ومدونة السلوك، ومنهج التعامل مع المتطلبات التنظيمية والمعايير الدولية."
          actions={[
            { label: "استكشف مبادئنا", href: "#resources", tone: "inverse" },
            { label: "تواصل معنا", opens: "contact", tone: "outlineInverse" },
          ]}
        />

        <section id="resources" className={styles.resources} aria-labelledby="resources-heading">
          <div className={styles.resourceLayout}>
            <header className={styles.resourcesHeading}>
              <span className={styles.sectionNumber} aria-hidden="true">01</span>
              <h2 id="resources-heading">ثلاث وجهات لفهم مسؤوليتنا</h2>
            </header>
            <div className={styles.resourceContent}>
              <p className={styles.resourcesIntro}>
                المبادئ التي توجّه اختياراتنا، والسلوك الذي ينظّم عملنا، والمتطلبات التي نراعيها في مشروعاتنا.
              </p>
              <ol className={styles.resourceList}>
                {TRUST_NAV.map((resource, index) => (
                  <li className={styles.resourceItem} key={resource.slug}>
                    <h3>
                      <span className={styles.itemNumber}>{`1.${index + 1}`}</span>
                      <span>{resource.label}</span>
                    </h3>
                    <p>{RESOURCE_DESCRIPTIONS[index]}</p>
                    <Link className={styles.readMore} href={trustHref(resource.slug)}>
                      {RESOURCE_ACTIONS[index]} <span aria-hidden="true">←</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className={`${styles.resources} ${styles.principle}`} aria-labelledby="integrity-heading">
          <div className={styles.resourceLayout}>
            <header className={styles.resourcesHeading}>
              <span className={styles.sectionNumber} aria-hidden="true">02</span>
              <h2 id="integrity-heading">النزاهة في القرارات. المسؤولية في الممارسة.</h2>
            </header>
            <div className={styles.resourceContent}>
              <p className={styles.resourcesIntro}>
                تبدأ المسؤولية الأخلاقية من القرارات التي تُتخذ بشأن التكنولوجيا قبل تطويرها أو تشغيلها؛ من اختيار المشروعات إلى احترام القيم والمعتقدات، وإتاحة اختيارات مدروسة للعميل ضمن الحدود القانونية والأمنية.
              </p>
            </div>
          </div>
        </section>

        <section className={`${styles.resources} ${styles.standards}`} aria-labelledby="standards-heading">
          <div className={styles.resourceLayout}>
            <header className={styles.resourcesHeading}>
              <span className={styles.sectionNumber} aria-hidden="true">03</span>
              <h2 id="standards-heading">التشريعات المحلية أولًا. وأفضل الممارسات العالمية دائمًا.</h2>
            </header>
            <div className={styles.resourceContent}>
              <p className={styles.resourcesIntro}>
                تختلف المتطلبات التنظيمية بحسب الدولة والقطاع وطبيعة البيانات والخدمات، وقد تؤثر في البنية التقنية والاستضافة وصلاحيات الوصول والتكامل والتشغيل والدعم.
              </p>
              <ol className={styles.resourceList}>
                {COMPLIANCE_ITEMS.map((item, index) => (
                  <li className={`${styles.resourceItem} ${styles.standardItem}`} key={item.title}>
                    <h3>
                      <span className={styles.itemNumber}>{`3.${index + 1}`}</span>
                      <span>{item.title}</span>
                    </h3>
                    <p>{item.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className={`${styles.resources} ${styles.responsibility}`} aria-labelledby="responsibility-heading">
          <div className={styles.resourceLayout}>
            <header className={styles.resourcesHeading}>
              <span className={styles.sectionNumber} aria-hidden="true">04</span>
              <h2 id="responsibility-heading">مسؤولية مهنية تراعي بيئة العمل المحلية</h2>
            </header>
            <div className={styles.resourceContent}>
              <p className={styles.resourcesIntro}>
                نعمل في أسواق متنوعة؛ ونراعي القيم الثقافية والمهنية وطبيعة المشروعات، مع احترام متبادل ومعايير مهنية عادلة. وضوح في الأدوار. احترام في التعامل.
              </p>
              <ol className={styles.resourceList}>
                {RESPONSIBILITY_ITEMS.map((item, index) => (
                  <li className={`${styles.resourceItem} ${styles.responsibilityItem}`} key={item.title}>
                    <h3>
                      <span className={styles.itemNumber}>{`4.${index + 1}`}</span>
                      <span>{item.title}</span>
                    </h3>
                    <p>{item.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className={`${styles.resources} ${styles.roadmap}`} aria-labelledby="roadmap-heading">
          <div className={styles.resourceLayout}>
            <header className={styles.resourcesHeading}>
              <span className={styles.sectionNumber} aria-hidden="true">05</span>
              <h2 id="roadmap-heading">نطور إطار المسؤولية خطوة بخطوة</h2>
            </header>
            <div className={styles.resourceContent}>
              <p className={styles.resourcesIntro}>الموضوعات التالية ضمن خريطة القسم المستقبلية.</p>
              <ol className={styles.resourceList}>
                {ROADMAP_ITEMS.map((item, index) => (
                  <li className={`${styles.resourceItem} ${styles.roadmapItem}`} key={item.title}>
                    <h3>
                      <span className={styles.itemNumber}>{`5.${index + 1}`}</span>
                      <span>{item.title}</span>
                    </h3>
                    <p>{item.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
