import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';

const GRAPHQL_ENDPOINT = 'https://api.github.com/graphql';
const CARD_WIDTH = 420;
const CARD_HEIGHT = 196;
const MAX_LANGUAGES = 6;

const THEMES = {
  light: {
    bg: '#FFF5F7',
    accent: '#922D60',
    vibrant: '#C34F7D',
    mid: '#D58AA8',
    primary: '#2B1B24',
    secondary: '#6B4C5B',
    border: '#F4DCE5',
    track: '#F4DCE5',
    ramp: ['#922D60', '#C34F7D', '#D58AA8', '#E4A8C0', '#9E768A', '#D9C2CE'],
  },
  dark: {
    bg: '#211820',
    accent: '#D58AA8',
    vibrant: '#E26D9A',
    mid: '#C34F7D',
    primary: '#F4DCE6',
    secondary: '#C5A3B4',
    border: '#4E3345',
    track: '#35232F',
    ramp: ['#E26D9A', '#D58AA8', '#C34F7D', '#922D60', '#A87C94', '#6E4C5F'],
  },
};

const LOCALES = {
  es: {
    numberLocale: 'es-AR',
    statsTitle: 'ESTADÍSTICAS DE GITHUB',
    languagesTitle: 'LENGUAJES MÁS USADOS',
    subtitle: 'Repositorios públicos',
    statsAria: (count) => `Estadísticas de GitHub de ${count} repositorios públicos`,
    languagesAria: 'Lenguajes más usados en repositorios públicos',
    emptyLanguages: 'Sin datos de lenguajes en repositorios públicos.',
    labels: {
      contributions: 'Contribuciones (12m)',
      commits: 'Commits (12m)',
      pullRequests: 'Pull Requests',
      publicRepos: 'Repositorios públicos',
      totalStars: 'Estrellas recibidas',
    },
  },
  en: {
    numberLocale: 'en-US',
    statsTitle: 'GITHUB STATS',
    languagesTitle: 'TOP LANGUAGES',
    subtitle: 'Public repositories',
    statsAria: (count) => `GitHub statistics across ${count} public repositories`,
    languagesAria: 'Top languages across public repositories',
    emptyLanguages: 'No language data found in public repositories.',
    labels: {
      contributions: 'Contributions (12m)',
      commits: 'Commits (12m)',
      pullRequests: 'Pull Requests',
      publicRepos: 'Public repositories',
      totalStars: 'Stars earned',
    },
  },
};

const SANS_FONT =
  "ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_FONT =
  "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace";

const INITIAL_QUERY = `
  query ProfileSummary($username: String!, $cursor: String) {
    user(login: $username) {
      contributionsCollection {
        totalCommitContributions
        contributionCalendar {
          totalContributions
        }
      }
      pullRequests(states: [OPEN, MERGED, CLOSED]) {
        totalCount
      }
      repositories(
        first: 100
        after: $cursor
        ownerAffiliations: OWNER
        isFork: false
        privacy: PUBLIC
      ) {
        totalCount
        pageInfo {
          hasNextPage
          endCursor
        }
        nodes {
          stargazerCount
          languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
            edges {
              size
              node {
                name
              }
            }
          }
        }
      }
    }
  }
`;

const REPOS_PAGE_QUERY = `
  query PublicRepositoriesPage($username: String!, $cursor: String) {
    user(login: $username) {
      repositories(
        first: 100
        after: $cursor
        ownerAffiliations: OWNER
        isFork: false
        privacy: PUBLIC
      ) {
        pageInfo {
          hasNextPage
          endCursor
        }
        nodes {
          stargazerCount
          languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
            edges {
              size
              node {
                name
              }
            }
          }
        }
      }
    }
  }
`;

/**
 * Escapes XML special characters for safe SVG text/attribute interpolation.
 */
function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Formats integer metrics cleanly for the selected locale.
 */
function formatNumber(value, numberLocale = 'es-AR') {
  return new Intl.NumberFormat(numberLocale).format(Number(value) || 0);
}

/**
 * Formats a percentage share with one decimal place for tabular alignment.
 */
function formatPercent(value) {
  const rounded = Math.round(value * 10) / 10;
  return `${rounded.toFixed(1)}%`;
}

/**
 * Parses CLI flags without external dependencies.
 */
function parseArgs(argv) {
  let fixturePath = null;
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--fixture') {
      const next = argv[i + 1];
      if (!next) {
        throw new Error('Missing file path after --fixture');
      }
      fixturePath = next;
      i += 1;
    }
  }
  return { fixturePath };
}

/**
 * Executes a GitHub GraphQL query without logging sensitive credentials.
 */
async function fetchGraphQL(query, variables, token) {
  const response = await fetch(GRAPHQL_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'camilamfrr-profile-assets',
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error(`GitHub GraphQL HTTP error: ${response.status} ${response.statusText}`);
  }

  const payload = await response.json();
  if (Array.isArray(payload.errors) && payload.errors.length > 0) {
    const messages = payload.errors.map((err) => err.message || 'Unknown GraphQL error');
    throw new Error(`GitHub GraphQL API error: ${messages.join('; ')}`);
  }

  return payload.data;
}

/**
 * Fetches and aggregates public owned non-fork repository statistics from GitHub.
 */
async function collectGitHubMetrics(username, token) {
  const firstData = await fetchGraphQL(INITIAL_QUERY, { username, cursor: null }, token);
  const user = firstData?.user;
  if (!user) {
    throw new Error(`GitHub user "${username}" was not found or is inaccessible.`);
  }

  const contributionsLastYear =
    user.contributionsCollection?.contributionCalendar?.totalContributions ?? 0;
  const commitsLastYear = user.contributionsCollection?.totalCommitContributions ?? 0;
  const pullRequests = user.pullRequests?.totalCount ?? 0;
  const publicRepos = user.repositories?.totalCount ?? 0;

  let totalStars = 0;
  const languageBytes = new Map();

  const absorbNodes = (nodes = []) => {
    for (const repo of nodes) {
      if (!repo) continue;
      totalStars += repo.stargazerCount ?? 0;
      const edges = repo.languages?.edges ?? [];
      for (const edge of edges) {
        const name = edge?.node?.name;
        const size = edge?.size ?? 0;
        if (!name || size <= 0) continue;
        languageBytes.set(name, (languageBytes.get(name) ?? 0) + size);
      }
    }
  };

  absorbNodes(user.repositories?.nodes);
  let pageInfo = user.repositories?.pageInfo;

  while (pageInfo?.hasNextPage && pageInfo.endCursor) {
    const pageData = await fetchGraphQL(
      REPOS_PAGE_QUERY,
      { username, cursor: pageInfo.endCursor },
      token
    );
    const repoPage = pageData?.user?.repositories;
    absorbNodes(repoPage?.nodes);
    pageInfo = repoPage?.pageInfo;
  }

  return normalizeMetrics({
    contributionsLastYear,
    commitsLastYear,
    pullRequests,
    publicRepos,
    totalStars,
    languageBytes,
  });
}

/**
 * Normalizes raw metric counts and computes top language percentages.
 */
function normalizeMetrics({
  contributionsLastYear,
  commitsLastYear,
  pullRequests,
  publicRepos,
  totalStars,
  languageBytes,
}) {
  const entries = Array.from(languageBytes.entries()).sort((a, b) => b[1] - a[1]);
  const totalBytes = entries.reduce((acc, [, size]) => acc + size, 0);

  const languages =
    totalBytes > 0
      ? entries.slice(0, MAX_LANGUAGES).map(([name, bytes]) => ({
          name,
          bytes,
          percent: (bytes / totalBytes) * 100,
        }))
      : [];

  return {
    contributionsLastYear,
    commitsLastYear,
    pullRequests,
    publicRepos,
    totalStars,
    languages,
  };
}

/**
 * Loads metrics from a local JSON fixture for offline validation.
 */
function loadFixtureMetrics(fixturePath) {
  const raw = JSON.parse(readFileSync(fixturePath, 'utf8'));
  const languageBytes = new Map();
  if (Array.isArray(raw.languages)) {
    for (const item of raw.languages) {
      if (item?.name && item?.bytes > 0) {
        languageBytes.set(item.name, item.bytes);
      }
    }
  }
  return normalizeMetrics({
    contributionsLastYear: raw.contributionsLastYear ?? 0,
    commitsLastYear: raw.commitsLastYear ?? 0,
    pullRequests: raw.pullRequests ?? 0,
    publicRepos: raw.publicRepos ?? 0,
    totalStars: raw.totalStars ?? 0,
    languageBytes,
  });
}

/**
 * Builds the shared SVG header frame for editorial profile cards.
 */
function renderCardShell({ title, subtitle, ariaLabel, theme, idSuffix, body }) {
  const clipId = `card-clip-${idSuffix}`;
  const gradId = `card-accent-${idSuffix}`;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${CARD_WIDTH}" height="${CARD_HEIGHT}" viewBox="0 0 ${CARD_WIDTH} ${CARD_HEIGHT}" role="img" aria-label="${escapeXml(ariaLabel)}">`,
    `  <title>${escapeXml(ariaLabel)}</title>`,
    `  <defs>`,
    `    <clipPath id="${clipId}">`,
    `      <rect x="0.5" y="0.5" width="${CARD_WIDTH - 1}" height="${CARD_HEIGHT - 1}" rx="12"/>`,
    `    </clipPath>`,
    `    <linearGradient id="${gradId}" x1="0" y1="0" x2="${CARD_WIDTH}" y2="0" gradientUnits="userSpaceOnUse">`,
    `      <stop offset="0%" stop-color="#922D60"/>`,
    `      <stop offset="55%" stop-color="${theme.vibrant}"/>`,
    `      <stop offset="100%" stop-color="${theme.mid}"/>`,
    `    </linearGradient>`,
    `  </defs>`,
    `  <g clip-path="url(#${clipId})">`,
    `    <rect x="0" y="0" width="${CARD_WIDTH}" height="${CARD_HEIGHT}" fill="${theme.bg}"/>`,
    `    <rect x="0" y="0" width="${CARD_WIDTH}" height="3.5" fill="url(#${gradId})"/>`,
    `  </g>`,
    `  <rect x="0.5" y="0.5" width="${CARD_WIDTH - 1}" height="${CARD_HEIGHT - 1}" rx="12" fill="none" stroke="${theme.border}" stroke-width="1"/>`,
    `  <circle cx="28" cy="28" r="3" fill="${theme.vibrant}"/>`,
    `  <text x="38" y="32" fill="${theme.accent}" font-family="${SANS_FONT}" font-size="11" font-weight="600" letter-spacing="1.4">${escapeXml(title)}</text>`,
    `  <text x="${CARD_WIDTH - 24}" y="32" text-anchor="end" fill="${theme.secondary}" font-family="${SANS_FONT}" font-size="10.5">${escapeXml(subtitle)}</text>`,
    `  <line x1="24" y1="46" x2="${CARD_WIDTH - 24}" y2="46" stroke="${theme.border}" stroke-width="1"/>`,
    body,
    `</svg>`,
    '',
  ].join('\n');
}

/**
 * Renders the GitHub general statistics SVG card for a given theme and locale.
 */
function renderStatsSvg(metrics, themeName, localeName = 'es') {
  const theme = THEMES[themeName];
  const locale = LOCALES[localeName];
  const rows = [
    [locale.labels.contributions, formatNumber(metrics.contributionsLastYear, locale.numberLocale)],
    [locale.labels.commits, formatNumber(metrics.commitsLastYear, locale.numberLocale)],
    [locale.labels.pullRequests, formatNumber(metrics.pullRequests, locale.numberLocale)],
    [locale.labels.publicRepos, formatNumber(metrics.publicRepos, locale.numberLocale)],
    [locale.labels.totalStars, formatNumber(metrics.totalStars, locale.numberLocale)],
  ];

  const startY = 72;
  const stepY = 25;
  const rowsSvg = rows
    .map(([label, value], index) => {
      const y = startY + index * stepY;
      return [
        `  <text x="24" y="${y}" fill="${theme.secondary}" font-family="${SANS_FONT}" font-size="12.5">${escapeXml(label)}</text>`,
        `  <text x="${CARD_WIDTH - 24}" y="${y}" text-anchor="end" fill="${theme.primary}" font-family="${MONO_FONT}" font-size="13" font-weight="600">${escapeXml(value)}</text>`,
      ].join('\n');
    })
    .join('\n');

  return renderCardShell({
    title: locale.statsTitle,
    subtitle: locale.subtitle,
    ariaLabel: locale.statsAria(metrics.publicRepos),
    theme,
    idSuffix: `stats-${localeName}-${themeName}`,
    body: rowsSvg,
  });
}

/**
 * Renders the Top Languages SVG card for a given theme and locale.
 */
function renderLanguagesSvg(metrics, themeName, localeName = 'es') {
  const theme = THEMES[themeName];
  const locale = LOCALES[localeName];
  const barX = 24;
  const barY = 66;
  const barWidth = CARD_WIDTH - 48;
  const barHeight = 8;

  if (metrics.languages.length === 0) {
    const emptyBody = [
      `  <rect x="${barX}" y="${barY}" width="${barWidth}" height="${barHeight}" rx="4" fill="${theme.track}"/>`,
      `  <text x="24" y="114" fill="${theme.secondary}" font-family="${SANS_FONT}" font-size="12.5">${escapeXml(locale.emptyLanguages)}</text>`,
    ].join('\n');

    return renderCardShell({
      title: locale.languagesTitle,
      subtitle: locale.subtitle,
      ariaLabel: locale.languagesAria,
      theme,
      idSuffix: `langs-empty-${localeName}-${themeName}`,
      body: emptyBody,
    });
  }

  const clipId = `lang-bar-clip-${localeName}-${themeName}`;
  const totalTopPercent = metrics.languages.reduce((acc, lang) => acc + lang.percent, 0);

  let cursorX = barX;
  const segments = metrics.languages
    .map((lang, index) => {
      const isLast = index === metrics.languages.length - 1 && totalTopPercent >= 99.9;
      const width = isLast
        ? Math.max(0, barX + barWidth - cursorX)
        : Math.max(2, (lang.percent / 100) * barWidth);
      const rect = `    <rect x="${cursorX.toFixed(2)}" y="${barY}" width="${width.toFixed(2)}" height="${barHeight}" fill="${theme.ramp[index]}"/>`;
      cursorX += width;
      return rect;
    })
    .join('\n');

  const colPositions = [
    { x: 24, valueX: 194 },
    { x: 222, valueX: CARD_WIDTH - 24 },
  ];
  const legendStartY = 104;
  const legendStepY = 30;

  const legendItems = metrics.languages
    .map((lang, index) => {
      const col = colPositions[index % 2];
      const row = Math.floor(index / 2);
      const y = legendStartY + row * legendStepY;
      const displayName =
        lang.name.length > 15 ? `${lang.name.slice(0, 14)}…` : lang.name;

      return [
        `  <circle cx="${col.x + 4}" cy="${y - 4}" r="4" fill="${theme.ramp[index]}"/>`,
        `  <text x="${col.x + 15}" y="${y}" fill="${theme.primary}" font-family="${SANS_FONT}" font-size="12.5">${escapeXml(displayName)}</text>`,
        `  <text x="${col.valueX}" y="${y}" text-anchor="end" fill="${theme.secondary}" font-family="${MONO_FONT}" font-size="12">${escapeXml(formatPercent(lang.percent))}</text>`,
      ].join('\n');
    })
    .join('\n');

  const body = [
    `  <defs>`,
    `    <clipPath id="${clipId}">`,
    `      <rect x="${barX}" y="${barY}" width="${barWidth}" height="${barHeight}" rx="4"/>`,
    `    </clipPath>`,
    `  </defs>`,
    `  <rect x="${barX}" y="${barY}" width="${barWidth}" height="${barHeight}" rx="4" fill="${theme.track}"/>`,
    `  <g clip-path="url(#${clipId})">`,
    segments,
    `  </g>`,
    legendItems,
  ].join('\n');

  return renderCardShell({
    title: locale.languagesTitle,
    subtitle: locale.subtitle,
    ariaLabel: locale.languagesAria,
    theme,
    idSuffix: `langs-${localeName}-${themeName}`,
    body,
  });
}

async function main() {
  const { fixturePath } = parseArgs(process.argv.slice(2));
  const username = process.env.GITHUB_USERNAME || 'camilamfrr';
  const outputDir = process.env.OUTPUT_DIR || 'dist';

  let metrics;
  if (fixturePath) {
    metrics = loadFixtureMetrics(fixturePath);
  } else {
    const token = process.env.GITHUB_TOKEN;
    if (!token) {
      throw new Error('GITHUB_TOKEN environment variable is required.');
    }
    metrics = await collectGitHubMetrics(username, token);
  }

  const outputs = [
    ['github-stats-light.svg', renderStatsSvg(metrics, 'light', 'es')],
    ['github-stats-dark.svg', renderStatsSvg(metrics, 'dark', 'es')],
    ['top-languages-light.svg', renderLanguagesSvg(metrics, 'light', 'es')],
    ['top-languages-dark.svg', renderLanguagesSvg(metrics, 'dark', 'es')],
    ['github-stats-en-light.svg', renderStatsSvg(metrics, 'light', 'en')],
    ['github-stats-en-dark.svg', renderStatsSvg(metrics, 'dark', 'en')],
    ['top-languages-en-light.svg', renderLanguagesSvg(metrics, 'light', 'en')],
    ['top-languages-en-dark.svg', renderLanguagesSvg(metrics, 'dark', 'en')],
  ];

  mkdirSync(outputDir, { recursive: true });
  for (const [filename, svgContent] of outputs) {
    writeFileSync(join(outputDir, filename), svgContent, 'utf8');
  }

  console.log(
    `Generated ${outputs.length} SVG assets in "${outputDir}" for "${username}" (${metrics.publicRepos} public repos).`
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
