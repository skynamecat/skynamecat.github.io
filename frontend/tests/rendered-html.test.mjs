import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

const outputRoot = new URL("../out/", import.meta.url);

test("exports the homepage as static HTML", async () => {
  const html = await readFile(new URL("index.html", outputRoot), "utf8");

  assert.match(html, /<title>skynamecat — 数字世界里的安静角落<\/title>/);
  assert.match(html, /在数字世界里/);
  assert.match(html, /安静的地方/);
  assert.doesNotMatch(html, /庞菠菠|blindbox|pangbobo|<canvas/);
  assert.match(html, /https:\/\/www.skynamecat.dpdns.org/);
  assert.doesNotMatch(html, /客服邮箱/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/);
  await access(new URL("og.png", outputRoot));
});

test("exports the custom 404 page", async () => {
  const html = await readFile(new URL("404.html", outputRoot), "utf8");

  assert.match(html, /404/);
  assert.match(html, /也许页面搬走了/);
  assert.match(html, /回到安静的地方/);
  assert.doesNotMatch(html, /这里暂时没有留下足迹/);
});

test("keeps model resources without publishing the removed experience", async () => {
  await assert.rejects(access(new URL("blindbox/index.html", outputRoot)));
  await access(new URL("pangbobo/pangbobo.glb", outputRoot));
  const chunks = await readdir(new URL("_next/static/chunks/", outputRoot));
  for (const name of chunks.filter((name) => name.endsWith(".js"))) {
    const script = await readFile(new URL(`_next/static/chunks/${name}`, outputRoot), "utf8");
    assert.doesNotMatch(script, /\/api\/v1\/chat|pangbobo-actions|GLTFLoader|WebGLRenderer/);
  }
});
