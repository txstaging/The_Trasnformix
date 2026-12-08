import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { PillButton } from "@/components/ui/PillButton";
import { ProductShowcase } from "@/components/sections/products/ProductShowcase";
import flow from "@/components/ui/SectionFlow.module.css";
import { tajawal } from "@/lib/fonts";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "المنتجات | Transformix",
  description:
    "نطوّر في Transformix منتجات وحلولًا رقمية تجمع بين التقنية وفهم الأعمال، من المنصات المتخصصة إلى حلول الذكاء الاصطناعي، بهدف تبسيط العمليات، تحسين التجربة ودعم النمو.",
};

/** Figma 3817:42120 — the products page. */
export default function ProductsPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${tajawal.variable}`}>
        <section className={styles.hero}>
          <Image
            className={styles.heroImage}
            src="/images/p5.png"
            alt=""
            fill
            priority
            sizes="100vw"
          />
          <div className={styles.heroOverlay} aria-hidden="true" />
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <h1>منتجات رقمية بنيناها لتحديات أعمال حقيقية</h1>
              <p>
                نطوّر في Transformix منتجات وحلولًا رقمية تجمع بين التقنية وفهم الأعمال، من المنصات المتخصصة إلى حلول الذكاء الاصطناعي، بهدف تبسيط العمليات، تحسين التجربة ودعم النمو.
              </p>
              <div className={styles.heroActions}>
                <PillButton variant="inverse" className={styles.heroCta}>احجز استشارة الان</PillButton>
              </div>
            </div>
          </div>
        </section>
        <ProductShowcase />
      </main>
      <Footer />
    </>
  );
}
