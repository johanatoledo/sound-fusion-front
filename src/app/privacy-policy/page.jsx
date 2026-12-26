
import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Sound Fusion Entertainment",
  description:
    "Learn how Sound Fusion Entertainment collects, uses, stores and protects personal information when you visit our website or request event services.",
  alternates: {
  canonical: "/privacy-policy", 
  },
};

const EFFECTIVE_DATE = "December 25, 2026";

const SECTIONS = [
  {
    id: "information-we-collect",
    title: "1. Information We Collect",
    intro:
      "We collect information that you voluntarily provide when you contact us, request information, ask for a quote, or book our sound, DJ, lighting, and event production services.",
    list: [
      "Contact information: your name, email address, phone number, and other details you choose to provide.",
      "Event information: event type, date, venue, event location, estimated guest count, requested services, budget, and scheduling preferences.",
      "Messages and communications: information contained in contact forms, emails, phone calls, and other communications with Sound Fusion Entertainment.",
      "Booking and transaction information: service agreements, invoices, payment status, and records necessary to manage your booking. Payment card information is handled by the applicable payment provider when one is used.",
      "Technical information: IP address, browser type, device information, pages visited, access dates, and server or security logs generated when you use our website.",
    ],
    after: [
      "Please do not submit sensitive personal information through our contact forms unless we specifically request it and explain why it is necessary.",
    ],
  },
  {
    id: "how-we-use",
    title: "2. How We Use Your Information",
    intro:
      "We use the information we collect for legitimate business purposes, including:",
    list: [
      "Responding to inquiries and communicating with prospective clients.",
      "Preparing service proposals, estimates, and event arrangements.",
      "Planning and providing live sound, DJ entertainment, wedding, lighting, and event production services.",
      "Coordinating event details with clients, venues, planners, technicians, and other authorized participants.",
      "Managing bookings, invoices, payments, customer support, and business records.",
      "Maintaining website functionality, preventing spam, detecting suspicious activity, and protecting our systems.",
      "Meeting applicable legal, tax, accounting, and regulatory obligations.",
      "Sending promotional communications where permitted by law and, when required, with your consent.",
    ],
  },
  {
    id: "sharing-information",
    title: "3. How We Share Your Information",
    intro:
      "We do not sell your personal information. We may share information only when reasonably necessary for the purposes described in this policy.",
    list: [
      "Website hosting and infrastructure providers that help operate, maintain, and secure our website.",
      "Email delivery providers, including Resend, to transmit contact form submissions and business communications to us.",
      "Security and rate-limiting providers, including Upstash , to help prevent spam, automated submissions, and abuse. These services may process IP addresses or technical request identifiers.",
      "Event venues, event planners, subcontractors, technicians, or other service partners when their involvement is necessary to deliver the services you request.",
      "Payment or accounting providers when needed to process transactions or maintain business records.",
      "Government authorities, law enforcement agencies, professional advisors, or other parties when disclosure is required by law or reasonably necessary to protect legal rights, safety, or property.",
      "A successor or acquiring entity in connection with a merger, restructuring, or sale of all or part of the business.",
    ],
    after: [
      "Service providers are permitted to process information for the services they perform on our behalf and subject to applicable contractual and legal requirements. We do not authorize them to use your information for their own independent marketing.",
    ],
  },
  {
    id: "calls-and-messages",
    title: "4. Calls, Emails, and Text Messages",
    list: [
      "If you provide your phone number or email address, we may contact you to respond to your inquiry, discuss an estimate, coordinate an event, confirm a booking, or provide customer support.",
      "Service-related communications are different from promotional communications. We will send promotional emails or text messages only in accordance with applicable law and any consent requirements that apply.",
      "You may opt out of promotional emails by using the unsubscribe instructions included in the message. You may also contact us through our website to update your communication preferences.",
      "If you receive a text message from us, any available opt-out instructions in that message will explain how to stop further messages.",
    ],
  },
  {
    id: "cookies",
    title: "5. Cookies and Website Technologies",
    body: [
      "Our website and its hosting or security providers may use cookies, server logs, and similar technologies to support website functionality, maintain security, remember technical preferences, and understand basic website performance.",
      "You can manage or block cookies through your browser settings. Disabling certain technologies may affect how parts of the website function.",
      "If we introduce analytics, advertising, or other tracking technologies, we will update this policy to describe the relevant practices and provide any choices required by applicable law.",
    ],
  },
  {
    id: "retention",
    title: "6. Data Retention and Security",
    body: [
      "We retain personal information only for as long as reasonably necessary to respond to inquiries, manage bookings, provide services, maintain business and accounting records, resolve disputes, enforce agreements, and meet legal obligations.",
      "We use reasonable administrative, technical, and organizational safeguards designed to protect personal information against unauthorized access, disclosure, alteration, or destruction.",
      "No website, electronic transmission, or storage system can be guaranteed to be completely secure. If a security incident occurs, we will investigate it and provide notices when required by applicable law.",
    ],
  },
  {
    id: "privacy-rights",
    title: "7. Your Privacy Rights",
    body: [
      "Depending on your state of residence and the laws applicable to our business, you may have the right to request access to, correction of, or deletion of certain personal information we maintain about you. You may also have the right to receive a portable copy of your information or to object to certain types of processing.",
      "To submit a privacy request, visit our Contact page and include “Privacy Request” in your message. We may need to verify your identity before responding. We will review and respond to requests within the period required by applicable law.",
      "We may retain certain information when necessary to complete a transaction, comply with legal obligations, maintain required records, protect against fraud, or establish, exercise, or defend legal claims.",
      "We will not unlawfully discriminate against you for exercising a privacy right available under applicable law.",
    ],
  },
  {
    id: "maryland-privacy",
    title: "8. Additional Information for Maryland Residents",
    body: [
      "The Maryland Online Data Privacy Act (MODPA), effective October 1, 2025, provides privacy rights and imposes obligations on businesses that meet the law's applicability requirements.",
      "MODPA generally applies to businesses that conduct business in Maryland or target Maryland residents and, during the preceding calendar year, controlled or processed personal data of at least 35,000 consumers, excluding data processed solely to complete payment transactions; or at least 10,000 consumers while deriving more than 20% of gross revenue from the sale of personal data.",
      "Where MODPA applies, Maryland residents may have rights to confirm whether their personal data is being processed, access it, correct inaccuracies, request deletion, obtain a portable copy, and receive certain information about categories of third parties to which personal data has been disclosed. They may also have the right to opt out of certain processing, including targeted advertising, the sale of personal data, and certain profiling.",
      "If we deny a privacy request where MODPA applies, you may have the right to appeal that decision. You can begin a request or appeal by contacting us through the Contact page and identifying it as a Maryland privacy request or appeal.",
      "Maryland's Personal Information Protection Act (PIPA) also requires businesses to maintain reasonable security procedures for covered personal information and to provide notices when a qualifying security breach occurs, as required by law.",
    ],
  },
  {
    id: "children",
    title: "9. Children's Privacy",
    body: [
      "Our website and online inquiry forms are intended for adults who are seeking event services. We do not knowingly collect personal information directly from children under 13 through our website.",
      "If you believe a child has submitted personal information through our website, please contact us so we can review the matter and take appropriate action.",
    ],
  },
  {
    id: "third-party-links",
    title: "10. Third-Party Websites",
    body: [
      "Our website may contain links to third-party websites, platforms, or services. Those websites operate under their own privacy policies and practices. Sound Fusion Entertainment is not responsible for the privacy, security, or content of websites we do not control.",
    ],
  },
  {
    id: "policy-changes",
    title: "11. Changes to This Privacy Policy",
    body: [
      "We may update this Privacy Policy from time to time to reflect changes in our services, website technology, business practices, or legal requirements.",
      "When we make changes, we will publish the revised policy on this page and update its effective date. We encourage you to review this page periodically.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-sound-black pt-(--navbar-height) text-sound-white">
      <section className="sound-section bg-sound-black">
        <div className="sound-container">
          <header className="mx-auto max-w-4xl">
            <span className="sound-section-label">
              Legal Information
            </span>

            <h1 className="mt-4 text-4xl font-black leading-tight tracking-tight text-sound-white sm:text-5xl lg:text-6xl">
              Privacy
              <span className="sound-text-lime"> Policy</span>
            </h1>

            <p className="sound-section-description mt-6">
              Your privacy matters to us. This policy explains how Sound Fusion
              Entertainment collects, uses, stores, and protects your personal
              information when you visit our website, contact our team, or
              request our event services.
            </p>

            <p className="sound-text-muted mt-5 text-sm">
              Effective date: {EFFECTIVE_DATE}
            </p>
          </header>

          <nav
            aria-label="Privacy policy contents"
            className="sound-card mt-12 p-6 sm:p-8"
          >
            <h2 className="text-lg font-bold text-sound-white">
              On This Page
            </h2>

            <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-sm leading-6 text-sound-muted transition-colors hover:text-sound-lime"
                  >
                    {section.title}
                  </a>
                </li>
              ))}

              <li>
                <a
                  href="#contact-us"
                  className="text-sm leading-6 text-sound-muted transition-colors hover:text-sound-lime"
                >
                  12. Contact Us
                </a>
              </li>
            </ul>
          </nav>

          <div className="mx-auto mt-10 max-w-4xl space-y-6">
            {SECTIONS.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="sound-card scroll-mt-32 p-6 sm:p-8"
              >
                <h2 className="text-xl font-bold leading-snug text-sound-white sm:text-2xl">
                  {section.title}
                </h2>

                {section.intro && (
                  <p className="sound-text-muted mt-4 leading-7">
                    {section.intro}
                  </p>
                )}

                {section.body?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="sound-text-muted mt-4 leading-7"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.list && (
                  <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-sound-lime">
                    {section.list.map((item) => (
                      <li
                        key={item}
                        className="sound-text-muted pl-1 leading-7"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {section.after?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="sound-text-muted mt-4 leading-7"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.id === "privacy-rights" && (
                  <p className="mt-5 leading-7">
                    <Link
                      href="/contact"
                      className="font-semibold text-sound-lime underline decoration-sound-lime/40 underline-offset-4 transition-colors hover:text-sound-white"
                    >
                      Submit a privacy request
                    </Link>
                  </p>
                )}

                {section.id === "maryland-privacy" && (
                  <p className="mt-5 leading-7">
                    For additional information, visit the{" "}
                    <a
                      href="https://oag.maryland.gov/Resources-Info/Pages/data-privacy.aspx"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-sound-lime underline decoration-sound-lime/40 underline-offset-4 transition-colors hover:text-sound-white"
                    >
                      Maryland Attorney General's data privacy resources
                    </a>
                    .
                  </p>
                )}
              </section>
            ))}

            <section
              id="contact-us"
              className="sound-card scroll-mt-32 border border-sound-lime/20 p-6 sm:p-8"
            >
              <span className="sound-section-label">
                Privacy Inquiries
              </span>

              <h2 className="mt-3 text-2xl font-bold text-sound-white">
                12. Contact Us
              </h2>

              <p className="sound-text-muted mt-4 leading-7">
                If you have questions about this Privacy Policy or want to
                submit a request concerning your personal information, please
                contact Sound Fusion Entertainment through our website.
              </p>

              <div className="mt-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-sound-lime px-6 py-3 text-sm font-bold text-sound-black transition-colors hover:bg-sound-lime-light"
                >
                  Contact Sound Fusion
                  <span className="ml-2" aria-hidden="true">
                    →
                  </span>
                </Link>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
