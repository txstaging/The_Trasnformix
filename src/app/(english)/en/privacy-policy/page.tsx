import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/english/components/sections/Footer";
import { Navbar } from "@/english/components/sections/Navbar";
import { legal, LegalParts, LegalSummary, type LegalPart } from "@/english/components/legal/LegalKit";
import { SectorBanner } from "@/english/components/sectors/SectorKit";
import { trustPage } from "@/english/components/trust/TrustKit";
import flow from "@/english/components/ui/SectionFlow.module.css";
import { APPS, DELETION_HREF, LEGAL_UPDATED, PRIVACY_EMAIL, PRIVACY_PHONE } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy Policy | Transformix",
  description:
    "How Transformix collects, uses and protects your personal data on its website and its apps on the App Store and Google Play, and your rights to access, correct and delete it.",
};

const DELETION = `/en${DELETION_HREF}`;

const mail = (
  <a className={legal.link} href={`mailto:${PRIVACY_EMAIL}`}>
    {PRIVACY_EMAIL}
  </a>
);

const PARTS: readonly LegalPart[] = [
  {
    id: "scope",
    title: "Who we are and what this covers",
    intro: [
      "Transformix is a technology company operating in Saudi Arabia (Jeddah) and the United Arab Emirates (Sharjah), referred to in this policy as “Transformix”, “we” or “us”.",
      "This policy explains how we collect, use, share and protect your personal data, and the rights you have over it. It applies to:",
      {
        list: [
          "Our website, thetransformix.com, and its contact, careers and partnership forms.",
          `Our apps on the App Store and Google Play: ${APPS.join(", ")}, and their related websites.`,
          "Your communications with us by email, phone or on our social media accounts.",
        ],
      },
      {
        note: "When we build and run a system or app on behalf of a client, that client is responsible for your data in it, and its own privacy policy applies. We process that data only on the client's instructions and under our contract with them.",
      },
    ],
  },
  {
    id: "data-we-collect",
    title: "Data we collect",
    intro: [
      "We collect the minimum data needed to provide the service you ask for. What we collect depends on the service you use:",
    ],
    clauses: [
      {
        title: "Data you give us on the website",
        blocks: [
          "When you fill in a contact, service, careers or partnership form: your name, email, phone number, organisation and its website, country and city, field or specialty, links to your professional profile or portfolio, your message, and anything else you choose to add.",
        ],
      },
      {
        title: "App account data",
        blocks: [
          "When you create an account in one of our apps: your name, email, mobile number, password (stored hashed, so we cannot read it), profile photo if you add one, and language and notification preferences.",
          "Depending on the app: the events or activities you register for, your bookings and orders, content you add, and your activity history in the app.",
        ],
      },
      {
        title: "Device and usage data",
        blocks: [
          "Device type and operating system, app version, device language, IP address, a push notification token to send the notifications you allow, and crash and performance logs to keep the app stable.",
        ],
      },
      {
        title: "Permissions on your device",
        blocks: [
          "Some apps may ask for the camera or photos (to upload a picture or scan a QR code) or your location (to show nearby events and services). We only access them after you allow it through your operating system, and only when you use the feature that needs it. You can withdraw a permission at any time in your device settings.",
        ],
      },
      {
        title: "Payments",
        blocks: [
          "If you pay inside an app, Apple, Google or our approved payment gateway processes your card details under their own policies. We never see or store your full card number; we keep only proof of the transaction: amount, date and status.",
        ],
      },
      {
        title: "What we don't collect",
        blocks: [
          {
            list: [
              "We do not sell or rent your personal data to anyone.",
              "We do not use your data for personalised advertising, and we do not track you across other companies' apps or websites.",
              "Our website currently uses no advertising or analytics cookies. If we add them, we will update this policy and ask for your consent where the law requires it.",
              "We do not collect sensitive data (such as health or religious data) unless a specific service requires it, and only with your explicit consent.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "how-we-use",
    title: "How we use your data",
    intro: [
      "We use your data only to:",
      {
        list: [
          "Create and run your account, sign you in and verify your identity.",
          "Provide the service you asked for: event registration, bookings, orders and other app features.",
          "Reply to your messages and requests, and review job and partnership applications.",
          "Send essential service notifications, such as verification codes, booking confirmations and security alerts.",
          "Send news or offers only if you agreed to receive them; you can unsubscribe at any time.",
          "Protect our services from fraud and abuse, and improve their performance and fix faults.",
          "Meet our legal and accounting obligations, and respond to requests from competent authorities.",
        ],
      },
    ],
  },
  {
    id: "legal-basis",
    title: "Legal basis for processing",
    intro: [
      "We process your data in line with Saudi Arabia's Personal Data Protection Law and its Implementing Regulations, the UAE Personal Data Protection Law, and other laws that apply in the countries where we offer our services. We rely on one or more of the following:",
      {
        list: [
          "Your consent, which you can withdraw at any time without affecting processing carried out before you withdrew it.",
          "Performing an agreement with you, such as providing the app you signed up for.",
          "A legal obligation we must meet, such as keeping accounting records.",
          "Our legitimate interest, where it does not override your rights, such as protecting our services from fraud.",
        ],
      },
    ],
  },
  {
    id: "sharing",
    title: "Sharing your data",
    intro: [
      "We share your data only with the following, and only as far as they need to do their part:",
      {
        list: [
          "Technology providers working for us: hosting and servers, email and SMS services, notification services (Apple Push Notification service and Firebase Cloud Messaging) and crash reporting tools. They are contractually bound to protect your data and not use it for their own purposes.",
          "Apple and Google when you download our apps or pay inside them, under their own privacy policies.",
          "The event organiser or organisation you deal with in the app, when the service requires it (such as your name when you register for an event), and after telling you.",
          "Competent government or judicial authorities, when the law requires it.",
          "A company that acquires or merges with our business, provided it protects your data under this policy.",
        ],
      },
      "Some data may be stored or processed on servers outside your country. When that happens, we apply the safeguards the applicable laws require for cross-border transfers.",
    ],
  },
  {
    id: "retention",
    title: "How long we keep data",
    intro: [
      "We keep your data only as long as it is needed for the purpose it was collected for, then delete or anonymise it:",
      {
        list: [
          "Account data: while your account is active. After a deletion request, it is deleted within 30 days of verifying the request.",
          "Contact form messages: up to 24 months after our last exchange.",
          "Job and internship applications: up to 24 months, so we can contact you about suitable roles, unless you ask us to delete them sooner.",
          "Backups: overwritten automatically within 90 days at most.",
          "Invoices and financial transaction records: for the period tax and commercial laws require.",
          "Aggregated statistics that do not identify you: may be kept to improve our services.",
        ],
      },
    ],
  },
  {
    id: "security",
    title: "Protecting your data",
    intro: [
      "We protect your data with technical and organisational measures suited to its sensitivity, including encrypted connections (HTTPS/TLS), hashed passwords, access limited to authorised staff, and regular reviews of permissions and systems.",
      "No system is completely secure. If an incident puts your data at risk, we will act on it immediately and notify you and the competent authorities as the law requires.",
    ],
  },
  {
    id: "rights",
    title: "Your rights",
    intro: ["At any time, you have the right to:"],
    clauses: [
      {
        title: "Access and get a copy",
        blocks: ["Know what data we hold about you and receive a copy in a readable format."],
      },
      {
        title: "Correction",
        blocks: ["Correct or complete your data, in your account settings or by emailing us."],
      },
      {
        title: "Deletion",
        blocks: [
          <p key="delete">
            Ask us to delete your account or some of your data, from inside the app or on the{" "}
            <Link className={legal.link} href={DELETION}>account deletion page</Link>.
          </p>,
        ],
      },
      {
        title: "Withdraw consent and object",
        blocks: [
          "Withdraw consent for processing based on it, unsubscribe from marketing messages, and object to or ask us to restrict processing where the law allows.",
        ],
      },
      {
        title: "Complain",
        blocks: [
          "If you feel your rights were not respected, please email us first so we can put it right. You may also complain to the data protection authority in your country, such as the Saudi Data & AI Authority (SDAIA) in Saudi Arabia.",
        ],
      },
    ],
    extra: (
      <p className={legal.note}>
        To use any of these rights, email us at {mail}. We will verify your identity and respond within 30 days.
      </p>
    ),
  },
  {
    id: "delete-account",
    title: "Deleting your account",
    intro: [
      "You can delete your account at any time in either of two ways:",
      {
        list: [
          "In the app: Settings → Account → Delete account.",
          <>
            Outside the app, without installing it: the{" "}
            <Link className={legal.link} href={DELETION}>account deletion request form</Link>, or email {mail} from
            your registered address.
          </>,
        ],
      },
      "Uninstalling the app does not delete your account. The account deletion page explains what is deleted, and what we may keep for a limited time and why.",
    ],
  },
  {
    id: "children",
    title: "Children's privacy",
    intro: [
      "Our services are not directed at children under 13, or under the higher age set by the law in your country. We do not knowingly collect their data without a parent's or guardian's consent. If you learn that a child has given us their data, email us and we will delete it.",
    ],
  },
  {
    id: "third-parties",
    title: "Other companies' links and services",
    intro: [
      "Our services may link to websites or services run by other companies, such as our social media accounts. This policy does not cover them; we recommend reading their privacy policies.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    intro: [
      "We may update this policy when our services or the applicable laws change, and we show the date of the last update at the top of this page. If a change is significant, we will tell you in the app or by email before it takes effect.",
    ],
  },
  {
    id: "contact",
    title: "Contact us",
    intro: [
      "For any question or request about your privacy:",
      {
        list: [
          <>Email: {mail}</>,
          <>
            Phone:{" "}
            <a className={legal.link} href={`tel:${PRIVACY_PHONE}`}>
              {PRIVACY_PHONE}
            </a>
          </>,
          "Address: Jeddah, Saudi Arabia — Sharjah, United Arab Emirates.",
        ],
      },
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Navbar variant="slim" />
      <main className={`${flow.flow} ${trustPage}`}>
        <SectorBanner
          id="privacy-banner-heading"
          image="/images/trust/compliance.jpg"
          title="Privacy Policy"
          text="Your data is a trust. Here is what we collect on our website and apps, why, how we protect it, and how you stay in control."
          actions={[
            { label: "Delete your account", href: DELETION, tone: "inverse" },
            { label: "Contact us", href: "#contact", tone: "outlineInverse" },
          ]}
        />
        <LegalSummary
          updated={LEGAL_UPDATED.en}
          gist={[
            "In short: we collect only what we need to run our services, we never sell your data or use it for personalised ads, and you can see it, correct it or delete your account at any time.",
          ]}
          parts={PARTS}
        />
        <LegalParts parts={PARTS} />
      </main>
      <Footer />
    </>
  );
}
