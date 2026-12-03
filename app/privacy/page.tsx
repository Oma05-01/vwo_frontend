import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `Privacy policy for ReachOut and services operated by ${site.legalName}.`,
};

export default function Privacy() {
  return (
    <section className="w sec" style={{ maxWidth: 760 }}>
      <h1 style={{ fontSize: 48, marginBottom: 8 }}>Privacy policy</h1>
      <p className="mut lead" style={{ marginBottom: 32 }}>
        Effective Date: December 3, 2026
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: 24, lineHeight: 1.7 }}>
        <div>
          <h2>1. Who We Are</h2>
          <p>
            ReachOut is a civic issue reporting platform operated by{" "}
            <strong>{site.legalName}</strong> (RC: 8128736), Lagos, Nigeria. This
            Privacy Policy explains how we collect, use, store, and protect your
            information when you interact with our WhatsApp chatbot and web
            services at <strong>https://reachout.com.ng</strong>.
          </p>
        </div>

        <div>
          <h2>2. Information We Collect</h2>
          <p>
            When you report a public infrastructure issue through ReachOut on
            WhatsApp, we collect only the information needed to process and route
            your report:
          </p>
          <ul>
            <li>
              <strong>Contact Information:</strong> Your WhatsApp phone number.
            </li>
            <li>
              <strong>Report Details:</strong> Text messages, descriptions of
              civic issues, and location or zone information you provide.
            </li>
            <li>
              <strong>Media:</strong> Photos or media files you voluntarily
              attach to illustrate a public issue.
            </li>
            <li>
              <strong>Interaction Logs:</strong> Timestamps and conversation logs
              necessary to manage multi-turn reports and send status updates.
            </li>
          </ul>
        </div>

        <div>
          <h2>3. How We Use Your Information</h2>
          <p>We use the information collected strictly to:</p>
          <ul>
            <li>
              Process, classify, and validate public infrastructure reports using
              automated AI systems.
            </li>
            <li>
              Group duplicate reports in the same area to prioritize municipal
              response.
            </li>
            <li>
              Route validated incident reports (including location, description,
              and attached photos) to the relevant municipal authority or public
              department.
            </li>
            <li>
              Send you confirmation messages and status updates regarding your
              report via WhatsApp.
            </li>
          </ul>
        </div>

        <div>
          <h2>4. Data Sharing &amp; Third-Party Services</h2>
          <p>
            We do <strong>not</strong> sell or rent your personal data. To
            operate the service, data is processed through trusted infrastructure
            providers:
          </p>
          <ul>
            <li>
              <strong>Meta Platforms, Inc. (WhatsApp Business API):</strong>{" "}
              For sending and receiving messages.
            </li>
            <li>
              <strong>AI &amp; Cloud Infrastructure Providers:</strong> For
              automated text and image classification, database storage, and
              media hosting.
            </li>
            <li>
              <strong>Municipal Authorities:</strong> Relevant report details are
              dispatched to the designated public department responsible for
              resolving the issue.
            </li>
          </ul>
        </div>

        <div>
          <h2>5. Data Retention &amp; Security</h2>
          <p>
            Temporary conversation session data is automatically expired after
            processing. Validated civic case records and audit logs are stored
            securely using encrypted connections (HTTPS/TLS) and
            access-controlled databases for as long as necessary to track and
            resolve municipal issues.
          </p>
        </div>

        <div>
          <h2>6. Your Rights &amp; Data Deletion (NDPA)</h2>
          <p>
            In accordance with the Nigeria Data Protection Act (NDPA), you have
            the right to request access to, correction of, or deletion of your
            personal data (including your phone number and message logs).
          </p>
          <p>
            To request data deletion, email{" "}
            <a href="mailto:admin@reachout.com.ng">admin@reachout.com.ng</a> with
            the subject line <strong>&ldquo;Data Deletion Request&rdquo;</strong>{" "}
            and include the WhatsApp phone number used to contact ReachOut. We
            will process and confirm deletion within 14 business days.
          </p>
        </div>

        <div>
          <h2>7. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or how your data is
            handled, contact us at:
            <br />
            <strong>{site.legalName}</strong>
            <br />
            Lagos, Nigeria (RC: 8128736)
            <br />
            Email:{" "}
            <a href="mailto:admin@reachout.com.ng">admin@reachout.com.ng</a>
          </p>
        </div>
      </div>
    </section>
  );
}