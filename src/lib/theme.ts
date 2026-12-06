export type ThemeId = "aurora" | "christmas" | "halloween";

export const DEFAULT_THEME: ThemeId = "aurora";

type SeasonDate = { month: number; day: number };

export type SeasonWindow = {
  theme: ThemeId;
  label: string;
  start: SeasonDate;
  end: SeasonDate;
};

/**
 * Seasonal calendar. Dates are local to the visitor, inclusive, and support
 * windows that wrap across New Year. Edit this list to change the programme;
 * the pre-paint bootstrap below is generated from the same source.
 */
export const SEASON_WINDOWS: SeasonWindow[] = [
  {
    theme: "christmas",
    label: "Christmas",
    start: { month: 12, day: 1 },
    end: { month: 1, day: 2 },
  },
  {
    theme: "halloween",
    label: "Halloween",
    start: { month: 10, day: 1 },
    end: { month: 11, day: 2 },
  },
];

export const THEME_COLORS: Record<ThemeId, string> = {
  aurora: "#05050c",
  christmas: "#080408",
  halloween: "#070403",
};

function dateKey(date: SeasonDate) {
  return date.month * 100 + date.day;
}

export function getSeasonalTheme(date = new Date()): ThemeId {
  const today = dateKey({ month: date.getMonth() + 1, day: date.getDate() });

  for (const season of SEASON_WINDOWS) {
    const start = dateKey(season.start);
    const end = dateKey(season.end);
    const inWindow = start <= end ? today >= start && today <= end : today >= start || today <= end;
    if (inWindow) return season.theme;
  }

  return DEFAULT_THEME;
}

export function getThemeBootstrapScript() {
  const windows = SEASON_WINDOWS.map((season) => [
    dateKey(season.start),
    dateKey(season.end),
    season.theme,
  ]);

  return `(function(){var n=new Date();var k=(n.getMonth()+1)*100+n.getDate();var w=${JSON.stringify(
    windows,
  )};var t="aurora";for(var i=0;i<w.length;i++){var s=w[i][0],e=w[i][1];if(s<=e?k>=s&&k<=e:k>=s||k<=e){t=w[i][2];break;}}document.documentElement.dataset.theme=t;var c=${JSON.stringify(
    THEME_COLORS,
  )};var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",c[t]||c.aurora);})();`;
}
