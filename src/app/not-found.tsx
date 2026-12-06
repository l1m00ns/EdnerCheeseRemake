import { ArrowLeft, Compass } from "lucide-react";
import Link from "next/link";
import { PageShell } from "@/components/site/SiteChrome";

export default function NotFound() {
  return (
    <PageShell>
      <div className="status-page">
        <section className="status-hero">
          <span className="status-eyebrow">
            <Compass className="h-3 w-3" />
            404
          </span>
          <h1>
            Off the grid.
            <br />
            <span>Back to base.</span>
          </h1>
          <p className="status-lede">
            That page does not exist or has moved. The store, live status and support are all one
            click away.
          </p>
          <div className="not-found-actions">
            <Link className="status-cta-button" href="/">
              <ArrowLeft className="h-4 w-4" />
              Back to store
            </Link>
            <Link className="status-text-link" href="/status">
              Check system status
            </Link>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
