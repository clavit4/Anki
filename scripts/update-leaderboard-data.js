#!/usr/bin/env node
'use strict';

// Fetches guildstats.eu's guild activity log SERVER-SIDE (run by
// .github/workflows/update-leaderboard.yml on a schedule) -- a server
// making this request isn't a browser, so it isn't subject to CORS at
// all. Writes games/leaderboard-data.json, which games/leaderboard.html
// then just reads as a same-origin static file: no CORS, no public
// proxy, no client-side fetch of guildstats.eu at all. See CLAUDE.md's
// "games/leaderboard.html" section for the full history of why this
// replaced the earlier proxy-based approach.
//
// Deliberately no npm dependencies, matching this repo's no-build-step
// convention (see CLAUDE.md) -- uses Node's built-in `fetch` (Node 18+)
// and a regex-based parser instead of a DOM library.

const fs = require('fs');
const path = require('path');

const GUILD_LOG_BASE = 'https://guildstats.eu/include/guild/log_data.php';
const GUILD_NAME = 'Above';
const LOG_QUERY_PARAMS = 'fm=1&fd=0&fl=1'; // from the user-supplied sample URLs, unchanged
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_PAGES = 40; // safety cap -- normal guild activity needs far fewer pages to span a week
const OUTPUT_PATH = path.join(__dirname, '..', 'games', 'leaderboard-data.json');

// guildstats.eu returned HTTP 403 to Node's default fetch (no headers
// at all) when this first ran as a GitHub Action -- a basic WAF/proxy
// rule rejecting requests with no User-Agent, not an auth issue.
// Identifies this script honestly as a bot (not impersonating a
// browser) -- same convention as e.g. Googlebot's own User-Agent
// string naming itself and linking back to information about it.
const REQUEST_HEADERS = {
  'User-Agent': 'AnkiLeaderboardBot/1.0 (+https://github.com/clavit4/Anki; personal guild-activity leaderboard)',
  'Accept': 'text/html',
};

// Scopes the raw response down to just the mobile stacked-feed markup
// (div.divide-y ... up to the following desktop <table>) -- the same
// entries appear twice in the full response (once per breakpoint
// variant) and parsing both would double-count every row. No DOM
// library available without adding a dependency, so this just slices
// the string between known anchors instead of walking a real DOM.
function extractMobileSection(html) {
  const start = html.indexOf('divide-y');
  if (start === -1) return '';
  const tableIdx = html.indexOf('<table', start);
  return tableIdx === -1 ? html.slice(start) : html.slice(start, tableIdx);
}

// Parses one log_data.php response into { entries, nextStart }, same
// shape/semantics as the client-side parser this replaced (see git
// history / CLAUDE.md) -- just regex-based instead of DOMParser-based
// since Node has no built-in DOM parser.
function parseLogFragment(html) {
  const section = extractMobileSection(html);
  const rows = section.split('py-2">').slice(1); // first chunk before the first row is boilerplate, not a row
  const entries = [];
  for (const row of rows) {
    const iconMatch = row.match(/fa-(caret-up|sign-out-alt)/);
    const nameMatch = row.match(/href="character\/[^"]*"[^>]*>([^<]+)</);
    const timeMatch = row.match(/(\d{4}-\d{2}-\d{2} \d{2}:\d{2})/);
    const levelMatch = row.match(/lvl\s*(\d+)/i);
    if (!iconMatch || !nameMatch || !timeMatch || !levelMatch) continue;
    entries.push({
      name: nameMatch[1].trim(),
      time: timeMatch[1],
      level: parseInt(levelMatch[1], 10),
      isLevelUp: iconMatch[1] === 'caret-up',
    });
  }
  const nextStartMatch = html.match(/data-next-start="(\d+)"/);
  return { entries, nextStart: nextStartMatch ? nextStartMatch[1] : null };
}

function toTimestamp(timeStr) {
  return new Date(timeStr.replace(' ', 'T')).getTime();
}

// Fetches successive pages (start=0, then whatever data-next-start says
// each time) until the oldest entry on a page is more than 7 days old,
// the log runs out, or MAX_PAGES is hit -- matching the user's own "etc
// hasta que sea mas de una semana."
async function fetchRecentLogEntries() {
  const cutoff = Date.now() - SEVEN_DAYS_MS;
  let all = [];
  let start = 0;
  for (let page = 1; page <= MAX_PAGES; page++) {
    const url = `${GUILD_LOG_BASE}?guild=${encodeURIComponent(GUILD_NAME)}&page=${page}&${LOG_QUERY_PARAMS}&start=${start}`;
    const res = await fetch(url, { headers: REQUEST_HEADERS });
    if (!res.ok) throw new Error(`HTTP ${res.status} fetching page ${page}`);
    const html = await res.text();
    const parsed = parseLogFragment(html);
    if (parsed.entries.length === 0) break;
    all = all.concat(parsed.entries);
    const oldestOnPage = parsed.entries[parsed.entries.length - 1];
    if (toTimestamp(oldestOnPage.time) < cutoff) break;
    if (!parsed.nextStart) break;
    start = parseInt(parsed.nextStart, 10);
  }
  return all.filter((e) => toTimestamp(e.time) >= cutoff);
}

// Per character: fromLevel/toLevel span the actual level-up entries
// seen in the window (toLevel = highest level reached, fromLevel = one
// below the lowest level-up seen -- i.e. the level they were at right
// before their first level-up inside the window), shown as e.g.
// "216 > 243" per the user's own requested format. `levels` (toLevel -
// fromLevel) is what the leaderboard is still ranked by, same metric
// as before -- Tibia always levels up one level at a time, confirmed
// from the original pasted sample where every character's consecutive
// level-up entries increment the shown level by exactly 1, so this is
// equivalent to counting level-up entries but also gives real
// before/after numbers to display. See CLAUDE.md for the full
// reasoning.
function buildLeaderboard(entries) {
  const levelsByName = {};
  for (const e of entries) {
    if (!e.isLevelUp) continue;
    if (!levelsByName[e.name]) levelsByName[e.name] = [];
    levelsByName[e.name].push(e.level);
  }
  return Object.keys(levelsByName)
    .map((name) => {
      const seen = levelsByName[name];
      const toLevel = Math.max(...seen);
      const fromLevel = Math.min(...seen) - 1;
      return { name, fromLevel, toLevel, levels: toLevel - fromLevel };
    })
    .sort((a, b) => b.levels - a.levels || a.name.localeCompare(b.name));
}

async function main() {
  const entries = await fetchRecentLogEntries();
  const leaderboard = buildLeaderboard(entries);
  const output = {
    generatedAt: new Date().toISOString(),
    guild: GUILD_NAME,
    windowDays: 7,
    leaderboard,
  };
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(output, null, 2) + '\n');
  console.log(`Wrote ${leaderboard.length} leaderboard entries to ${OUTPUT_PATH}`);
}

if (require.main === module) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

module.exports = { parseLogFragment, buildLeaderboard, toTimestamp, fetchRecentLogEntries };
