import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/english/components/sections/Footer";
import { Navbar } from "@/english/components/sections/Navbar";
import { DeleteAccountForm } from "@/english/components/legal/DeleteAccountForm";
import { legal, LegalParts, LegalSummary, type LegalPart } from "@/english/components/legal/LegalKit";
import { SectorBanner } from "@/english/components/sectors/SectorKit";
import { trustPage } from "@/english/components/trust/TrustKit";
import flow from "@/english/components/ui/SectionFlow.module.css";
import { APPS, LEGAL_UPDATED, PRIVACY_EMAIL, PRIVACY_HREF } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Delete Your Account & Data | Transformix",
  description:
    "How to delete your account in the Transformix apps (TX EVENTS, TX HUB, TRAMS and SPORT PLANET) in the app or with the deletion form, what is deleted, and what we may keep and for how long.",
};

const PRIVACY = `/en${PRIVACY_HREF}`;

const mail = (
  <a
    className={legal.link}
    href={`mailto:${PRIVACY_EMAIL}?subject=${encodeURIComponent("Account deletion request")}`}
  >
    {PRIVACY_EMAIL}
  </a>
);

const PARTS: readonly LegalPart[] = [
  {
    id: "in-app",
    title: "Delete in the app",
    intro: [
      `Our apps (${APPS.join(", ")}) let you delete your account directly:`,
      {
        steps: [
          "Open the app and sign in to your account.",
          "Go to Settings, then Account or Profile.",
          "Choose “Delete account”.",
          "Confirm. We may ask for a verification code or your password to make sure the account is yours.",
        ],
      },
      "Your account is closed straight away and can no longer be signed in to, and we finish deleting its data within 30 days.",
      {
        note: "Uninstalling the app does not delete your account. If you have a paid subscription through the App Store or Google Play, cancel it in the store's settings to stop it renewing.",
      },
    ],
  },
  {
    id: "request",
    title: "Delete outside the app",
    intro: [
      "If the app is no longer installed, you can't sign in, or you want to delete specific data and keep your account, send your request with the form below. You don't need to install the app.",
      <p key="mail">
        You can also email {mail} from your registered address with the subject “Account deletion request”,
        naming the app.
      </p>,
      {
        note: "To make sure the account is yours, our team will contact you from an official Transformix email address or on your registered phone number. We will never ask for your password.",
      },
    ],
    extra: <DeleteAccountForm />,
    tinted: true,
  },
  {
    id: "deleted",
    title: "What is deleted",
    intro: [
      "When we complete an account deletion request, we permanently delete from our systems:",
      {
        list: [
          "Your profile: name, email, mobile number and photo.",
          "Your sign-in details and hashed password.",
          "Your preferences and settings, and the notification tokens and device identifiers linked to the account.",
          "Content you added, and your activity and registration history in the app.",
          "Your messages with us linked to the account, except anything we must keep as described below.",
        ],
      },
      "If you ask us to delete specific data only, we delete what you listed and your account stays active.",
    ],
  },
  {
    id: "retained",
    title: "What we may keep, and why",
    intro: [
      "We may keep some data after an account is deleted, only where the law requires it or to protect rights, and for a limited time:",
    ],
    clauses: [
      {
        title: "Invoices and transaction records",
        blocks: [
          "Payment and invoice records linked to your account, for the period tax and commercial laws require, then deleted.",
        ],
      },
      {
        title: "Fraud prevention and disputes",
        blocks: [
          "The minimum records needed to investigate fraud or abuse, or to settle an open dispute, until that purpose ends.",
        ],
      },
      {
        title: "Backups",
        blocks: [
          "Your data may remain in encrypted backups until they are overwritten automatically, within 90 days at most. It is not used for anything else in that time.",
        ],
      },
      {
        title: "Anonymous statistics",
        blocks: [
          "Aggregated figures that don't identify you, such as the number of people at an event, may be kept to improve our services.",
        ],
      },
      {
        title: "Organisation accounts",
        blocks: [
          "If your employer or organisation created your account (in TX HUB, for example), it may be responsible for some of its data. In that case we coordinate the request with it and tell you what falls under its control.",
        ],
      },
    ],
  },
  {
    id: "timeline",
    title: "Timelines",
    intro: [
      {
        steps: [
          "As soon as you send the form: you receive a confirmation email with a reference number.",
          "Within 7 business days: we contact you to verify you own the account.",
          "Within 30 days of verification: we complete the deletion and email you to confirm.",
          "Within 90 days: backups that may contain your data are overwritten.",
        ],
      },
      <p key="privacy">
        To learn more about how we handle your data, read our{" "}
        <Link className={legal.link} href={PRIVACY}>privacy policy</Link>.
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
          title="Delete Your Account & Data"
          text="Delete your Transformix app account from inside the app, or send your request here without installing it."
          actions={[
            { label: "Request deletion", href: "#request", tone: "inverse" },
            { label: "Privacy policy", href: PRIVACY, tone: "outlineInverse" },
          ]}
        />
        <LegalSummary
          updated={LEGAL_UPDATED.en}
          gist={[
            "This page covers accounts in the Transformix apps on the App Store and Google Play, and on our website. It explains how to delete your account, what is deleted, and what we may keep for a limited time and why.",
          ]}
          parts={PARTS}
        />
        <LegalParts parts={PARTS} />
      </main>
      <Footer />
    </>
  );
}
