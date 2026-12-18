import type { McpToolDef } from '@mf/core/worker';
import { RIVALS_HEROES } from '../data/heroes';

export const SITE_MCP_QUERIES: string[] = [
  'What tier is Doctor Strange in Marvel Rivals Season 10.5?',
  'Compare Hela vs Winter Soldier in Solo Queue and Season 11',
  'List all S-Tier Strategists in Marvel Rivals Season 10.5',
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'lookup_hero_tier',
    title: 'Lookup Marvel Rivals Hero Tier & Counters',
    description:
      'Returns Season 10.5, Season 11, Solo Queue, and Lord Mastery tiers plus role, Team-Up synergy, strengths, and counters for any Marvel Rivals hero.',
    inputSchema: {
      type: 'object',
      properties: {
        hero: { type: 'string', description: 'Hero name or slug (e.g. "hela", "doctor-strange", "luna snow")' },
      },
      required: ['hero'],
    },
    handler: async (args) => {
      const q = String(args?.hero || '').toLowerCase().trim();
      const match =
        RIVALS_HEROES.find((h) => h.slug === q || h.name.toLowerCase() === q) ||
        RIVALS_HEROES.find((h) => h.name.toLowerCase().includes(q) || h.slug.includes(q));
      if (!match) {
        return { found: false, availableHeroes: RIVALS_HEROES.map((h) => h.slug) };
      }
      return {
        found: true,
        ...match,
        url: `https://rivalstiermaker.com/heroes/${match.slug}/`,
      };
    },
  },
  {
    name: 'list_role_tiers',
    title: 'List Marvel Rivals Heroes by Role & Tier',
    description: 'Lists Marvel Rivals heroes filtered by role (Vanguard, Duelist, Strategist) with their Season 10.5 and Season 11 rankings.',
    inputSchema: {
      type: 'object',
      properties: {
        role: { type: 'string', description: 'Optional role filter: Vanguard | Duelist | Strategist' },
      },
    },
    handler: async (args) => {
      const r = String(args?.role || '').toLowerCase().trim();
      const list = r ? RIVALS_HEROES.filter((h) => h.role.toLowerCase() === r) : RIVALS_HEROES;
      return {
        count: list.length,
        heroes: list.map((h) => ({
          name: h.name,
          role: h.role,
          tierS105: h.tierS105,
          tierS11: h.tierS11,
          tierSolo: h.tierSolo,
          teamUp: h.teamUp,
          url: `https://rivalstiermaker.com/heroes/${h.slug}/`,
        })),
      };
    },
  },
];
