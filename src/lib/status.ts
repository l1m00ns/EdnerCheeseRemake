export type ServiceState = "operational" | "degraded" | "updating" | "maintenance";
export type UptimeDay = "up" | "partial" | "down";
export type StatusGroupId = "cheats" | "spoofers";

export type StatusService = {
  id: string;
  productId?: string;
  name: string;
  game: string;
  version: string;
  state: ServiceState;
  uptime: number;
  updated: string;
  note: string;
  history: UptimeDay[];
};

export type StatusGroup = {
  id: StatusGroupId;
  name: string;
  kicker: string;
  tagline: string;
  description: string;
  services: StatusService[];
};

export type Incident = {
  id: string;
  title: string;
  group: StatusGroupId | "billing";
  severity: "minor" | "major";
  status: "resolved" | "monitoring";
  date: string;
  time: string;
  duration: string;
  summary: string;
};

export type Maintenance = {
  id: string;
  title: string;
  group: StatusGroupId;
  date: string;
  window: string;
  summary: string;
};

const HISTORY_DAYS = 90;

function makeHistory(seed: number, length = HISTORY_DAYS): UptimeDay[] {
  return Array.from({ length }, (_, index) => {
    if ((index + seed) % 89 === 0) return "down";
    if ((index + seed) % 31 === 0) return "partial";
    return "up";
  });
}

const cheatServices: StatusService[] = [
  {
    id: "fn-private",
    productId: "fn-private",
    name: "FN Private",
    game: "Fortnite",
    version: "v4.2.1",
    state: "operational",
    uptime: 99.99,
    updated: "42 min ago",
    note: "Ricochet module verified · all features live",
    history: makeHistory(3),
  },
  {
    id: "r6-crusader",
    productId: "r6-crusader",
    name: "R6 Crusader",
    game: "Rainbow Six Siege",
    version: "v3.8.0",
    state: "operational",
    uptime: 99.97,
    updated: "2 h ago",
    note: "Patch Y9S4 compatible · skeleton ESP live",
    history: makeHistory(5),
  },
  {
    id: "rob-run-private",
    productId: "rob-run-private",
    name: "Rob Run Private",
    game: "Roblox",
    version: "v2.6.4",
    state: "operational",
    uptime: 99.98,
    updated: "1 h ago",
    note: "Stream-proof build deployed",
    history: makeHistory(7),
  },
  {
    id: "rob-run-full",
    productId: "rob-run-full",
    name: "Rob Run Full",
    game: "Roblox",
    version: "v2.6.4",
    state: "operational",
    uptime: 99.99,
    updated: "1 h ago",
    note: "Config sync and radar online",
    history: makeHistory(9),
  },
  {
    id: "rust-precision",
    productId: "rust-precision",
    name: "Rust Precision",
    game: "Rust",
    version: "v1.9.2",
    state: "operational",
    uptime: 99.92,
    updated: "5 h ago",
    note: "Force wipe ready · new recoil tables",
    history: makeHistory(11),
  },
  {
    id: "cod-sentinel",
    productId: "cod-sentinel",
    name: "COD Sentinel",
    game: "Call of Duty",
    version: "v2.2.0",
    state: "operational",
    uptime: 99.95,
    updated: "3 h ago",
    note: "Season 01 build verified",
    history: makeHistory(13),
  },
  {
    id: "arc-private",
    productId: "arc-private",
    name: "ARC Private",
    game: "ARC Raiders",
    version: "v0.7.3",
    state: "updating",
    uptime: 99.84,
    updated: "26 min ago",
    note: "Game patch 1.4.2 in verification · ETA 90 min",
    history: makeHistory(17),
  },
  {
    id: "eft-lens",
    productId: "eft-lens",
    name: "EFT Lens",
    game: "Escape from Tarkov",
    version: "v3.1.0",
    state: "operational",
    uptime: 99.96,
    updated: "4 h ago",
    note: "BattlEye module clean · loot ESP live",
    history: makeHistory(19),
  },
  {
    id: "fivem-suite",
    productId: "fivem-suite",
    name: "FiveM Suite",
    game: "FiveM",
    version: "v1.4.8",
    state: "operational",
    uptime: 100,
    updated: "8 h ago",
    note: "Server-side modules stable",
    history: makeHistory(23),
  },
];

const spooferServices: StatusService[] = [
  {
    id: "hwid-spoofer",
    name: "Ascent HWID Spoofer",
    game: "Windows 10 / 11",
    version: "v5.1.0",
    state: "operational",
    uptime: 99.99,
    updated: "31 min ago",
    note: "Kernel driver signed · all serials covered",
    history: makeHistory(29),
  },
  {
    id: "permanent-spoofer",
    name: "Permanent Spoofer",
    game: "Windows 10 / 11",
    version: "v2.3.1",
    state: "operational",
    uptime: 100,
    updated: "3 h ago",
    note: "Disk and SMBIOS profiles online",
    history: makeHistory(31),
  },
  {
    id: "temp-spoofer",
    name: "Temp Spoofer",
    game: "Windows 10 / 11",
    version: "v1.7.4",
    state: "operational",
    uptime: 99.98,
    updated: "1 h ago",
    note: "One-click session spoof verified",
    history: makeHistory(37),
  },
  {
    id: "trace-cleaner",
    name: "Trace Cleaner",
    game: "Windows 10 / 11",
    version: "v2.0.6",
    state: "operational",
    uptime: 99.97,
    updated: "6 h ago",
    note: "Deep-clean signatures refreshed",
    history: makeHistory(41),
  },
];

export const groups: StatusGroup[] = [
  {
    id: "cheats",
    name: "Cheat status",
    kicker: "Game enhancements",
    tagline: "Aimbot, ESP and stream-proof builds for every supported title.",
    description:
      "Live build health for every Ascent game enhancement. A product shows Updating while we verify a new game patch, and Degraded if a feature is limited.",
    services: cheatServices,
  },
  {
    id: "spoofers",
    name: "Spoofer status",
    kicker: "Hardware tools",
    tagline: "HWID, permanent and session spoofers with signed drivers.",
    description:
      "Driver and backend health for the Ascent spoofer line. Every build is signed and monitored around the clock, with maintenance announced in advance.",
    services: spooferServices,
  },
];

export const allServices = groups.flatMap((group) =>
  group.services.map((service) => ({ ...service, group: group.name, groupId: group.id })),
);

export const platformHistory: UptimeDay[] = makeHistory(53);

export const incidents: Incident[] = [
  {
    id: "roblox-module",
    title: "Roblox module update",
    group: "cheats",
    severity: "minor",
    status: "resolved",
    date: "29 Nov 2026",
    time: "18:14 UTC",
    duration: "34 min",
    summary:
      "A Roblox platform update invalidated the module signature. The loader was paused, re-signed and pushed to all customers.",
  },
  {
    id: "hwid-migration",
    title: "HWID backend migration",
    group: "spoofers",
    severity: "minor",
    status: "resolved",
    date: "20 Nov 2026",
    time: "02:05 UTC",
    duration: "48 min",
    summary:
      "We migrated the spoofer licensing backend to new infrastructure. Some activations were queued during the move and completed automatically.",
  },
  {
    id: "checkout-latency",
    title: "Card checkout latency",
    group: "billing",
    severity: "minor",
    status: "resolved",
    date: "18 Nov 2026",
    time: "21:40 UTC",
    duration: "22 min",
    summary:
      "The card processor returned slow responses, delaying a small number of checkouts. Crypto and instant checkout were unaffected.",
  },
  {
    id: "fortnite-verification",
    title: "Fortnite patch verification",
    group: "cheats",
    severity: "minor",
    status: "resolved",
    date: "12 Nov 2026",
    time: "15:22 UTC",
    duration: "1 h 12 min",
    summary:
      "FN Private was placed in Updating while the new Ricochet build was verified. All features were restored after testing.",
  },
];

export const maintenance: Maintenance[] = [
  {
    id: "spoofer-backend",
    title: "Spoofer backend migration",
    group: "spoofers",
    date: "12 Dec 2026",
    window: "02:00 – 02:45 UTC",
    summary:
      "Licensing and activation services will be briefly unavailable. Existing sessions keep working during the migration.",
  },
  {
    id: "loader-signing",
    title: "Loader signing rotation",
    group: "cheats",
    date: "18 Dec 2026",
    window: "03:00 – 04:00 UTC",
    summary:
      "We rotate loader signing certificates. New downloads may take an extra minute while the new signature propagates.",
  },
];

export const STATUS_UPDATED_AT = "6 Dec 2026 · 09:42 UTC";
export const STATUS_UPDATED_ISO = "2026-12-06T09:42:00Z";
export const PLATFORM_UPTIME = 99.98;
export const MONITORED_SERVICES = allServices.length;
export const HISTORY_LABEL = "Last 90 days";

export const STATE_LABELS: Record<ServiceState, string> = {
  operational: "Operational",
  degraded: "Degraded",
  updating: "Updating",
  maintenance: "Maintenance",
};

export function serviceStateCount(state: ServiceState) {
  return allServices.filter((service) => service.state === state).length;
}

export function groupUptime(group: StatusGroup) {
  return group.services.reduce((sum, service) => sum + service.uptime, 0) / group.services.length;
}
