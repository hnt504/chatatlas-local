// Two Claude plugins, both listed by the marketplace in .claude-plugin/:
//   plugin-local/  ChatAtlas Local. Runs the npm package at a pinned version on the user's computer.
//   plugin/        ChatAtlas, the one submitted to Anthropic's directory. The directory takes
//                  programs that run on the user's computer only from Verified organizations, so
//                  this one holds no program at all: the address of chatatlas.pro's MCP server and
//                  a skill.
// For plugin-local: A release bumps package.json first and the plugin once
// npm has the new version, so the plugin's pins all agree and never run ahead of package.json.
// server.json (the official MCP Registry) follows package.json exactly.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const root = join(import.meta.dirname, '..');
const read = (/** @type {string} */ p) => readFileSync(join(root, p), 'utf8');
const { version } = JSON.parse(read('package.json'));

/** -1, 0 or 1, comparing two plain x.y.z versions. */
const compare = (/** @type {string} */ a, /** @type {string} */ b) => {
  const [x, y] = [a, b].map((v) => v.split('.').map(Number));
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1;
  return 0;
};

test('the plugin and every pinned command agree, and never run ahead of the package', () => {
  const pinned = JSON.parse(read('plugin-local/.claude-plugin/plugin.json')).version;
  assert.ok(compare(pinned, version) <= 0, `the plugin pins ${pinned}, newer than package.json's ${version}`);
  const server = JSON.parse(read('plugin-local/.mcp.json')).mcpServers['chatatlas-local'];
  assert.equal(server.command, 'npx');
  assert.ok(server.args.includes(`chatatlas-local@${pinned}`), 'the MCP server runs the plugin version');
  for (const file of ['plugin-local/README.md', 'plugin-local/skills/chatatlas-local/SKILL.md']) {
    const pins = [...read(file).matchAll(/chatatlas-local@([0-9][^\s"`]*)/g)].map((m) => m[1]);
    assert.ok(pins.length > 0, `${file} shows the pinned command`);
    for (const pin of pins) assert.equal(pin, pinned, `${file} pins ${pin}`);
  }
});

test('the MCP Registry entry follows the package', () => {
  const pkg = JSON.parse(read('package.json'));
  const server = JSON.parse(read('server.json'));
  assert.equal(server.name, pkg.mcpName, 'the registry checks mcpName against this');
  assert.equal(server.version, version);
  assert.equal(server.packages[0].identifier, pkg.name);
  assert.equal(server.packages[0].version, version);
  assert.ok(server.description.length <= 100, 'the registry keeps descriptions short');
  assert.ok(!read('server.json').includes('\u2014'));
});

test('the plugin copy is plain, friendly and has no em dashes', () => {
  for (const file of [
    'plugin-local/README.md',
    'plugin-local/skills/chatatlas-local/SKILL.md',
    'plugin-local/.claude-plugin/plugin.json',
    'plugin/README.md',
    'plugin/skills/chatatlas/SKILL.md',
    'plugin/.claude-plugin/plugin.json',
  ]) {
    assert.ok(!read(file).includes('—'), `${file} has an em dash`);
  }
});

test('each plugin carries the square icon the directory lists', () => {
  for (const dir of ['plugin', 'plugin-local']) {
    const png = readFileSync(join(root, dir, '.claude-plugin/icon.png'));
    assert.equal(png.subarray(1, 4).toString(), 'PNG');
    const [width, height] = [png.readUInt32BE(16), png.readUInt32BE(20)];
    assert.equal(width, height);
    assert.ok(width >= 512 && width <= 2048, `${width}px`);
  }
});

/** Every file under a folder, as paths from the repository root. */
const filesUnder = (/** @type {string} */ dir) =>
  readdirSync(join(root, dir), { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => relative(root, join(e.parentPath, e.name)));

test("the directory plugin runs nothing on the user's computer", () => {
  const servers = JSON.parse(read('plugin/.mcp.json')).mcpServers;
  assert.deepEqual(servers, { chatatlas: { type: 'http', url: 'https://chatatlas.pro/mcp' } });
  const files = filesUnder('plugin').map((f) => f.split(sep).join('/'));
  assert.deepEqual(files.sort(), [
    'plugin/.claude-plugin/icon.png',
    'plugin/.claude-plugin/plugin.json',
    'plugin/.mcp.json',
    'plugin/LICENSE',
    'plugin/README.md',
    'plugin/skills/chatatlas/SKILL.md',
  ]);
  for (const file of files.filter((f) => !f.endsWith('.png'))) {
    const body = read(file);
    for (const word of [/\bnpx\b/, /\bnpm\b/, /\buvx?\b/, /\bpip\b/, /"command"/, /```sh/]) {
      assert.ok(!word.test(body), `${file} has ${word}: the directory refuses plugins that run or install a package`);
    }
  }
  // The directory's policy check also refuses web addresses, bare domains and words about
  // installing or running commands in a skill's text. They may stay in the README and in link fields.
  const skill = read('plugin/skills/chatatlas/SKILL.md');
  for (const word of [/https?:/, /\bwww\./, /\.(pro|com|io|org|net)\b/, /@/, /\binstall/i, /\bcommands?\b/i, /\bdownload/i]) {
    assert.ok(!word.test(skill), `the directory skill has ${word}: the directory refuses it`);
  }
  const manifest = JSON.parse(read('plugin/.claude-plugin/plugin.json'));
  assert.equal(manifest.name, 'chatatlas');
  for (const key of ['hooks', 'commands', 'agents', 'mcpServers', 'lspServers']) {
    assert.ok(!(key in manifest), `plugin.json has ${key}`);
  }
});

test('the marketplace lists both plugin folders', () => {
  const market = JSON.parse(read('.claude-plugin/marketplace.json'));
  assert.deepEqual(
    market.plugins.map((/** @type {{ name: string; source: string }} */ p) => [p.name, p.source]),
    [
      ['chatatlas-local', './plugin-local'],
      ['chatatlas', './plugin'],
    ],
  );
});
