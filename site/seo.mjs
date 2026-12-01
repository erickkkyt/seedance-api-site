export const origin = process.env.SITE_URL
	? new URL(process.env.SITE_URL)
	: null;
if (
	origin &&
	(origin.protocol !== "https:" ||
		origin.search ||
		origin.hash ||
		origin.username ||
		origin.password)
) {
	throw new Error("SITE_URL must be an HTTPS deployment URL");
}
export const reviewSite = process.env.SITE_REVIEW === "true";
const basePath = origin?.pathname.replace(/\/$/, "") || "";
export const mountedPath = (value) =>
	value.startsWith("/") && !value.startsWith("//") ? basePath + value : value;
export const absolute = (value) =>
	origin ? new URL(mountedPath(value), origin).href : value;
export function escape(value) {
	return String(value).replace(
		/[&<>"']/g,
		(c) =>
			({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
				c
			],
	);
}
export function trail(page, pages, siteName) {
	const paths = page.path.split("/").filter(Boolean);
	const items = [{ path: "/", name: siteName }];
	let path = "/";
	for (const part of paths) {
		path += part + "/";
		const entry = pages.find((p) => p.path === path);
		if (!entry) throw new Error("Missing parent: " + path);
		items.push({ path, name: entry.label });
	}
	return items;
}
export function head(p, pages, site, crumbs) {
	const { name, locale, socialLocale } = site;
	const title = p.title + " | " + name;
	const tags = [];
	const meta = (attr, key, value) =>
		tags.push(`<meta ${attr}="${key}" content="${escape(value)}">`);
	tags.push(`<title>${escape(title)}</title>`);
	meta("name", "description", p.description);
	if (p.notFound || !origin) meta("name", "robots", "noindex,nofollow");
	else if (reviewSite) meta("name", "robots", "noindex,follow");
	if (p.notFound) return tags.join("\n");
	meta("property", "og:type", p.article ? "article" : "website");
	meta("property", "og:locale", socialLocale);
	meta("property", "og:site_name", name);
	for (const [field, value] of [
		["title", title],
		["description", p.description],
	]) {
		meta("property", "og:" + field, value);
		meta("name", "twitter:" + field, value);
	}
	meta("name", "twitter:card", p.image === null ? "summary" : "summary_large_image");
	if (!origin) return tags.join("\n");
	const url = absolute(p.path);
	const home = absolute("/");
	const website = { "@id": home + "#website" };
	const page = { "@id": url + "#webpage" };
	const entity = { "@id": url + "#subject" };
	tags.push(`<link rel="canonical" href="${escape(url)}">`);
	meta("property", "og:url", url);
	if (p.image !== null) {
		const media = site.images[p.image || "chase"];
		const image = absolute("/assets/" + (p.image || "chase") + ".webp");
		meta("property", "og:image", image);
		meta("property", "og:image:width", media.width);
		meta("property", "og:image:height", media.height);
		meta("property", "og:image:type", "image/webp");
		meta("property", "og:image:alt", media.alt);
		meta("name", "twitter:image", image);
		meta("name", "twitter:image:alt", media.alt);
	}
	if (p.path === "/") {
		for (const [key, token] of [
			["naver-site-verification", process.env.NAVER_SITE_VERIFICATION],
			["google-site-verification", process.env.GOOGLE_SITE_VERIFICATION],
		]) {
			if (token) meta("name", key, token);
		}
	}
	const pageNode = {
		...page,
		"@type": p.modelIndex ? "CollectionPage" : "WebPage",
		name: p.title,
		description: p.description,
		url,
		inLanguage: locale,
		isPartOf: website,
	};
	const graph = [
		{ ...website, "@type": "WebSite", name, url: home, inLanguage: locale },
		pageNode,
	];
	if (crumbs.length > 1) {
		pageNode.breadcrumb = { "@id": url + "#breadcrumb" };
		graph.push({
			...pageNode.breadcrumb,
			"@type": "BreadcrumbList",
			itemListElement: crumbs.map((c, i) => ({
				"@type": "ListItem",
				position: i + 1,
				name: c.name,
				item: absolute(c.path),
			})),
		});
	}
	if (p.modelIndex) {
		pageNode.mainEntity = entity;
		graph.push({
			...entity,
			"@type": "ItemList",
			itemListElement: pages
				.filter((p) => p.model)
				.map((m, i) => ({
					"@type": "ListItem",
					position: i + 1,
					url: absolute(m.path),
					name: m.model.name,
				})),
		});
	} else if (p.model) {
		pageNode.mainEntity = entity;
		graph.push({
			...entity,
			"@type": "Service",
			name: p.model.name + " API",
			serviceType: "Video generation API",
			description: p.description,
			mainEntityOfPage: page,
		});
	} else if (p.article) {
		pageNode.mainEntity = entity;
		graph.push({
			...entity,
			"@type": "TechArticle",
			headline: p.title,
			description: p.description,
			inLanguage: locale,
			mainEntityOfPage: page,
		});
	}
	tags.push(
		'<script type="application/ld+json">' +
			JSON.stringify({
				"@context": "https://schema.org",
				"@graph": graph,
			}).replaceAll("<", "\\u003c") +
			"</script>",
	);
	return tags.join("\n");
}
