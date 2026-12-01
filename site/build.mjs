import { cp, mkdir, writeFile, mkdtemp, rm, rename } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { head, escape, origin, trail, absolute, mountedPath, reviewSite } from "./seo.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const locale = process.env.SITE_LOCALE || "ko";
if (!/^[a-z]{2}$/.test(locale)) throw new Error("Invalid locale");
const { pages, site, layout, notFound } = await import(
	"../content/" + locale + ".mjs"
);
const temp = await mkdtemp(path.join(root, "dist-build-"));
const readouts = pages.map(
	(p) => `- [${p.title}](${absolute(p.path)}) — ${p.description}`,
);

// Generate the text edition from the same rendered editorial content as the HTML pages.
function plainText(html) {
	return html
		.replace(/<(form|button|noscript)\b[^>]*>[\s\S]*?<\/\1>/g, "")
		.replace(
			/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g,
			(_, href, label) => label + " (" + absolute(href) + ") ",
		)
		.replace(/<\/(b|span|small|strong|i|em)>/g, " ")
		.replace(/<\/(td|th)>/g, " | ")
		.replace(
			/<\/(tr|h[1-6]|p|div|section|pre|figcaption|caption|article|figure)>|<br\s*\/?>/g,
			"\n",
		)
		.replace(/<[^>]*>/g, "")
		.replace(/&amp;/g, "&")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/\n{3,}/g, "\n\n")
		.trim();
}
try {
	await cp(path.join(root, "assets"), path.join(temp, "assets"), {
		recursive: true,
	});
	for (const p of [...pages, notFound]) {
		const crumbs = p.notFound ? [] : trail(p, pages, site.name);
		const html = `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${head(p, pages, site, crumbs)}
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/site.css"><script type="module" src="/assets/site.js"></script></head><body>${layout(p, crumbs)}</body></html>`;
		const output = path.join(
			temp,
			p.notFound ? "404.html" : p.path + "index.html",
		);
		await mkdir(path.dirname(output), { recursive: true });
		await writeFile(
			output,
			html.replace(
				/\b(href|src)="(\/[^"]*)"/g,
				(_, attr, value) => attr + '="' + mountedPath(value) + '"',
			),
		);
	}
	if (origin) {
		const urls = pages.map(
			(p) => "<url><loc>" + escape(absolute(p.path)) + "</loc></url>",
		);
		await writeFile(
			path.join(temp, "sitemap.xml"),
			'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
				urls.join("\n") +
				"\n</urlset>\n",
		);
	}
	if (origin && !reviewSite) {
		const intro = "# " + site.name + "\n\n> " + pages[0].description + "\n\n";
		await writeFile(
			path.join(temp, "llms.txt"),
			intro +
				readouts.join("\n") +
				"\n\n[" +
				site.fullTextLabel +
				"](" +
				absolute("/llms-full.txt") +
				")\n",
		);
		await writeFile(
			path.join(temp, "llms-full.txt"),
			intro +
				pages
					.map(
						(p) =>
							"## " +
							p.title +
							"\n" +
							absolute(p.path) +
							"\n\n" +
							plainText(p.html),
					)
					.join("\n\n") +
				"\n",
		);
	}
	await writeFile(
		path.join(temp, "robots.txt"),
		origin
			? "User-agent: *\nAllow: /\nSitemap: " + absolute("/sitemap.xml") + "\n"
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
