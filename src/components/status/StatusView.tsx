/* eslint-disable @next/next/no-img-element */

import {
  Activity,
  CheckCircle2,
  Clock3,
  Crosshair,
  Fingerprint,
  Gauge,
  ShieldCheck,
  Timer,
} from "lucide-react";
import Link from "next/link";
import { StatusCta } from "@/components/site/SiteChrome";
import { products } from "@/components/sites/ascent/data";
import {
  HISTORY_LABEL,
  MONITORED_SERVICES,
  PLATFORM_UPTIME,
  STATE_LABELS,
  STATUS_UPDATED_AT,
  groupUptime,
  groups,
  incidents,
  maintenance,
  platformHistory,
  serviceStateCount,
  type Incident,
  type Maintenance,
  type ServiceState,
  type StatusGroup,
  type StatusService,
  type UptimeDay,
} from "@/lib/status";

const GROUP_ICONS = {
  cheats: Crosshair,
  spoofers: Fingerprint,
} as const;

const productById = new Map(products.map((product) => [product.id, product]));

function StatusPill({ state }: { state: ServiceState }) {
  return (
    <span className={`status-pill status-pill--${state}`}>
      <span className="status-pill-dot" />
      {STATE_LABELS[state]}
    </span>
  );
}

function UptimeBars({
  history,
  label,
  compact = false,
  showLegend = false,
}: {
  history: UptimeDay[];
  label: string;
  compact?: boolean;
  showLegend?: boolean;
}) {
  return (
    <div className={`status-uptime${compact ? " status-uptime--compact" : ""}`}>
      <div
        className="status-bars"
        data-compact={compact ? "true" : undefined}
        role="img"
        aria-label={label}
      >
        {history.map((day, index) => (
          <span
            key={`${day}-${index}`}
            className="status-bar"
            data-state={day}
            title={`Day ${index + 1} of 90: ${day}`}
          />
        ))}
      </div>
      {showLegend ? (
        <div className="status-bars-legend">
          <span>
            <i className="legend-dot legend-dot--up" /> Operational
          </span>
          <span>
            <i className="legend-dot legend-dot--partial" /> Partial
          </span>
          <span>
            <i className="legend-dot legend-dot--down" /> Outage
          </span>
          <span className="status-legend-range">{HISTORY_LABEL}</span>
        </div>
      ) : null}
    </div>
  );
}

function ServiceLogo({ service }: { service: StatusService }) {
  const product = service.productId ? productById.get(service.productId) : undefined;
  if (!product) {
    return (
      <span className="status-product-logo status-product-logo--fallback" aria-hidden="true">
        <Fingerprint className="h-4 w-4" />
      </span>
    );
  }

  return (
    <Link
      className="status-product-logo"
      href={`/?game=${product.gameId}#products`}
      aria-label={`Browse ${product.name}`}
      title={`Browse ${product.name}`}
    >
      <img className="themed-art" src={product.image} alt="" width={96} height={96} />
    </Link>
  );
}

function ServiceRow({ service }: { service: StatusService }) {
  return (
    <div className="status-service">
      <ServiceLogo service={service} />
      <div className="status-service-main">
        <div className="status-service-title">
          <h3>{service.name}</h3>
          <span>{service.game}</span>
        </div>
        <p>{service.note}</p>
      </div>
      <div className="status-service-chart">
        <UptimeBars
          history={service.history}
          label={`${service.name} uptime over the last 90 days`}
          compact
        />
      </div>
      <div className="status-service-meta">
        <strong>{service.version}</strong>
        <span>{service.updated}</span>
      </div>
      <StatusPill state={service.state} />
    </div>
  );
}

function incidentGroupLabel(group: Incident["group"]) {
  if (group === "billing") return "Billing";
  return groups.find((item) => item.id === group)?.name ?? group;
}

function IncidentItem({ incident }: { incident: Incident }) {
  return (
    <li className="status-incident">
      <span className="status-incident-icon">
        <CheckCircle2 className="h-4 w-4" />
      </span>
      <div>
        <div className="status-incident-heading">
          <h3>{incident.title}</h3>
          <span className="status-incident-resolved">Resolved</span>
        </div>
        <p>{incident.summary}</p>
        <div className="status-incident-meta">
          <span>
            <Clock3 className="h-3 w-3" />
            {incident.date} · {incident.time}
          </span>
          <span>
            <Timer className="h-3 w-3" />
            {incident.duration}
          </span>
          <span>{incidentGroupLabel(incident.group)}</span>
        </div>
      </div>
    </li>
  );
}

function MaintenanceItem({ item }: { item: Maintenance }) {
  const [day, month, year] = item.date.split(" ");
  return (
    <li className="status-maintenance">
      <span className="status-maint-date">
        <strong>{day}</strong>
        <span>
          {month} {year}
        </span>
      </span>
      <div>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        <div className="status-incident-meta">
          <span>
            <Clock3 className="h-3 w-3" />
            {item.window}
          </span>
        </div>
      </div>
    </li>
  );
}

function GroupSection({ group }: { group: StatusGroup }) {
  const Icon = GROUP_ICONS[group.id];
  const uptime = groupUptime(group);
  const hasUpdate = group.services.some((service) => service.state === "updating");

  return (
    <section className="status-group" id={group.id}>
      <div className="status-group-head">
        <span className="status-group-icon" aria-hidden="true">
          <Icon className="h-5 w-5" />
        </span>
        <div className="status-group-heading">
          <span className="status-kicker">{group.kicker}</span>
          <h2>{group.name}</h2>
          <p>{group.tagline}</p>
        </div>
        <div className="status-group-stat">
          <span className="status-group-uptime">{uptime.toFixed(2)}%</span>
          <span>90-day uptime</span>
          <StatusPill state={hasUpdate ? "updating" : "operational"} />
        </div>
      </div>

      <div className="status-panel">
        <div className="status-panel-head">
          <h3>{group.services.length} services monitored</h3>
          <span>{HISTORY_LABEL}</span>
        </div>
        <div className="status-service-list">
          {group.services.map((service) => (
            <ServiceRow key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function StatusOverview() {
  const updating = serviceStateCount("updating");
  const operational = serviceStateCount("operational");
  const activeIncidents = incidents.filter((incident) => incident.status === "monitoring").length;
  const statusLabel = updating > 0 ? "All core systems operational" : "All systems operational";

  return (
    <div className="status-page status-page--wide">
      <section className="status-hero status-hero--overview">
        <div className="status-hero-copy">
          <span className="status-eyebrow">
            <span className="status-live-dot" />
            Live platform health
          </span>
          <h1>
            One status.
            <br />
            <span>Every product.</span>
          </h1>
          <p className="status-lede">
            Uptime, build health and incidents for all {MONITORED_SERVICES} Ascent services, in one
            place. No sub-pages, no hunting for a version number.
          </p>
          <div className="status-hero-meta">
            <span>
              <Clock3 className="h-3.5 w-3.5" />
              Updated {STATUS_UPDATED_AT}
            </span>
            <span>
              <Gauge className="h-3.5 w-3.5" />
              {HISTORY_LABEL}
            </span>
            <span>
              <Activity className="h-3.5 w-3.5" />
              {MONITORED_SERVICES} services monitored
            </span>
          </div>
        </div>

        <aside className="status-summary-card" aria-label="Platform summary">
          <div className="status-summary-top">
            <span className="status-summary-orb">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div className="status-summary-copy">
              <span className="status-kicker">Platform status</span>
              <h2>{statusLabel}</h2>
              <p>
                {updating} build{updating === 1 ? "" : "s"} updating · {activeIncidents} active
                incident{activeIncidents === 1 ? "" : "s"}
              </p>
            </div>
            <StatusPill state={updating > 0 ? "updating" : "operational"} />
          </div>

          <div className="status-summary-chart">
            <div className="status-summary-chart-head">
              <span>{HISTORY_LABEL} platform uptime</span>
              <strong>{PLATFORM_UPTIME.toFixed(2)}%</strong>
            </div>
            <UptimeBars
              history={platformHistory}
              label="Platform uptime over the last 90 days"
              showLegend
            />
          </div>

          <div className="status-metrics">
            <div className="status-metric">
              <strong>{operational}</strong>
              <span>Operational</span>
            </div>
            <div className="status-metric">
              <strong>{updating}</strong>
              <span>Updating</span>
            </div>
            <div className="status-metric">
              <strong>{incidents.length}</strong>
              <span>Resolved</span>
            </div>
          </div>
        </aside>
      </section>

      <div className="status-split" id="incidents">
        <section className="status-panel">
          <div className="status-panel-head">
            <div>
              <span className="status-kicker">Transparency</span>
              <h2>Recent incidents</h2>
            </div>
            <span>Last 30 days</span>
          </div>
          <ul className="status-incident-list">
            {incidents.map((incident) => (
              <IncidentItem key={incident.id} incident={incident} />
            ))}
          </ul>
        </section>

        <section className="status-panel" id="maintenance">
          <div className="status-panel-head">
            <div>
              <span className="status-kicker">Planned work</span>
              <h2>Scheduled maintenance</h2>
            </div>
            <span>Upcoming</span>
          </div>
          <ul className="status-maintenance-list">
            {maintenance.map((item) => (
              <MaintenanceItem key={item.id} item={item} />
            ))}
          </ul>
        </section>
      </div>

      <section className="status-directory">
        <div className="status-section-head">
          <div>
            <span className="status-kicker">Full directory</span>
            <h2>Every product, one page</h2>
          </div>
          <p>
            Each product has its own 90-day history. Select a logo to jump straight to that
            game&apos;s products in the store.
          </p>
        </div>

        {groups.map((group) => (
          <GroupSection key={group.id} group={group} />
        ))}
      </section>

      <StatusCta />
    </div>
  );
}
