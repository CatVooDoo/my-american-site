import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy — richcorp",
  description: "How richcorp collects, uses, and protects your information.",
};

const sections: LegalSection[] = [
  {
    title: "1. Information We Collect",
    content: (
      <>
        <h3>{"A. Personal Information Provided Directly by You"}</h3>
        <p>{"We do not require users to create accounts or register on our Site. We only collect personal information that you voluntarily provide when submitting an inquiry, interacting with our AI assistant, or scheduling a discovery call:"}</p>
        <ul>
          <li><strong>{"Contact Details:"}</strong>{" Full name, email address, and phone number."}</li>
          <li><strong>{"Business & Project Details:"}</strong>{" Company website URL, project requirements, and any other information you include in your message."}</li>
        </ul>
        <p><em>{"Note: Please do not submit sensitive personal information (such as government IDs, financial account numbers, health data, or confidential third-party data) through our contact forms or AI chat widget."}</em></p>
        <h3>{"B. Information Collected Automatically (Derivative Data)"}</h3>
        <p>{"When you access the Site, certain technical data is collected automatically by our hosting infrastructure and analytics tools:"}</p>
        <ul>
          <li><strong>{"Log and Usage Data:"}</strong>{" IP address, browser type and version, pages visited, referring URLs, time spent on pages, and interaction timestamps."}</li>
          <li><strong>{"Device Data:"}</strong>{" Device type (desktop, mobile, tablet), operating system, and screen resolution."}</li>
          <li><strong>{"Approximate Location Data:"}</strong>{" Country and city inferred from your anonymized or raw IP address."}</li>
        </ul>
      </>
    ),
  },
  {
    title: "2. How We Use Your Information & Legal Bases",
    content: (
      <>
        <p>{"We process your personal data strictly for legitimate business purposes and under recognized legal bases (including GDPR Article 6):"}</p>
        <ul>
          <li><strong>{"To Respond to Inquiries & Provide Services (Contractual Necessity):"}</strong>{" To reply to your messages, evaluate your project scope, schedule and conduct discovery calls, and deliver requested web design or AI automation services."}</li>
          <li><strong>{"To Send Administrative Communications:"}</strong>{" To send calendar invitations, booking confirmations, project proposals, or updates regarding our terms and policies."}</li>
          <li><strong>{"To Maintain Site Security & Prevent Fraud (Legitimate Interests):"}</strong>{" To protect our Site, forms, and API endpoints from spam, bots, and malicious traffic."}</li>
          <li><strong>{"To Analyze and Improve Our Site (Legitimate Interests):"}</strong>{" To understand visitor behavior, identify usage trends, and optimize Site performance and user experience."}</li>
        </ul>
        <p>{"We "}<strong>{"do not"}</strong>{" use your contact information for unsolicited mass marketing blasts, and we "}<strong>{"do not"}</strong>{" sell or share your personal information for cross-context behavioral advertising."}</p>
      </>
    ),
  },
  {
    title: "3. Third-Party Service Providers",
    content: (
      <>
        <p>{"We disclose technical and contact data only to trusted third-party service providers (\"processors\") necessary to operate our Site and communicate with you. These providers are bound by Data Processing Agreements (DPAs) and process data solely on our instructions:"}</p>
        <ul>
          <li><strong>{"Cloud Hosting, CDN & Security Providers"}</strong>{" (e.g., Cloudflare) — for website delivery, DDoS protection, and bot filtering."}</li>
          <li><strong>{"Web Analytics Services"}</strong>{" (e.g., Google Analytics 4, Microsoft Clarity) — for aggregated traffic analysis and usability insights."}</li>
          <li><strong>{"Scheduling & Communication Tools"}</strong>{" (e.g., Cal.com, Calendly, business email providers) — for booking discovery calls and sending email responses."}</li>
          <li><strong>{"AI Infrastructure Providers"}</strong>{" (e.g., third-party LLM APIs) — to process prompts entered into our on-site interactive AI assistant demo."}</li>
        </ul>
        <p>{"In the event of a merger, acquisition, or sale of business assets, user information may be transferred as part of that transaction subject to standard confidentiality protections."}</p>
      </>
    ),
  },
  {
    title: "4. Data Retention & Security",
    content: (
      <>
        <p>{"We retain personal information submitted via inquiries only for as long as necessary to fulfill the purpose for which it was collected, maintain business records, or comply with legal obligations. We implement industry-standard technical safeguards, including HTTPS encryption, DNS security protocols, and firewall protections, to protect your data against unauthorized access."}</p>
      </>
    ),
  },
  {
    title: "5. Your Privacy Rights (US, EU/UK & Canada)",
    content: (
      <>
        <p>{"Depending on your location (including residents of the European Economic Area, the UK, Switzerland, Canada, and US states such as California), you may have the right to:"}</p>
        <ul>
          <li><strong>{"Access"}</strong>{" the personal information we hold about you."}</li>
          <li><strong>{"Correct"}</strong>{" inaccurate or incomplete personal information."}</li>
          <li><strong>{"Request Deletion"}</strong>{" of your personal information."}</li>
          <li><strong>{"Restrict or Object"}</strong>{" to certain processing activities based on legitimate interests."}</li>
          <li><strong>{"Withdraw Consent"}</strong>{" at any time where processing relies on consent (such as analytics cookies)."}</li>
        </ul>
        <p>{"Because we do not sell or share personal information as defined under the California Consumer Privacy Act (CCPA/CPRA), no opt-out of sale is required. To exercise any of your privacy rights, email us at "}<strong><a href="mailto:nikitaminaev58@icloud.com">nikitaminaev58@icloud.com</a></strong>{". We will respond within 30 days."}</p>
      </>
    ),
  },
  {
    title: "6. Children's Privacy",
    content: (
      <>
        <p>{"Our Site and B2B services are intended for business professionals and individuals aged 18 and older. We do not knowingly collect personal information from anyone under the age of 18."}</p>
      </>
    ),
  },
  {
    title: "7. Updates & Contact Information",
    content: (
      <>
        <p>{"We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated \"Effective Date.\" If you have questions about this Privacy Policy or our data practices, contact us at:"}</p>
        <p><strong>{"Richcorp"}</strong></p>
        <p>{"Email: "}<strong><a href="mailto:nikitaminaev58@icloud.com">nikitaminaev58@icloud.com</a></strong></p>
        <p>{"Website: "}<strong><a href="https://richcorp.online">https://richcorp.online</a></strong></p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      subtitle={"Richcorp (\"we,\" \"our,\" or \"us\") operates the website richcorp.online (the \"Site\"), a B2B web design and AI automation studio. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our Site, interact with our AI chat assistant demo, submit a contact form, or book a consultation call."}
      effectiveDate="November 29, 2026"
      sections={sections}
    />
  );
}
