import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy — richcorp",
  description: "Information about how richcorp uses cookies and similar technologies.",
};

const sections: LegalSection[] = [
  {
    title: "1. What Are Cookies?",
    content: (
      <>
        <p>{"Cookies are small text files stored on your browser or device when you visit a website. They help websites function securely, remember basic preferences, and provide aggregated insights into how visitors interact with pages."}</p>
      </>
    ),
  },
  {
    title: "2. Categories of Cookies We Use",
    content: (
      <>
        <p>{"We keep tracking to a minimum and use only the following categories of cookies:"}</p>
        <h3>{"A. Strictly Necessary & Security Cookies"}</h3>
        <p>{"These cookies are essential for the Site to load reliably and remain protected against automated abuse and malicious traffic. They do not store personally identifiable information and cannot be switched off in our systems."}</p>
        <ul>
          <li><strong>{"Cloudflare Security & Performance Cookies"}</strong>{" (e.g., "}<code>{"__cf_bm"}</code>{", "}<code>{"cf_clearance"}</code>{"): Used to distinguish legitimate human visitors from bots, mitigate DDoS attacks, and ensure fast page delivery."}</li>
        </ul>
        <h3>{"B. Functional Cookies"}</h3>
        <p>{"These cookies enable interactive features that you explicitly choose to use on the Site."}</p>
        <ul>
          <li><strong>{"Call Scheduling Widget"}</strong>{" (e.g., Cal.com / Calendly): Used to detect your local time zone accurately and preserve your selected time slot while booking a discovery call."}</li>
        </ul>
        <h3>{"C. Analytics & Performance Cookies"}</h3>
        <p>{"Subject to your consent where required by law (such as in the EU/UK), we use analytics tools to measure traffic and improve Site usability."}</p>
        <ul>
          <li><strong>{"Google Analytics 4 & Microsoft Clarity"}</strong>{" (e.g., "}<code>{"_ga"}</code>{", "}<code>{"_clck"}</code>{", "}<code>{"_clsk"}</code>{"): Collect aggregated, pseudonymous statistics on page views, session duration, device types, and scroll/click interactions."}</li>
        </ul>
        <p>{"We "}<strong>{"do not"}</strong>{" use third-party advertising, retargeting, or social media tracking pixels on this Site."}</p>
      </>
    ),
  },
  {
    title: "3. How to Manage or Disable Cookies",
    content: (
      <>
        <p>{"You have full control over cookies and can manage them in the following ways:"}</p>
        <ul>
          <li><strong>{"Cookie Consent Banner:"}</strong>{" Visitors from regions requiring prior consent (such as the EEA and UK) can accept or decline non-essential analytics cookies directly via our on-site cookie banner."}</li>
          <li><strong>{"Browser Settings:"}</strong>{" You can block, delete, or restrict cookies through your browser settings (Chrome, Safari, Firefox, Edge). Note that blocking strictly necessary security cookies may affect Site functionality or form submissions."}</li>
          <li><strong>{"Analytics Opt-Out:"}</strong>{" You can opt out of Google Analytics across all websites by installing the official Google Analytics Opt-out Browser Add-on."}</li>
        </ul>
      </>
    ),
  },
  {
    title: "4. Updates & Contact",
    content: (
      <>
        <p>{"We may update this Cookie Policy as we add or change tools on our Site. If you have any questions about our use of cookies, please contact us at "}<strong><a href="mailto:nikitaminaev58@icloud.com">nikitaminaev58@icloud.com</a></strong>{"."}</p>
      </>
    ),
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      subtitle={"This Cookie Policy explains how Richcorp (\"we,\" \"our,\" or \"us\") uses cookies and similar tracking technologies when you visit https://richcorp.online (the \"Site\")."}
      effectiveDate="November 29, 2026"
      sections={sections}
    />
  );
}
