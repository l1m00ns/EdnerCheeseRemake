import type { Metadata } from "next";
import { PageShell } from "@/components/site/SiteChrome";
import { StatusOverview } from "@/components/status/StatusView";

export const metadata: Metadata = {
  title: "System Status — 90-Day Uptime & Build Health | Ascent.wtf",
  description:
    "One live status page for every Ascent product: 90-day uptime, build versions, incident history and scheduled maintenance for cheats and HWID spoofers.",
  alternates: { canonical: "/status" },
};

export default function StatusPage() {
  return (
    <PageShell>
      <StatusOverview />
    </PageShell>
  );
}
