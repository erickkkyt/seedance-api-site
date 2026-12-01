import { cp, mkdir, writeFile, mkdtemp, rm, rename } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const locale = process.env.SITE_LOCALE || "ko";
if (!/^[a-z]{2}$/.test(locale)) throw new Error("Invalid locale");
const { pages, layout, siteName } = await import(
	"../content/" + locale + ".mjs"
);
const origin = process.env.SITE_URL ? new URL(process.env.SITE_URL) : null;
if (
	origin &&
	(origin.protocol !== "https:" || origin.href !== origin.origin + "/")
)
	throw new Error("SITE_URL must be a bare HTTPS origin");
const escape = (s) =>
	String(s).replace(
		/[&<>"']/g,
		(c) =>
			({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
				c
			],
	);
const temp = await mkdtemp(path.join(root, "dist-build-"));
try {
	await cp(path.join(root, "assets"), path.join(temp, "assets"), {
		recursive: true,
	});
	for (const p of pages) {
		const url = origin ? origin.origin + p.path : "";
		const graph = [
			{
				"@type": p.type || "WebPage",
				name: p.title,
				description: p.description,
				inLanguage: locale,
				url,
				isPartOf: { "@type": "WebSite", name: siteName, url: origin?.origin },
				publisher: {
					"@type": "Organization",
					name: "BeatAPI",
					url: "https://beatapi.io",
				},
			},
		];
		if (url && p.path !== "/")
			graph.push({
				"@type": "BreadcrumbList",
				itemListElement: [
					{
						"@type": "ListItem",
						position: 1,
						name: siteName,
						item: origin.origin + "/",
					},
					{ "@type": "ListItem", position: 2, name: p.title, item: url },
				],
			});
		const seo = url
			? '<link rel="canonical" href="' +
				escape(url) +
				'"><meta property="og:url" content="' +
				escape(url) +
				'"><meta property="og:image" content="' +
				origin.origin +
				'/assets/chase.webp"><script type="application/ld+json">' +
				JSON.stringify({
					"@context": "https://schema.org",
					"@graph": graph,
				}).replace(/</g, "\\u003c") +
				"</script>"
			: '<meta name="robots" content="noindex,nofollow">';
		const html =
			'<!doctype html><html lang="' +
			locale +
			'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
			escape(p.title) +
			" | " +
			siteName +
			'</title><meta name="description" content="' +
			escape(p.description) +
			'"><meta property="og:type" content="website"><meta property="og:title" content="' +
			escape(p.title) +
			'"><meta property="og:description" content="' +
			escape(p.description) +
			'">' +
			seo +
			'<link rel="stylesheet" href="/assets/site.css"><script defer src="/assets/site.js"></script></head><body>' +
			layout(p) +
			"</body></html>";
		const dir = path.join(temp, p.path);
		await mkdir(dir, { recursive: true });
		await writeFile(path.join(dir, "index.html"), html);
	}
	if (origin)
		await writeFile(
			path.join(temp, "sitemap.xml"),
			'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
				pages
					.map(
						(p) =>
							"<url><loc>" + escape(origin.origin + p.path) + "</loc></url>",
					)
					.join("") +
				"</urlset>",
		);
	await writeFile(
		path.join(temp, "robots.txt"),
		origin
			? "User-agent: *\nAllow: /\nSitemap: " + origin.origin + "/sitemap.xml\n"
			: "User-agent: *\nDisallow: /\n",
	);
	await rm(path.join(root, "dist"), { recursive: true, force: true });
	await rename(temp, path.join(root, "dist"));
	console.log(
		locale,
		pages.length,
		"static pages;",
		origin?.origin || "local preview",
	);
} finally {
	await rm(temp, { recursive: true, force: true });
}
