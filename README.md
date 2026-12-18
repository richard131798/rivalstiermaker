# Rivals Tier Maker

Build, customize, and export Marvel Rivals tier lists for Season 10.5, Season 11, Solo Queue, and Lord Mastery. Drag 36 heroes into S–D tiers and download 1200x630 PNG cards free.

**Live Web App:** [https://rivalstiermaker.com/](https://rivalstiermaker.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://rivalstiermaker.com/mcp` (server card: `https://rivalstiermaker.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://rivalstiermaker.com/
