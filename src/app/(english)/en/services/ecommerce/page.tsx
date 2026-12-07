import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/english/components/sections/Footer";
import { Navbar } from "@/english/components/sections/Navbar";
import { SectorButton } from "@/english/components/sections/sectors/SectorButton";
import { ServiceRequestForm } from "@/english/components/services/ServiceRequestForm";
import { Reveal } from "@/english/components/ui/Reveal";
import flow from "@/english/components/ui/SectionFlow.module.css";
import { StepsAccordion } from "@/english/components/impact/StepsAccordion";
import styles from "@/app/(english)/en/services/ecommerce/page.module.css";

export const metadata: Metadata = {
  title: "E-commerce & Multi-Vendor Marketplaces | Transformix",
  description:
    "We build online stores and multi-vendor digital marketplaces that bring sales, product management, orders and payments together on one platform.",
};

/* Figma 5287:24711 — five full-width service cards. */
const SERVICES = [
  {
    image: "/images/ecommerce/service-stores-v3.jpg",
    title: "Online store development",
    text: "Online stores covering product display, category management, the shopping cart, checkout and order tracking.",
  },
  {
    image: "/images/ecommerce/service-marketplaces-v3.jpg",
    title: "Multi-vendor marketplace platforms",
    text: "Platforms that bring many merchants together, with dashboards to manage stores, products, orders, permissions and commissions to fit the platform's model.",
  },
  {
    image: "/images/ecommerce/service-orders-v3.png",
    title: "Order & payment management",
    text: "Organising the order cycle from purchase to fulfilment, and connecting payment gateways and transaction services.",
  },
  {
    image: "/images/ecommerce/service-shipping-v3.png",
    title: "Shipping & logistics",
    text: "Integrations with shipping and delivery services, order status tracking, and organised packing and handover.",
  },
  {
    image: "/images/ecommerce/service-integrations-v3.png",
    title: "Commerce system integration",
    text: "Connecting the platform to inventory, accounting and ERP systems to cut duplicate data and improve operational tracking.",
  },
];

/* The single-brand store sits at the right, the marketplace at the left. */
const MODELS = [
  {
    icon: "/images/ecommerce/icon-cart.svg",
    tag: "One company · unified management",
    title: "An online store for your brand",
    text: "Sell your company's products through an experience that carries your identity.",
    points: [
      "Your own product catalogue and categories",
      "Central inventory and order management",
      "A buying and checkout journey that suits your customers",
    ],
  },
  {
    icon: "/images/ecommerce/icon-building.svg",
    tag: "Many merchants · one platform",
    title: "A marketplace for many sellers",
    text: "Connect customers with a range of merchants in your marketplace.",
    points: [
      "A separate space for each merchant and their products",
      "Permissions and commissions that follow the platform's model",
      "Unified tracking of store performance and orders",
    ],
    divided: true,
  },
];

/* 01 sits at the right, each step with its own photo
   (Figma 5225:14332 — V2/Steps Accordion — E-commerce). */
const STEPS = [
  { title: "We understand your business model", text: "We define your customers, products and operating needs.", image: "/images/ecommerce/step-1.jpg" },
  { title: "We design the buying experience", text: "We map the customer journey and platform management.", image: "/images/ecommerce/step-2.jpg" },
  { title: "We build and connect the systems", text: "We build the solution and test payments, shipping and integrations.", image: "/images/ecommerce/step-3.jpg" },
  { title: "We launch and keep improving", text: "We onboard your team and pursue opportunities to improve and grow.", image: "/images/ecommerce/step-4.jpg" },
];

/** The artboard's arrow-forward icon: dark on the white button, white on blue. */
function ArrowIcon({ dark = false }: { dark?: boolean }) {
  return (
    <Image
      className={styles.buttonIcon}
      src={dark ? "/images/ecommerce/icon-arrow-dark.svg" : "/images/ecommerce/icon-arrow-light.svg"}
      alt=""
      width={20}
      height={20}
    />
  );
}

/** /services/ecommerce (Figma 5287:24711) — e-commerce stores and multi-vendor
    marketplaces. The page's own navbar and footer are the site's. */
export default function EcommercePage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${styles.main}`}>
        <section className={styles.hero} aria-labelledby="ecommerce-heading">
          <div className={styles.heroMedia} aria-hidden="true">
            <Image
              className={styles.heroImage}
              src="/images/ecommerce/banner-v3.png"
              alt=""
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className={styles.heroCopy}>
            <Reveal as="h1" id="ecommerce-heading" className={styles.heroTitle}>
              {" Integrated e-commerce platforms "}</Reveal>
            <Reveal as="p" className={styles.heroText} delay={60}>
              {" We build online stores and multi-vendor digital marketplaces that bring sales, product management, orders and payments together on one platform. "}</Reveal>
            <Reveal className={styles.heroActions} delay={120}>
              <SectorButton href="#services" tone="light" className={styles.heroButton}>
                {" Explore E-commerce Solutions "}<ArrowIcon dark />
              </SectorButton>
            </Reveal>
          </div>
        </section>

        <section id="services" className={styles.services} aria-labelledby="ecommerce-services-heading">
          <div className={styles.inner}>
            <Reveal as="h2" id="ecommerce-services-heading" className={styles.title}>
              {" Everything your business needs, on one platform "}</Reveal>
            <Reveal as="p" className={styles.subtitle} delay={60}>
              {/* The frame reads "صمم الحلول" (no leading ن); kept as drawn. */}
              {" We design solutions around the business model, whether a store for a single company or a marketplace with a number of merchants, with attention to the customer experience and ease of managing operations. "}</Reveal>
            <ul className={styles.serviceGrid}>
              {SERVICES.map((service) => (
                <Reveal as="li" key={service.title} className={styles.service}>
                  <div className={styles.serviceBody}>
                    <h3 className={styles.serviceTitle}>{service.title}</h3>
                    <p className={styles.serviceText}>{service.text}</p>
                    <SectorButton className={styles.serviceButton}>
                      {" Learn about the service "}<ArrowIcon />
                    </SectorButton>
                  </div>
                  <div className={styles.serviceMedia}>
                    <Image
                      className={styles.serviceImage}
                      src={service.image}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 90vw, 600px"
                    />
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.models} aria-labelledby="ecommerce-models-heading">
          <div className={styles.inner}>
            <Reveal as="h2" id="ecommerce-models-heading" className={styles.title}>
              {" Which model fits your business? "}</Reveal>
            <Reveal as="p" className={styles.subtitle} delay={60}>
              {" We start from how you work, then build the platform that supports it. "}</Reveal>
            <ul className={styles.modelGrid}>
              {MODELS.map((model, index) => (
                <Reveal as="li" key={model.title} className={styles.model} delay={index * 90}>
                  <div className={styles.modelHead}>
                    <span className={styles.modelIcon}>
                      <Image src={model.icon} alt="" width={26} height={26} />
                    </span>
                    <p className={styles.modelTag}>{model.tag}</p>
                  </div>
                  <h3 className={styles.modelTitle}>{model.title}</h3>
                  <p className={styles.modelText}>{model.text}</p>
                  <hr className={`${styles.modelDivider} ${model.divided ? styles.modelDividerShown : ""}`} />
                  <ul className={styles.modelPoints}>
                    {model.points.map((point) => (
                      <li key={point}>
                        <Image src="/images/ecommerce/icon-check.svg" alt="" width={26} height={26} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.process} aria-labelledby="ecommerce-process-heading">
          <div className={styles.processInner}>
            <Reveal as="h2" id="ecommerce-process-heading" className={styles.title}>
              {" From idea to launch "}</Reveal>
            <Reveal as="p" className={styles.subtitle} delay={60}>
              {" Clear steps to build a platform that fits how you operate today and supports your growth tomorrow. "}</Reveal>
            <div className={styles.accordionCard}>
              <StepsAccordion steps={STEPS} />
            </div>
          </div>
        </section>

        <section className={styles.cta} aria-labelledby="ecommerce-cta-heading">
          <div className={styles.ctaCard}>
            <Reveal className={styles.ctaCopy}>
              <h2 id="ecommerce-cta-heading" className={styles.ctaTitle}>
                {" Solutions that fit your business model "}</h2>
              <p className={styles.ctaText}>
                {" Whether you're launching a new store or building a multi-vendor marketplace, we develop the platform around your operating and growth needs. "}</p>
            </Reveal>
            <Reveal className={styles.ctaForm} delay={80}>
              <ServiceRequestForm id="ecommerce-request" title={"Request details"} form="ecommerce" path="business" />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
