import type { Metadata } from "next";
import Link from "next/link";
import CommonFooter from "../components/CommonFooter";
import SiteHeader from "../components/SiteHeader";
import styles from "./privacy-policy.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy — STELLYX",
  description: "How STELLYX collects, uses, and protects personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="page inner-page">
      <SiteHeader />

      <article className={styles.policy}>
        <Link className={styles.backLink} href="/">
          ← Back to home
        </Link>

        <header className={styles.header}>
          <p className={styles.eyebrow}>YOUR INFORMATION</p>
          <h1>Privacy Policy</h1>
          <p className={styles.updated}>Last updated: December 29, 2026</p>
        </header>

        <div className={styles.content}>
          <section>
            <h2>What this policy covers</h2>
            <p>
              This policy explains how STELLYX collects and uses information when you use
              this website, submit an enquiry, or use the website chat assistant.
            </p>
          </section>

          <section>
            <h2>Information we collect</h2>
            <p>Depending on how you contact us, we may collect:</p>
            <ul>
              <li>Your name</li>
              <li>Email address</li>
              <li>Phone or WhatsApp number, when provided</li>
              <li>Business or organisation name</li>
              <li>Project, budget, and timeline information</li>
              <li>Messages sent through the website chat assistant</li>
            </ul>
          </section>

          <section>
            <h2>How we use information</h2>
            <p>We use the information you provide to:</p>
            <ul>
              <li>Respond to enquiries and requests</li>
              <li>Discuss and provide requested services</li>
              <li>Improve our website and customer support</li>
              <li>Maintain reasonable security and prevent misuse</li>
            </ul>
            <p>We do not sell your personal information.</p>
          </section>

          <section>
            <h2>Service providers</h2>
            <p>
              Enquiry forms are delivered through Web3Forms, and chat assistant requests
              may be processed by Groq. These providers process the information you submit
              only to provide their services. Their own privacy terms may also apply.
            </p>
          </section>

          <section>
            <h2>Data retention</h2>
            <p>
              We keep personal information only for as long as it is needed to respond to
              your request, provide services, meet legal obligations, or resolve disputes.
            </p>
          </section>

          <section>
            <h2>Your choices</h2>
            <p>
              You may ask us to correct or delete information you have provided, or ask
              what personal information we hold. Please include enough information for us
              to identify your request.
            </p>
          </section>

          <section>
            <h2>Contact us</h2>
            <p>
              For privacy questions or requests, email{" "}
              <a href="mailto:stellyxtechnologies@gmail.com">
                stellyxtechnologies@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </article>

      <CommonFooter />
    </main>
  );
}
