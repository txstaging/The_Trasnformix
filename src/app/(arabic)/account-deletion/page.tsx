import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { DeleteAccountForm } from "@/components/legal/DeleteAccountForm";
import { legal, LegalParts, LegalSummary, type LegalPart } from "@/components/legal/LegalKit";
import { SectorBanner } from "@/components/sectors/SectorKit";
import { trustPage } from "@/components/trust/TrustKit";
import flow from "@/components/ui/SectionFlow.module.css";
import { APPS, LEGAL_UPDATED, PRIVACY_EMAIL, PRIVACY_HREF } from "@/lib/legal";

export const metadata: Metadata = {
  title: "حذف الحساب والبيانات | Transformix",
  description:
    "كيف تحذف حسابك في تطبيقات ترانسفورمكس (TX EVENTS وTX HUB وTRAMS وSPORT PLANET) من داخل التطبيق أو عبر نموذج الحذف، وما البيانات التي تُحذف وما قد نحتفظ به ولمدة كم.",
};

const subject = encodeURIComponent("طلب حذف الحساب");

const mail = (
  <a className={legal.link} href={`mailto:${PRIVACY_EMAIL}?subject=${subject}`} dir="ltr">
    {PRIVACY_EMAIL}
  </a>
);

const PARTS: readonly LegalPart[] = [
  {
    id: "in-app",
    title: "الحذف من داخل التطبيق",
    intro: [
      `تتيح تطبيقاتنا (${APPS.join("، ")}) حذف الحساب مباشرة:`,
      {
        steps: [
          "افتح التطبيق وسجّل الدخول إلى حسابك.",
          "اذهب إلى الإعدادات، ثم الحساب أو الملف الشخصي.",
          "اختر «حذف الحساب».",
          "أكّد الحذف. قد نطلب منك رمز تحقق أو كلمة المرور للتأكد من أنك صاحب الحساب.",
        ],
      },
      "يُغلق حسابك فورًا ولا يعود بالإمكان تسجيل الدخول إليه، ونكمل حذف بياناته خلال 30 يومًا.",
      {
        note: "حذف التطبيق من جهازك لا يحذف حسابك. وإذا كان لديك اشتراك مدفوع عبر App Store أو Google Play، فألغِه من إعدادات المتجر لإيقاف التجديد.",
      },
    ],
  },
  {
    id: "request",
    title: "الحذف من خارج التطبيق",
    intro: [
      "إذا لم يعد التطبيق مثبتًا لديك، أو لم تستطع تسجيل الدخول، أو أردت حذف بيانات محددة مع الإبقاء على حسابك، فأرسل الطلب عبر النموذج التالي. لا يلزمك تثبيت التطبيق.",
      <p key="mail">
        يمكنك أيضًا مراسلتنا من بريدك المسجّل على {mail} بعنوان «طلب حذف الحساب»، مع ذكر اسم التطبيق.
      </p>,
      {
        note: "للتأكد من أنك صاحب الحساب، سيتواصل معك فريقنا من بريد Transformix الرسمي أو عبر رقم الجوال المسجّل. لن نطلب منك كلمة المرور أبدًا.",
      },
    ],
    extra: <DeleteAccountForm />,
    tinted: true,
  },
  {
    id: "deleted",
    title: "البيانات التي تُحذف",
    intro: [
      "عند تنفيذ طلب حذف الحساب، نحذف نهائيًا من أنظمتنا:",
      {
        list: [
          "بيانات الملف الشخصي: الاسم، والبريد الإلكتروني، ورقم الجوال، والصورة.",
          "بيانات تسجيل الدخول وكلمة المرور المشفّرة.",
          "التفضيلات والإعدادات، ورموز الإشعارات ومعرّفات الجهاز المرتبطة بالحساب.",
          "المحتوى الذي أضفته، وسجل نشاطك وتسجيلاتك داخل التطبيق.",
          "مراسلاتك معنا المرتبطة بالحساب، إلا ما يلزم الاحتفاظ به مما هو مذكور أدناه.",
        ],
      },
      "وإذا طلبت حذف بيانات محددة فقط، فنحذف ما حددته ويبقى حسابك فعّالًا.",
    ],
  },
  {
    id: "retained",
    title: "ما قد نحتفظ به ولماذا",
    intro: [
      "قد نحتفظ ببعض البيانات بعد حذف الحساب، فقط عندما يلزمنا النظام أو لحماية الحقوق، ولمدة محدودة:",
    ],
    clauses: [
      {
        title: "الفواتير وسجلات المعاملات",
        blocks: [
          "سجلات المدفوعات والفواتير المرتبطة بحسابك، للمدة التي تفرضها الأنظمة الضريبية والتجارية، ثم تُحذف.",
        ],
      },
      {
        title: "منع الاحتيال والنزاعات",
        blocks: [
          "الحد الأدنى من السجلات اللازمة للتحقيق في احتيال أو إساءة استخدام، أو لتسوية نزاع قائم، حتى انتهاء الغرض منها.",
        ],
      },
      {
        title: "النسخ الاحتياطية",
        blocks: [
          "قد تبقى بياناتك في النسخ الاحتياطية المشفّرة إلى أن تُستبدل تلقائيًا خلال 90 يومًا كحد أقصى، ولا تُستخدم خلالها لأي غرض آخر.",
        ],
      },
      {
        title: "الإحصاءات مجهولة الهوية",
        blocks: [
          "أرقام مجمّعة لا تحدد هويتك، كعدد المشاركين في فعالية، قد نحتفظ بها لتحسين خدماتنا.",
        ],
      },
      {
        title: "حسابات الجهات",
        blocks: [
          "إذا أنشأت جهة عملك أو مؤسستك حسابك (في TX HUB مثلًا)، فقد تكون هي المسؤولة عن بعض بياناته. وفي هذه الحالة ننسّق الطلب معها ونبلغك بما يخصها.",
        ],
      },
    ],
  },
  {
    id: "timeline",
    title: "المدد الزمنية",
    intro: [
      {
        steps: [
          "فور إرسال النموذج: يصلك بريد تأكيد برقم مرجعي لطلبك.",
          "خلال 7 أيام عمل: نتواصل معك للتحقق من ملكية الحساب.",
          "خلال 30 يومًا من التحقق: ننفّذ الحذف ونرسل إليك تأكيدًا باكتماله.",
          "خلال 90 يومًا: تُستبدل النسخ الاحتياطية التي قد تحتوي على بياناتك.",
        ],
      },
      <p key="privacy">
        لمعرفة المزيد عن كيفية تعاملنا مع بياناتك، راجع{" "}
        <Link className={legal.link} href={PRIVACY_HREF}>سياسة الخصوصية</Link>.
      </p>,
    ],
  },
];

export default function AccountDeletionPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${trustPage}`}>
        <SectorBanner
          id="account-deletion-banner-heading"
          image="/images/trust/conduct.jpg"
          title="حذف الحساب والبيانات"
          text="احذف حسابك في تطبيقات ترانسفورمكس من داخل التطبيق، أو أرسل طلبك من هنا دون الحاجة إلى تثبيته."
          actions={[
            { label: "طلب حذف الحساب", href: "#request", tone: "inverse" },
            { label: "سياسة الخصوصية", href: PRIVACY_HREF, tone: "outlineInverse" },
          ]}
        />
        <LegalSummary
          updated={LEGAL_UPDATED.ar}
          gist={[
            "هذه الصفحة خاصة بحسابات تطبيقات ترانسفورمكس على App Store وGoogle Play وموقعها الإلكتروني. توضح كيف تحذف حسابك، وما الذي يُحذف، وما قد نحتفظ به لفترة محدودة ولماذا.",
          ]}
          parts={PARTS}
        />
        <LegalParts parts={PARTS} />
      </main>
      <Footer />
    </>
  );
}
