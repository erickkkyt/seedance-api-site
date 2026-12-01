// Public BeatAPI model-page snapshots, 2026-12-02. USD for one 8 s output, no video input.
export const models = [
	{
		id: "seedance-2.5",
		name: "Seedance 2.5",
		slug: "2-5",
		rates: [0.774512, 1.5633],
		page: "/seedance-2.5-api",
		doc: "seedance-2-5",
		family: "2.5",
		seconds: "4–30",
	},
	{
		id: "seedance-2.5-flash",
		name: "Seedance 2.5 Flash",
		slug: "2-5-flash",
		rates: [0.4777, 1.027311],
		page: "/seedance-2.5-flash-api",
		doc: "seedance-2-5-flash",
		family: "2.5",
		seconds: "4–30",
	},
	{
		id: "seedance-2",
		name: "Seedance 2.0",
		slug: "2-0",
		rates: [0.508965, 1.027311],
		page: "/seedance-2-api",
		doc: "seedance-2",
		family: "2.0",
		seconds: "4–15",
	},
	{
		id: "seedance-2-fast",
		name: "Seedance 2.0 Fast",
		slug: "2-0-fast",
		rates: [0.409385, 0.826316],
		page: "/seedance-2-api?variant=seedance-2-fast",
		doc: "seedance-2-fast",
		family: "2.0",
		seconds: "4–15",
	},
	{
		id: "seedance-2-mini",
		name: "Seedance 2.0 Mini",
		slug: "2-0-mini",
		rates: [0.135995, 0.28799],
		page: "/seedance-2-mini-api",
		doc: "seedance-2-mini",
		family: "2.0",
		seconds: "4–15",
	},
];
export const benchmark = "https://beatapi.io/blog/seedance-2-5-api-pricing";
export const snapshotDate = "2026-12-02";
// Historical comparison, standard 2.5, 16:9, 720p, no reference video, USD per second.
// Non-BeatAPI rates checked November 12, BeatAPI November 15. No funding fees included.
export const comparison = [
	["BeatAPI", 0.194],
	["Volcengine Ark", 0.226],
	["BytePlus ModelArk", 0.231],
	["Replicate", 0.231],
	["OpenRouter", 0.231],
	["Cloudflare Workers AI", 0.231],
	["Kie.ai", 0.315],
	["WaveSpeed", 0.36],
	["fal", 0.462],
];
