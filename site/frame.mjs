// Shared public chrome and cross-domain attribution. Translated labels live with each site.
export function createFrame({ locale, nav, brand, copy, modelPagePrefix }) {
	function beat(path, source) {
		const url = new URL(path, "https://beatapi.io");
		for (const [name, value] of Object.entries({
			utm_source: "seedance-" + locale,
			utm_medium: "referral",
			utm_campaign: "seedance-api",
			utm_content: source,
		}))
			url.searchParams.set(name, value);
		return url.href.replaceAll("&", "&amp;");
	}
	const key = (id) => beat("/dashboard/apikeys?auth_locale=" + locale, id);
	const current = (model, id) => beat(modelPagePrefix(model) + model.page, id);
	const arrow = '<span aria-hidden="true">↗</span>';
	const cta = (href, label, secondary = false) =>
		`<a class="button ${secondary ? "secondary" : ""}" href="${href}">${label} <span aria-hidden="true">${href.startsWith("/") ? "→" : "↗"}</span></a>`;
	const link = (href, label) =>
		`<a class="textlink" href="${href}">${label} →</a>`;
	const logo = `<a class="brand" href="/"><span class="mark" aria-hidden="true"><i></i><i></i><i></i></span>${brand} <b>API</b></a>`;
	function layout(p) {
		return `<a class="skip" href="#main">${copy.skip}</a><header><div class="bar">${logo}<nav aria-label="${copy.menu}">${nav.map(([path, label]) => `<a ${p.path.startsWith(path) ? 'class="active"' : ""} href="${path}">${label}</a>`).join("")}</nav><a class="key" href="${key("nav")}">${copy.key} ${arrow}</a></div></header><main id="main">${p.html}</main><footer><div class="foot"><div>${logo}<p>${copy.owner}<br>${copy.modelOwner}</p></div><div>${link(beat("/" + locale + "/pricing", "footer"), copy.prices)}${link(beat("/" + locale + "/sign-in", "footer"), copy.login)}</div></div></footer>`;
	}
	return { beat, key, current, arrow, cta, link, layout };
}
