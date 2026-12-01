import { createFrame } from "../site/frame.mjs";
import {
	models,
	comparison,
	benchmark,
	snapshotDate,
} from "../site/catalog.mjs";

export const siteName = "Seedance API 가이드";
const nav = [
	["/models/", "모델"],
	["/pricing/", "요금"],
	["/compare/", "모델 비교"],
	["/quickstart/", "시작 가이드"],
];
const details = [
	[
		"여러 장면을 한 편의 영상으로 연결하거나 참조 영상을 편집할 때 선택하세요.",
		"참조 영상 편집과 고해상도 결과물이 필요한 최종 제작에 적합합니다.",
		"광고의 배경이나 카메라 움직임을 바꾸고, 시작·종료 프레임으로 장면의 흐름을 정하세요.",
	],
	[
		"짧은 시간에 여러 광고 시안을 비교할 때 쓰는 2.5 모델입니다.",
		"최대 720p에서 4~30초의 시안을 만듭니다. 참조 영상으로 움직임을 지정할 수 있습니다.",
		"같은 상품의 오프닝을 여러 가지로 시험해 보세요. 기존 영상을 편집하거나 연장하려면 기본 2.5를 선택하세요.",
	],
	[
		"텍스트와 이미지로 장면을 만들고 시작·종료 프레임을 지정할 수 있습니다.",
		"4~15초 장면에서 높은 해상도와 참조 자료가 필요할 때 적합합니다.",
		"첫 장면과 마지막 장면이 정해진 스토리보드에서 전환과 카메라 방향을 점검하세요.",
	],
	[
		"낮은 비용으로 장면의 움직임을 반복해서 확인하는 2.0 모델입니다.",
		"480p 또는 720p로 여러 구도를 검토할 때 사용하세요.",
		"같은 입력 이미지에서 프롬프트의 카메라 지시만 바꿔 움직임을 비교하세요.",
	],
	[
		"짧은 아이디어와 프롬프트를 적은 예산으로 검토하는 모델입니다.",
		"아래 다섯 모델의 8초 480p 공개 견적 중 비용이 가장 낮습니다.",
		"초안의 구도와 타이밍을 먼저 확인한 뒤, 선택한 컷에만 더 높은 예산을 쓰세요.",
	],
];
const modelPath = (m) => "/models/" + m.slug + "/";
const { beat, key, current, arrow, cta, link, layout } = createFrame({
	locale: "ko",
	nav,
	brand: "Seedance",
	copy: {
		skip: "본문으로 이동",
		menu: "주 메뉴",
		key: "API 키 받기",
		prices: "BeatAPI 요금",
		login: "BeatAPI 로그인",
		owner: "BeatAPI가 운영하는 한국어 가이드입니다.",
		modelOwner: "Seedance는 ByteDance의 영상 모델입니다.",
	},
	modelPagePrefix: (m) => (m.family === "2.5" ? "/ko" : ""),
});
export { layout };
const intro = (parent, title, desc) =>
	`<section class="intro"><a class="back" href="/">홈</a> <span class="crumb">/ ${parent}</span><h1>${title}</h1><p>${desc}</p></section>`;
const rule = (title, href, label) =>
	`<div class="sectionhead"><h2>${title}</h2>${href ? link(href, label) : ""}</div>`;
const priceTable = () =>
	`<div class="tablebox"><table><caption>참조 영상 없이 8초 생성 · USD · ${snapshotDate}</caption><thead><tr><th>모델</th><th>480p</th><th>720p</th></tr></thead><tbody>${models.map((m) => `<tr><th><a href="${modelPath(m)}">${m.name}</a></th><td>$${m.rates[0]}</td><td>$${m.rates[1]}</td></tr>`).join("")}</tbody></table></div>`;
const visual = [
	[
		"room",
		"Seedance 2.5로 만든 실내 장면",
		"Seedance 2.5",
		"참조 영상 편집과 최종 제작",
		models[0],
	],
	[
		"chase",
		"빗속 다리 위를 질주하는 자동차",
		"Seedance 2.5 Flash",
		"다양한 구도와 광고 시안",
		models[1],
	],
	[
		"serum",
		"제품을 소개하는 광고 영상의 한 장면",
		"Seedance 2.0 Mini",
		"저비용 스토리보드",
		models[4],
	],
];
const cards = () =>
	`<div class="cards">${visual.map(([img, alt, name, tag, m]) => `<a class="card" href="${modelPath(m)}"><img src="/assets/${img}.webp" loading="lazy" width="480" height="260" alt="${alt}"><div><small>${tag}</small><h3>${name} <span>↗</span></h3></div></a>`).join("")}</div>`;
const home = `<div class="strap"><span class="indicator"></span>한국어 개발자 가이드 <span class="slash">/</span> <span>BeatAPI</span></div><section class="hero"><div class="hero-copy"><div class="mono over">SEEDANCE / VIDEO API</div><h1>Seedance API<span>더 낮은 요금으로.</span></h1><p>같은 모델로 영상을 만들 때 얼마가 들까요?<br>9개 제공사의 요금을 비교하고, 내 작업에 맞는 모델과 호출 예제를 확인하세요.</p><div class="actions">${cta("/pricing/", "요금 비교하기")}${link("/quickstart/", "첫 API 호출")}</div></div><figure class="feature"><img fetchpriority="high" width="720" height="405" src="/assets/chase.webp" alt="빗속의 다리, 거대한 실루엣을 향해 달리는 자동차"><figcaption><span>Seedance 2.5 Flash</span><a href="https://x.com/mi7_crypto/status/2120862780312191148">샘플 출처 ↗</a></figcaption></figure></section>
<section class="tape" aria-label="Seedance 2.5 요금 비교 요약"><div><small>9개사 비교 최저가</small><strong>$0.194<em> /초</em></strong></div><div><small>BytePlus 공개 요금</small><strong>$0.231<em> /초</em></strong></div><div><small>같은 사양의 비용 차이</small><strong>약 16%<em> 절감</em></strong></div></section><p class="note">2026년 11월 공개 요금 비교 · Seedance 2.5 · 720p · 16:9 · 참조 영상 없음. <a href="/pricing/#benchmark">비교 조건 보기 →</a></p><section>${rule("어떤 모델로 시작할까요?", "/models/", "모델 5종 보기")}${cards()}</section>
<section class="callout"><div><small class="over">QUICKSTART</small><h2>첫 영상 요청 보내기</h2><p>API 키를 준비하고 생성 요청부터 결과 조회까지 따라 해 보세요.</p></div>${cta("/quickstart/", "시작 가이드", true)}</section>`;
const selector = `<form id="budget" data-invalid="1~10,000 입력"><label>모델<select id="model">${models.map((m) => `<option data-low="${m.rates[0]}" data-high="${m.rates[1]}">${m.name}</option>`).join("")}</select></label><label>해상도<select id="resolution"><option value="low">480p</option><option value="high" selected>720p</option></select></label><label>영상 수<input id="count" type="number" min="1" max="10000" step="1" value="10"></label><div class="total"><small>8초 영상 예상 총액</small><output id="total" aria-live="polite">$15.63</output></div></form>`;
const pricing =
	intro(
		"요금",
		"Seedance API 요금",
		"같은 조건으로 8초 영상 한 편과 여러 편의 예산을 계산하세요. 금액은 미국 달러 기준입니다.",
	) +
	`<section>${rule("영상 제작 예산")}<p>16:9 · 8초 · 참조 영상 없음. 2026년 12월 2일 BeatAPI 모델 페이지의 공개 견적을 기준으로 계산합니다.</p>${selector}<noscript>아래 표에서 모델별 한 편 가격을 확인할 수 있습니다.</noscript>${priceTable()}</section><section id="benchmark">${rule("9개 제공사 가격 비교")}<p>Seedance 2.5 · 720p · 16:9 · 참조 영상 없는 출력 1초의 종량제 요금입니다. 이 조건에서 BeatAPI가 가장 저렴했습니다.</p><div class="tablebox"><table><caption>2026년 11월 비교 당시 가격 · USD/초</caption><thead><tr><th>제공사</th><th>초당 요금</th></tr></thead><tbody>${comparison.map(([name, rate]) => `<tr><th>${name}</th><td>$${rate.toFixed(3)}</td></tr>`).join("")}</tbody></table></div><p class="note">타사 11월 12일, BeatAPI 11월 15일 기준. 충전 수수료와 약정 할인은 제외했습니다. 위 예산 계산기는 12월 견적을 사용합니다. <a href="${benchmark}">비교 원문 및 환율 기준 ↗</a></p></section>`;
const index =
	intro(
		"모델",
		"Seedance 모델 선택",
		"초안의 움직임을 확인할 때와 최종 장면을 만들 때는 필요한 모델과 예산이 다릅니다.",
	) +
	cards() +
	`<section>${rule("모델별 선택 기준")}<div class="list">${models.map((m, i) => `<a href="${modelPath(m)}"><b>${m.name}</b><span>${details[i][0]}</span><i>→</i></a>`).join("")}</div></section>`;
const compare =
	intro(
		"모델 비교",
		"Seedance 2.5와 Flash 비교",
		"광고 시안을 여러 개 만들 때는 Flash의 비용을, 참조 영상을 편집할 때는 기본 모델의 기능을 먼저 확인하세요.",
	) +
	`<div class="twocol">${models
		.slice(0, 2)
		.map(
			(m, i) =>
				`<article><small class="over">${i ? "FLASH" : "STANDARD"}</small><h2>${m.name}</h2><p>${details[i][1]}</p><strong class="bigprice">$${m.rates[1]}</strong><small>720p · 8초 · 참조 영상 없음</small><p>${details[i][2]}</p>${link(modelPath(m), "모델 상세")}</article>`,
		)
		.join(
			"",
		)}</div><section>${rule("같은 예산으로 몇 컷을 만들 수 있을까요?")}<p>이 견적으로 8초 영상 10편을 만들면 기본 모델은 약 $15.63, Flash는 약 $10.27입니다. 테스트 컷을 반복하는 작업에서는 총액 차이가 약 $5.36입니다.</p>${link("/pricing/", "수량을 바꿔 예산 계산")}</section>`;
const request = `curl -X POST https://api.beatapi.io/v1/videos/tasks \\
  -H "Authorization: Bearer $BEATAPI_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "seedance-2.5-flash",
    "prompt": "빗길을 달리는 자동차의 낮은 추적 샷",
    "duration": 8,
    "aspect_ratio": "16:9",
    "resolution": "720p"
  }'`;
const poll = `curl "https://api.beatapi.io/v1/tasks/$TASK_ID" \\
  -H "Authorization: Bearer $BEATAPI_API_KEY"`;
const code = (s) =>
	`<div class="code"><div><span>cURL</span><button type="button" data-copy data-done="복사됨" data-fallback="선택됨 · 직접 복사">복사</button></div><pre><code>${s}</code></pre></div>`;
const guide =
	intro(
		"시작 가이드",
		"Seedance API 첫 호출",
		"터미널에서 8초 영상을 요청하고 작업 ID로 결과를 확인합니다. 실제 호출은 BeatAPI 잔액을 사용합니다.",
	) +
	`<section class="prose"><h2>1. API 키 준비</h2><p>BeatAPI에서 API 키를 발급하고 서버나 로컬 터미널의 환경 변수 <code>BEATAPI_API_KEY</code>에 저장하세요. 키를 웹페이지의 클라이언트 코드에 넣지 마세요.</p>${cta(key("quickstart"), "BeatAPI에서 키 받기")}<h2>2. 영상 생성 요청</h2><p>예시는 Seedance 2.5 Flash, 720p, 8초 설정입니다. 응답의 <code>data.id</code>를 복사해 환경 변수 <code>TASK_ID</code>로 지정하세요.</p>${code(request)}<h2>3. 진행 상태와 결과 확인</h2>${code(poll)}<p><code>data.status</code>가 <code>succeeded</code>이면 <code>data.output.media</code>의 각 항목에서 <code>url</code>을 확인하세요. 진행 중에는 응답의 <code>poll_after_seconds</code> 간격을 따르고, 실패하면 오류 정보를 확인하세요.</p><p>401은 키와 인증 헤더를, 429는 재시도 간격을 먼저 확인하세요.</p>${link("https://docs.beatapi.io/ko/api-reference/video-api/seedance-2-5-flash", "전체 요청 형식과 응답")}</section>`;
export const pages = [
	{
		path: "/",
		title: "Seedance API 요금 비교와 한국어 개발 가이드",
		description:
			"Seedance API 9개사 가격 비교, 5개 모델의 8초 영상 예산, 한국어 cURL 접속 예제를 확인하세요.",
		html: home,
	},
	{
		path: "/pricing/",
		title: "Seedance API 가격 비교 및 영상 예산 계산기",
		description:
			"모델과 해상도를 선택해 8초 영상의 배치 비용을 계산하고 9개 제공사의 720p 요금을 비교하세요.",
		html: pricing,
	},
	{
		path: "/models/",
		title: "Seedance 모델 5종 선택 가이드",
		description:
			"Seedance 2.5, Flash, 2.0, Fast, Mini의 용도와 비용을 비교해 프로젝트에 맞는 모델을 고르세요.",
		html: index,
	},
	{
		path: "/compare/",
		title: "Seedance 2.5 vs Flash 비용과 기능 비교",
		description:
			"같은 8초 720p 작업에서 기본 모델과 Flash의 예상 요금, 영상 편집과 초안 제작 용도를 비교합니다.",
		html: compare,
	},
	{
		path: "/quickstart/",
		title: "Seedance API 키 발급과 첫 cURL 요청",
		description:
			"BeatAPI 키 준비, 영상 요청 전송, 작업 상태와 출력 URL 확인을 예제로 따라 해 보세요.",
		html: guide,
		type: "TechArticle",
	},
	...models.map((m, i) => ({
		path: modelPath(m),
		title: m.name + " API 요금과 사용 조건",
		description: details[i][0],
		html:
			intro("모델", m.name + " API", details[i][0]) +
			`<div class="twocol"><article><small class="over">8초 생성 요금</small><h2>720p 영상 한 편</h2><strong class="bigprice">$${m.rates[1]}</strong><p>480p 한 편은 $${m.rates[0]}입니다. 참조 영상 없는 8초 기준 · ${snapshotDate}.</p>${link("/pricing/", "여러 편의 예산 계산")}</article><article><small class="over">모델 선택</small><h2>어떤 작업에 적합할까요?</h2><p>${details[i][1]}</p><p>${details[i][2]}</p><code>${m.id}</code><small>지원 길이 · ${m.seconds}초</small></article></div><section>${rule("접속과 요금 확인")}<p>모델 ID를 요청 본문에 넣어 작업을 생성한 뒤 결과를 조회하세요. 참조 영상이 포함되면 요금이 달라집니다.</p><div class="actions">${cta(current(m, "model-" + m.slug), "BeatAPI 현재 요금" + (m.family === "2.0" ? " (영문)" : ""))}${link("/quickstart/", "첫 호출 가이드")}</div></section>`,
	})),
];
