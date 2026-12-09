import type { Metadata } from "next";
import PageIntro from "@/components/ui/PageIntro";

const TITLE = "Privacy Policy - Rocky and Noodle";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: "Privacy policy for Rocky and Noodle, a personal desktop app that syncs with Google Calendar.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main id="main" className="page">
      <PageIntro eyebrow="privacy" title={TITLE} />
      <div className="prose">
        <p>Rocky and Noodle is a personal desktop app used only by its developer, Dharmaraj Aparadh.</p>
        <p>
          It connects to Google Calendar only to create and sync events on its own &ldquo;Rocky &amp; Noodle&rdquo; calendar and to read
          upcoming events for reminders.
        </p>
        <p>Calendar data stays on the user&rsquo;s own computer and is never sold, shared or sent to any other server.</p>
        <p>
          Access can be revoked anytime at{" "}
          <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">
            myaccount.google.com/permissions
            <span className="sr-only"> (opens in new tab)</span>
          </a>
          .
        </p>
        <p>
          Contact: <a href="mailto:aparadhdharmaraj@gmail.com">aparadhdharmaraj@gmail.com</a>.
        </p>
      </div>
    </main>
  );
}
