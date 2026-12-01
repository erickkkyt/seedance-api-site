import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, cp, readFile, rm, access } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const source = fileURLToPath(new URL("../", import.meta.url));
const domain = "https://test-domain.example";
test("the same catalogue renders as a single-language preview or an indexable public site", async (t) => {
	const dir = await mkdtemp(path.join(tmpdir(), "seedance-seo-"));
	t.after(() => rm(dir, { recursive: true, force: true }));
	for (const member of ["site", "content", "assets"])
		await cp(path.join(source, member), path.join(dir, member), {
			recursive: true,
		});
	const build = (SITE_URL, review = false) =>
		execFileSync(process.execPath, ["site/build.mjs"], {
			cwd: dir,
			env: {
				...process.env,
				SITE_LOCALE: "ko",
				SITE_REVIEW: String(review),
				SITE_URL,
				NAVER_SITE_VERIFICATION: "naver-demo",
			},
		});
	const read = (file) => readFile(path.join(dir, "dist", file), "utf8");
	build("");
	assert.match(await read("index.html"), /noindex,nofollow/);
	assert.doesNotMatch(await read("index.html"), /rel="canonical"/);
	assert.match(await read("robots.txt"), /Disallow: \//);
	await assert.rejects(access(path.join(dir, "dist", "sitemap.xml")));
	build(domain);
	const sitemap = await read("sitemap.xml");
	const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
	const { pages } = await import("../content/ko.mjs");
	assert.deepEqual(
		urls,
		pages.map((p) => domain + p.path),
	);
	assert.equal(new Set(urls).size, pages.length);
	const short = await read("llms.txt");
	const full = await read("llms-full.txt");
	const titles = new Set(),
		descriptions = new Set();
	for (const [i, url] of urls.entries()) {
		const route = new URL(url).pathname,
			file = await read(route + "index.html");
		assert.ok(
			short.includes("](" + url + ")") && full.includes("\n" + url + "\n"),
		);
		assert.ok(
			file.includes('<link rel="canonical" href="' + url + '">') &&
				file.includes('property="og:url" content="' + url + '"'),
		);
		assert.match(file, /<html lang="ko">/);
		assert.doesNotMatch(file, /noindex|hreflang|seedanceapi\.kr|>BeatAPI/);
		assert.equal((file.match(/<h1>/g) || []).length, 1);
		titles.add(file.match(/<title>(.*?)<\/title>/)[1]);
		descriptions.add(file.match(/name="description" content="([^"]+)"/)[1]);
		assert.equal(file.includes("naver-demo"), route === "/");
		const graph = JSON.parse(
			file.match(/application\/ld\+json">(.*?)<\/script>/)[1],
		)["@graph"];
		assert.equal(graph[0].name, new URL(domain).hostname);
		assert.equal(graph[1].url, url);
		assert.equal(graph[1].isPartOf["@id"], graph[0]["@id"]);
		if (route !== "/") {
			const trail = graph.find(
				(n) => n["@type"] === "BreadcrumbList",
			).itemListElement;
			assert.equal(trail.at(-1).item, url);
			assert.equal(trail.length, route.split("/").filter(Boolean).length + 1);
			assert.match(file, /class="breadcrumbs"/);
		}
		if (pages[i].modelIndex)
			assert.equal(
				graph.at(-1).itemListElement.length,
				pages.filter((p) => p.model).length,
			);
		if (pages[i].model) {
			assert.equal(graph.at(-1)["@type"], "Service");
			if (["seedance-2", "seedance-2-fast"].includes(pages[i].model.id)) {
				assert.doesNotMatch(file, /property="og:image"/);
				assert.match(file, /name="twitter:card" content="summary"/);
			} else {
				assert.match(file, /property="og:image:alt" content="[^"]+"/);
			}
			const body = JSON.parse(file.match(/-d '({[\s\S]+?})'/)[1]);
			assert.equal(body.model, pages[i].model.id);
			assert.deepEqual([body.resolution, body.duration], ["720p", 8]);
		}
		if (route === "/") {
			const { comparison, comparisonDate } = await import("../site/catalog.mjs");
			const rate = comparison.find(([name]) => name === "BeatAPI")[1];
			assert.ok(file.includes("$" + rate.toFixed(3)));
			assert.ok(
				file.match(/<title>(.*?)<\/title>/)[1].includes(comparisonDate.slice(0, 7)),
			);
		}
		if (route === "/pricing/") {
			assert.ok(file.includes('href="/#benchmark"'));
			assert.doesNotMatch(file, /<caption>2026년 11월/);
			assert.ok(file.includes('id="flash-vs-2"'));
			for (const model of ["2.5-flash", "2"]) {
				const { rates, page } = pages.find((p) => p.model?.id === "seedance-" + model).model;
				const note = file.split('id="flash-vs-2"')[1].split("</section>")[0];
				assert.ok(note.includes("$" + rates[0]) && note.includes("$" + rates[1]));
				assert.ok(note.includes(page + "?utm_"));
			}
		}
		if (route === "/") {
			assert.match(pages[i].description, /참조 영상 없이/);
			const { comparison } = await import("../site/catalog.mjs");
			for (const [, , source] of comparison)
				assert.ok(file.includes('href="' + source + '"'));
		}
		for (const [, ref] of file.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
			const { pathname, hash } = new URL(ref, domain);
			const dest = pathname.endsWith("/") ? pathname + "index.html" : pathname;
			await access(path.join(dir, "dist", dest));
			if (hash)
				assert.ok((await read(dest)).includes('id="' + hash.slice(1) + '"'));
		}
	}
	assert.equal(titles.size, pages.length);
	assert.equal(descriptions.size, pages.length);
	assert.match(await read("404.html"), /noindex,nofollow/);
	assert.ok(
		(await read("robots.txt")).includes("Sitemap: " + domain + "/sitemap.xml"),
	);
	assert.ok(full.includes("seedance-2.5-flash") && full.includes("$1.2474"));
	assert.ok(full.includes(domain + "/models/2-5-flash/"));
	assert.ok(full.includes(" (" + domain + "/models/2-5-flash/)"));
	assert.doesNotMatch(full, /Seedance 2\.5여러|견적→Seedance/);
	const project = domain + "/seedance-api-site";
	build(project, true);
	for (const page of pages) {
		const html = await read(page.path + "index.html");
		assert.ok(html.includes('href="' + project + page.path + '"'));
		assert.match(html, /name="robots" content="noindex,follow"/);
		for (const [, ref] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
			assert.ok(ref.startsWith("/seedance-api-site/"), ref);
			const file = new URL(ref, domain).pathname.slice(
				"/seedance-api-site/".length,
			);
			await access(
				path.join(
					dir,
					"dist",
					file === "" || file.endsWith("/") ? file + "index.html" : file,
				),
			);
		}
		assert.ok(html.includes('href="https://beatapi.io/ko/sign-in?'));
	}
	assert.ok(
		(await read("sitemap.xml")).includes("<loc>" + project + "/pricing/</loc>"),
	);
	for (const file of ["llms.txt", "llms-full.txt"])
		await assert.rejects(read(file), { code: "ENOENT" });
});
