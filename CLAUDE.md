# ChatAtlas Local

The free, open-source, local version of ChatAtlas (hnt504/ChatAtlas, chatatlas.pro, which is private
and paid). Imports ChatGPT/Claude exports into one SQLite file and serves it over MCP (stdio, or
Streamable HTTP on 127.0.0.1 with `mcp --http`), a CLI and a 127.0.0.1 browser view. See CONTRIBUTING.md for where things are.

- `npm run check` (prettier, `tsc` over JSDoc, `node:test`) before every push; CI runs it on
  Linux, macOS and Windows with Node 22.16, 22 and 24. Node 22.13 to 22.15 and 23 have no FTS5 in
  their SQLite, so 22.16 is the floor.
- No network, ever. MCP tools only read. One runtime dependency (fflate); keep it that way.
- Copy: plain, friendly, American English, no em dashes (tests check the MCP tool descriptions).
  Brand: "ChatAtlas" is one word; never "Atlas" alone.
- Releases: bump `version` in package.json, add to CHANGELOG.md, then publish a GitHub release
  with a new `v<version>` tag (website or `gh release create`). The release workflow builds the
  Claude Desktop extension (`npm run pack:mcpb`) and publishes to npm through npm's trusted
  publishing (no token stored). Two Claude plugins, both listed by
  `.claude-plugin/marketplace.json`. `plugin-local/` is ChatAtlas Local: it runs the npm package at
  a pinned version, so bump its `plugin.json` version and every `chatatlas-local@<version>` in
  `plugin-local/` in a follow-up once npm has the new version (`test/plugin.test.js` checks the pins
  agree and never run ahead). `plugin/` is the one submitted to Anthropic's directory, which takes
  programs that run on the user's computer only from Verified organizations: it holds only the
  address of Pro's hosted MCP server (`https://chatatlas.pro/mcp`) and a skill. Never add a
  command, hook, npx line or local MCP server to `plugin/` (a test refuses them). The release also publishes `server.json` to the official MCP Registry; its
  versions follow package.json, and `mcpName` in package.json must match its name.
- Pro's MCP server lives in hnt504/ChatAtlas `scripts/mcp/`; `src/format.js` and the tool texts
  started as copies of it. The two share the ChatAtlas backup format (`toChatAtlasBackup`).
