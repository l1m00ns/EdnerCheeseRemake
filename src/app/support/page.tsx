import { ArrowRight, ChevronDown, CircleHelp, MessageCircle, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/site/SiteChrome";
import { DISCORD, faqs } from "@/components/sites/ascent/data";

export const metadata: Metadata = {
  title: "Support | Ascent.wtf",
  description:
    "Get help with an Ascent licence, setup or product. Live Discord support, service status and quick answers, 24/7.",
  alternates: { canonical: "/support" },
};

export default function SupportPage() {
  return (
    <PageShell>
      <div className="status-page">
        <section className="status-hero">
          <span className="status-eyebrow">
            <span className="status-live-dot" />
            Support online
          </span>
          <h1>
            Real humans.
            <br />
            <span>Around the clock.</span>
          </h1>
          <p className="status-lede">
            Setup help, licence questions or a build that needs a second look — the Ascent team is
            one message away, every day of the week.
          </p>
        </section>

        <div className="support-grid">
          <a className="support-card" href={DISCORD} target="_blank" rel="noopener noreferrer">
            <span className="support-card-icon">
              <MessageCircle className="h-4 w-4" />
            </span>
            <h2>Discord support</h2>
            <p>
              Open a ticket and talk to the team that builds the software. Average first reply is
              under 15 minutes.
            </p>
            <span className="support-card-link">
              Open a ticket
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </a>

          <Link className="support-card" href="/status">
            <span className="support-card-icon">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <h2>Service status</h2>
            <p>
              Check live build health, uptime and scheduled maintenance before troubleshooting your
              setup.
            </p>
            <span className="support-card-link">
              View live status
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <Link className="support-card" href="/#faq">
            <span className="support-card-icon">
              <CircleHelp className="h-4 w-4" />
            </span>
            <h2>Quick answers</h2>
            <p>
              Windows versions, setup, payment methods and refunds — the questions we answer most
              often.
            </p>
            <span className="support-card-link">
              Browse the FAQ
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>

        <section className="status-panel support-faq">
          <div className="status-panel-head">
            <h2>Quick answers</h2>
            <span>{faqs.length} articles</span>
          </div>
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>
                {faq.question}
                <ChevronDown className="h-4 w-4" />
              </summary>
              <p className="support-answer">{faq.answer}</p>
            </details>
          ))}
        </section>

        <section className="status-cta">
          <div>
            <span className="status-kicker">Still stuck?</span>
            <h2>We&apos;ll jump in.</h2>
            <p>
              Send your order reference and a short description of the issue. Screenshots and logs
              help us fix it faster.
            </p>
          </div>
          <a className="status-cta-button" href={DISCORD} target="_blank" rel="noopener noreferrer">
            Message the team
            <ArrowRight className="h-4 w-4" />
          </a>
        </section>
      </div>
    </PageShell>
  );
}
