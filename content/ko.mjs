import { videoRequest } from "../assets/request.js";
import { origin, reviewSite } from "../site/seo.mjs";
import { createFrame } from "../site/frame.mjs";
import {
	models,
	comparison,
	comparisonDate,
	competitorDate,
	benchmark,
	snapshotDate,
} from "../site/catalog.mjs";

export const site = {
	name: (!reviewSite && origin?.hostname) || "seedanceapi.kr",
	locale: "ko",
	socialLocale: "ko_KR",
	fullTextLabel: "전체 본문",
	images: {
		chase: { width: 1280, height: 720, alt: "Seedance 2.5 Flash 영상의 빗속 자동차 추격 장면" },
		room: { width: 900, height: 506, alt: "Seedance 2.5 영상의 실내 장면" },
		serum: { width: 720, height: 1280, alt: "Seedance 2.0 Mini 상품 광고의 한 장면" },
	},
};
const nav = [
	["/models/", "모델"],
	["/pricing/", "요금·계산기"],
	["/compare/", "모델 비교"],
	["/quickstart/", "빠른 시작"],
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
		"이 사이트에서 비교한 다섯 모델의 8초 480p 공개 견적 중 비용이 가장 낮습니다.",
		"초안의 구도와 타이밍을 먼저 확인한 뒤, 선택한 컷에만 더 높은 예산을 쓰세요.",
	],
];
const workflows = [
	[
		"기존 영상을 편집하거나 이어 만들 때",
		"원본 클립을 편집하거나 뒤에 장면을 덧붙일 때는 요청의 task_type에서 작업 방식을 지정하세요. 새 장면을 만들 때도 직전 장면의 마지막 프레임을 돌려받으면 다음 컷의 시작 이미지로 쓸 수 있습니다.",
		"완성본의 구도를 먼저 확인하려면 480p 초안을 생성하세요. 7일 이내에 draft_task_id를 사용하면 같은 초안을 1080p 또는 4K로 완성할 수 있습니다.",
	],
	[
		"같은 상품으로 광고 도입부를 비교할 때",
		"상품 이미지와 영상 길이는 고정하고 첫 2초의 카메라 지시만 바꿔 보세요. 영상 참조로 카메라의 움직임을 지정할 수 있고, 시작·종료 이미지로 두 구도를 정할 수도 있습니다.",
		"출력은 최대 720p입니다. 촬영해 둔 원본 뒤에 장면을 이어 붙이거나 원본 자체를 편집해야 한다면 기본 2.5를 선택하세요.",
	],
	[
		"시작과 끝 구도가 정해진 장면",
		"제품 상자의 닫힌 모습과 열린 모습을 각각 시작·종료 프레임으로 넣고, 프롬프트에 두 구도 사이의 움직임을 적으세요. 대사와 효과음을 함께 만들 때는 generate_audio로 소리 생성을 제어할 수 있습니다.",
		"1080p 요청에는 참조 이미지 배열을 함께 쓸 수 없습니다. 납품 해상도가 정해진 프로젝트에서는 입력 방식까지 정한 뒤 견적을 비교하세요.",
	],
	[
		"시안의 카메라 움직임을 여러 번 바꿀 때",
		"같은 첫 프레임에서 정지 숏, 접근 숏, 측면 추적 숏을 각각 요청해 보세요. 한 번에 변수 하나만 바꾸면 어떤 지시가 결과에 영향을 줬는지 비교하기 쉽습니다.",
		"출력 해상도는 480p와 720p입니다. 음성 파일을 참조로 보낼 때는 이미지나 영상도 하나 이상 필요합니다.",
	],
	[
		"스토리보드 한 장면에 얼마를 쓸지 정할 때",
		"8초 480p 시안 10편의 견적은 약 $1.36입니다. 같은 조건에서 후보 장면을 여러 개 만든 뒤 채택한 장면에만 제작 예산을 더 배정할 수 있습니다.",
		"요청 본문에서 generate_audio 필드를 빼세요. Mini는 이 필드를 받지 않습니다. 소리 생성을 직접 켜거나 끄려면 2.0 Fast 또는 2.0을 선택하세요.",
	],
];
const modelTopics = [
	"영상 편집과 4K 출력",
	"광고 시안과 참조 영상",
	"시작·종료 프레임",
	"480p·720p 시안 제작",
	"저예산 콘티 제작",
];
const alternatives = [models[1], models[0], models[3], models[4], models[3]];
const modelPath = (m) => "/models/" + m.slug + "/";
const { beat, key, current, arrow, cta, link, layout } = createFrame({
	locale: "ko",
	nav,
	brand: site.name,
	copy: {
		skip: "본문으로 이동",
		menu: "주 메뉴",
		breadcrumb: "현재 위치",
		key: "API 키 발급",
		prices: "콘솔 요금표",
		login: "콘솔 로그인",
		owner:
			"키 발급과 결제는 beatapi.io에서 진행합니다. 로그인 후 콘솔은 영어로 표시될 수 있습니다.",
		modelOwner: "Seedance는 ByteDance의 영상 모델입니다.",
	},
	modelPagePrefix: (m) => (m.family === "2.5" ? "/ko" : ""),
});
export { layout };
const intro = (title, desc) =>
	`<section class="intro"><h1>${title}</h1><p>${desc}</p></section>`;
const rule = (title, href, label) =>
	`<div class="sectionhead"><h2>${title}</h2>${href ? link(href, label) : ""}</div>`;
const priceTable = () =>
	`<div class="tablebox"><table><caption>참조 영상 없이 8초 생성 · USD · ${snapshotDate}</caption><thead><tr><th>모델</th><th>480p</th><th>720p</th></tr></thead><tbody>${models.map((m) => `<tr><th><a href="${modelPath(m)}">${m.name}</a></th><td>$${m.rates[0]}</td><td>$${m.rates[1]}</td></tr>`).join("")}</tbody></table></div>`;
const flash = models.find((m) => m.id === "seedance-2.5-flash");
const standard2 = models.find((m) => m.id === "seedance-2");
const quoteNote = `<section class="prose" id="flash-vs-2"><h2>2.5 Flash와 2.0, 8초 영상 요금은 어떻게 다른가요?</h2>
<p>${snapshotDate} 공개 요금표에서 참조 영상 없이 720p 영상 한 편을 만들 때 ${flash.rates[1] === standard2.rates[1] ? `두 모델의 견적은 모두 $${flash.rates[1]}입니다.` : `2.5 Flash는 $${flash.rates[1]}, 2.0은 $${standard2.rates[1]}입니다.`} 480p에서는 각각 $${flash.rates[0]}와 $${standard2.rates[0]}입니다.</p>
<p>720p로 8초짜리 시안을 만들 때는 원하는 기능으로 고르세요. 20초 장면을 한 번에 만들려면 최대 30초를 지원하는 Flash가 맞습니다. 2.0의 지원 길이는 최대 15초입니다.</p>
<p>공개 견적 출처 · ${link(current(flash, "pricing-flash-source"), "2.5 Flash 요금표")} · ${link(current(standard2, "pricing-2-source"), "2.0 요금표 (영문)")}</p></section>`;
const pricingNoteLink = link("/pricing/#flash-vs-2", "2.5 Flash와 2.0의 8초 요금 비교");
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
const connectedRate = comparison.find(([name]) => name === "BeatAPI")[1];
const officialRate = comparison.find(
	([name]) => name === "BytePlus ModelArk",
)[1];
const savedPercent = Math.round((1 - connectedRate / officialRate) * 100);
const formatDate = (iso) =>
	new Intl.DateTimeFormat("ko-KR", {
		year: "numeric",
		month: "long",
		day: "numeric",
		timeZone: "UTC",
	}).format(new Date(iso));
const perSecondUSD = (rate) => "$" + rate.toFixed(3);
const supplierComparison = `<section id="benchmark">${rule("9개 제공사 가격 비교")}<p>Seedance 2.5 · 720p · 16:9 · 참조 영상 없는 출력 1초의 종량제 요금입니다. 이 조건에서 ${site.name}에서 이용할 수 있는 요금이 가장 낮았습니다.</p><div class="tablebox"><table><caption>2026년 11월 비교 당시 가격 · USD/초</caption><thead><tr><th>제공사</th><th>초당 요금</th><th>출처</th></tr></thead><tbody>${comparison.map(([name, rate, source]) => `<tr><th>${name === "BeatAPI" ? site.name + " 연결 요금" : name}</th><td>${rate.toFixed(3)}</td><td><a href="${source}" aria-label="${name === "BeatAPI" ? site.name : name} 요금 출처">요금 출처 ↗</a></td></tr>`).join("")}</tbody></table></div><p class="note">비교 대상 8곳은 ${formatDate(competitorDate)}, 이 사이트의 연결 요금은 ${formatDate(comparisonDate)}에 확인한 값입니다. 충전 수수료와 약정 할인은 제외했습니다. 모델별 8초 콘솔 견적은 이 표의 초당 가격을 8배 한 값과 다를 수 있습니다. <a href="${benchmark}">비교 원문 및 환율 기준 ↗</a></p></section>`;
const home = `<section class="hero"><div class="hero-copy"><p class="dateline"><time datetime="${comparisonDate}">${formatDate(comparisonDate)}</time> · 9개사 비교 · 16:9 · USD/초</p><h1>Seedance 2.5 API <span>참조 영상 없는 720p 최저가</span></h1><p>참조 영상 없이 720p 영상을 만들 때, ${site.name}에서 연결하는 요금은 1초에 <strong>${perSecondUSD(connectedRate)}</strong>였습니다. 같은 조건의 BytePlus 요금보다 약 ${savedPercent}% 낮습니다.</p><div class="actions">${cta("/pricing/#calculator", "영상 제작비 계산하기")}${link("/#benchmark", "9개사 비교 근거")}</div></div><figure class="feature"><img fetchpriority="high" width="720" height="405" src="/assets/chase.webp" alt="빗속의 다리, 거대한 실루엣을 향해 달리는 자동차"><figcaption><span>Seedance 2.5 Flash</span><a href="https://x.com/mi7_crypto/status/2120862780312191148">샘플 출처 ↗</a></figcaption></figure></section>
<section class="tape" aria-label="Seedance 2.5 요금 비교 요약"><div><small>9개사 비교 최저가</small><strong>${perSecondUSD(connectedRate)}<em> /초</em></strong></div><div><small>BytePlus 공개 요금</small><strong>${perSecondUSD(officialRate)}<em> /초</em></strong></div><div><small>같은 사양의 비용 차이</small><strong>약 ${savedPercent}%<em> 절감</em></strong></div></section><p class="note">${formatDate(comparisonDate)} 공개 요금 비교 · Seedance 2.5 · 720p · 16:9 · 참조 영상 없음. <a href="/#benchmark">비교 조건 보기 →</a></p>${supplierComparison}<section>${rule("어떤 모델로 시작할까요?", "/models/", "모델 5종 보기")}${cards()}</section>
<section class="callout"><div><small class="over">QUICKSTART</small><h2>첫 영상 요청 보내기</h2><p>API 키를 준비하고 생성 요청부터 결과 조회까지 따라 해 보세요.</p></div>${cta("/quickstart/", "시작 가이드", true)}</section>`;
const code = (s) =>
	`<div class="code"><div><span>cURL</span><button type="button" data-copy data-done="복사됨" data-fallback="선택됨 · 직접 복사">복사</button></div><pre><code>${s}</code></pre></div>`;
const selector = `<form id="budget" data-invalid="1~10,000 입력"><label>모델<select id="model">${models.map((m) => `<option value="${m.id}" data-low="${m.rates[0]}" data-high="${m.rates[1]}">${m.name}</option>`).join("")}</select></label><label>해상도<select id="resolution"><option value="low">480p</option><option value="high" selected>720p</option></select></label><label>영상 수<input id="count" type="number" min="1" max="10000" step="1" value="10"></label><div class="presets" aria-label="영상 수 예시"><span>영상 수 예시</span>${[10, 300, 3000].map((n) => `<button type="button" data-count="${n}" aria-pressed="${n === 10}">${n.toLocaleString("ko-KR")}편</button>`).join("")}</div><div class="total"><small>8초 영상 예상 총액</small><output id="total" aria-live="polite" aria-describedby="quote-basis">${"$" + (models[0].rates[1] * 10).toFixed(2)}</output><small id="quote-basis">${snapshotDate} 콘솔 견적 기준 · 11월 초당 비교표와 별도</small></div></form><details class="request-preview" id="budget-request"><summary>이 설정으로 cURL 호출 예제 보기</summary><p>요청 한 번에 8초 영상 한 편을 생성합니다. 영상 수는 예산에만 반영됩니다.</p>${code(videoRequest(models[0].id, "빗길을 달리는 자동차의 낮은 추적 샷"))}</details>`;
const pricing =
	intro(
		"Seedance API 요금표와 8초 영상 비용 계산기",
		"같은 조건으로 8초 영상 한 편과 여러 편의 예산을 계산하세요. 금액은 미국 달러 기준입니다.",
	) +
	`<section id="calculator">${rule("8초 영상 예산 계산기")}<p>8초 출력 · 참조 영상 없음 · USD. ${snapshotDate} 콘솔의 1편 견적에 영상 수를 곱합니다. 기본 2.5의 자동 비율 견적은 최대 화면 면적을 기준으로 합니다. 실제 요청의 비율과 입력 조건에 따라 금액이 달라집니다.</p>${selector}<noscript>아래 표에서 모델별 한 편 가격을 확인할 수 있습니다.</noscript>${priceTable()}</section>${quoteNote}<p class="note" id="benchmark">${link("/#benchmark", "11월 9개사 초당 요금 비교표 보기")}</p>`;
const referenceTitle =
	"Seedance 2.5 Flash에 참조 영상을 넣으면 얼마가 더 들까요?";
const reference =
	intro(
		referenceTitle,
		"Seedance 2.5 Flash로 8초짜리 720p 영상을 만드는 조건에서 참조 영상 유무에 따른 비용을 비교합니다.",
	) +
	`<section class="prose"><h2>8초짜리 참조 영상을 추가한 경우</h2><p>텍스트로만 요청하면 한 편에 $1.027311, 8초 참조 영상을 함께 보내면 $1.2474입니다. 결과 영상의 길이와 해상도가 같아도 한 편에 약 $0.22, 열 편에 약 $2.20의 차이가 생깁니다.</p><p class="note">${snapshotDate} 공개 견적. ${link(current(models[1], "reference-price"), "Flash 요금표 확인")}</p><h2>어떤 입력을 선택할까요?</h2><p>상품 사진의 첫 구도를 유지하는 것이 목적이라면 시작 이미지로 요청할 수 있습니다. 기존 촬영본의 카메라 움직임을 따라가려면 영상 참조가 적합합니다. Flash에서 참조 영상은 새 장면을 만드는 입력으로 쓰입니다.</p><h2>다른 길이로 견적을 낼 때</h2><p>출력 길이와 참조 영상 길이를 따로 기록하세요. 위 차액은 두 영상이 모두 8초일 때의 예시입니다. 3초짜리 참조나 세로 영상이라면 해당 조건으로 콘솔 견적을 다시 확인하세요.</p>${link("/compare/", "원본을 편집할 때 쓸 모델 비교")}</section>`;
const referenceLink = link(
	"/pricing/reference-video/",
	"참조 영상이 있을 때의 비용",
);
const index =
	intro(
		"Seedance API 모델 5종 선택 가이드",
		"초안의 움직임을 확인할 때와 최종 장면을 만들 때는 필요한 모델과 예산이 다릅니다.",
	) +
	'<section class="prose"><h2>Seedance API란?</h2><p>시댄스(Seedance)는 바이트댄스의 영상 생성 모델입니다. API에 장면을 글로 설명하거나 이미지를 보내면 작업 ID를 받습니다. 이 ID로 진행 상태를 조회하고 완성된 영상을 내려받을 수 있습니다.</p><p>기존 영상을 편집해야 한다면 2.5부터, 광고의 도입부를 여러 가지로 시험한다면 2.5 Flash부터 살펴보세요. 짧은 콘티의 움직임만 확인할 때는 2.0 Mini의 8초 견적을 먼저 비교할 수 있습니다.</p></section>' +
	rule("용도별 추천 모델") +
	cards() +
	`<section>${rule("모델별 선택 기준")}<p>아래 금액은 콘솔에서 확인한 8초 영상 한 편의 견적입니다. 11월 공개 요금표의 초당 최저가와 산정 조건이 달라, 초당 가격을 8배 한 값과 다를 수 있습니다.</p><div class="list">${models.map((m, i) => `<a href="${modelPath(m)}"><b>${m.name}</b><span>${details[i][0]}<small>720p · 8초 / USD ${m.rates[1]} · 참조 영상 없음 · ${snapshotDate} 콘솔 견적</small></span><i>→</i></a>`).join("")}</div><p>${pricingNoteLink}</p></section>`;
const compare =
	intro(
		"Seedance 2.5와 Flash 비교",
		"광고 시안을 여러 개 만들 때는 Flash의 비용을, 참조 영상을 편집할 때는 기본 모델의 기능을 먼저 확인하세요.",
	) +
	`<div class="twocol">${models
		.slice(0, 2)
		.map(
			(m, i) =>
				`<article><small class="over">${i ? "FLASH" : "STANDARD"}</small><h2>${m.name}</h2><p>${details[i][1]}</p><strong class="bigprice">$${m.rates[1]}</strong><small>720p · 8초 · 참조 영상 없음 · ${snapshotDate}</small><p>${details[i][2]}</p>${link(modelPath(m), "모델 상세")}</article>`,
		)
		.join(
			"",
		)}</div><section>${rule("같은 예산으로 몇 컷을 만들 수 있을까요?")}<p>이 견적으로 8초 영상 10편을 만들면 기본 모델은 약 $${(models[0].rates[1] * 10).toFixed(2)}, Flash는 약 $${(flash.rates[1] * 10).toFixed(2)}입니다. 테스트 컷을 반복하는 작업에서는 총액 차이가 약 $${(Math.abs(models[0].rates[1] - flash.rates[1]) * 10).toFixed(2)}입니다.</p>${link("/pricing/", "수량을 바꿔 예산 계산")}</section>`;
const poll = `curl "https://api.beatapi.io/v1/tasks/$TASK_ID" \\
  -H "Authorization: Bearer $SEEDANCE_API_KEY"`;
const examplePrompts = [
	"박물관의 빈 전시실에서 카메라가 조각상 주위를 천천히 돈다",
	"운동화 광고의 첫 장면. 빗물을 튀기는 발을 낮은 각도에서 따라간다",
	"닫힌 제품 상자가 열리며 은색 카메라 렌즈가 드러난다",
	"주방 선반의 유리병을 향해 카메라가 천천히 다가간다",
	"흰 배경 위의 향수병을 중심으로 천천히 화면을 당긴다",
];
const guide =
	intro(
		"Seedance API 첫 호출",
		"터미널에서 8초 영상을 요청하고 작업 ID로 결과를 확인합니다. 예제는 터미널에서 실행하며, 생성에 성공하면 연결된 계정의 잔액에서 요금이 차감됩니다.",
	) +
	`<section class="prose"><h2>1. API 키 준비</h2><p><strong>beatapi.io</strong>에서 로그인하면 영어 콘솔의 <strong>API keys</strong> 메뉴에서 키를 발급할 수 있습니다. 발급한 키는 서버나 로컬 터미널의 환경 변수 <code>SEEDANCE_API_KEY</code>에 저장하세요. 키를 웹페이지의 클라이언트 코드에 넣지 마세요.</p>${cta(key("quickstart"), "콘솔에서 API 키 발급")}<h2>2. 영상 생성 요청</h2><p>예시는 Seedance 2.5 Flash, 720p, 8초 설정입니다. 응답의 <code>data.id</code>를 복사해 환경 변수 <code>TASK_ID</code>로 지정하세요.</p>${code(videoRequest(models[1].id, "빗길을 달리는 자동차의 낮은 추적 샷"))}<h2>3. 진행 상태와 결과 확인</h2>${code(poll)}<p><code>data.status</code>가 <code>succeeded</code>이면 <code>data.output.media</code>의 각 항목에서 <code>url</code>을 확인하세요. 진행 중에는 응답의 <code>data.poll_after_seconds</code> 간격을 따르고, 실패하면 <code>data.error_code</code>와 <code>data.retryable</code>을 확인하세요. 성공 응답의 영상은 필요한 저장소에 내려받으세요.</p><p>요청이 401로 거절되면 키와 인증 헤더를 확인하세요. 상태 조회가 지연돼도 새 생성 요청을 보내면 별도 작업이 만들어질 수 있으므로, 이미 받은 작업 ID로 조회를 이어가세요.</p>${link("https://docs.beatapi.io/ko/api-reference/video-api/seedance-2-5-flash", "전체 요청 형식과 응답")}</section>`;
export const pages = [
	{
		path: "/",
		label: "홈",
		title: `Seedance 2.5 API 9개사 최저가 · 720p · 참조 영상 없음 (${comparisonDate.slice(0, 7)})`,
		description: `${formatDate(comparisonDate)} 기준, 참조 영상 없이 720p·16:9로 생성할 때 Seedance 2.5 API의 9개사 비교 최저가는 초당 ${perSecondUSD(connectedRate)}였습니다. 9개사 가격표, 모델 5종의 8초 예산과 첫 호출 예제를 확인하세요.`,
		html: home,
	},
	{
		path: "/pricing/",
		label: "요금",
		title: "Seedance API 비용 계산기 · 모델별 8초 영상 요금",
		description:
			"모델과 해상도, 영상 수를 선택하면 8초 영상 한 편과 전체 제작비를 달러로 확인할 수 있습니다. 모델별 콘솔 견적과 호출 예제도 함께 확인하세요.",
		html:
			pricing +
			`<section class="callout"><div><h2>참조 영상을 쓴다면?</h2><p>Flash에 8초짜리 참조 영상을 추가했을 때의 비용을 확인하세요.</p></div>${referenceLink}</section>`,
	},
	{
		path: "/models/",
		label: "모델",
		modelIndex: true,
		title: "Seedance API 모델 선택 가이드 · 시댄스 5종 비교",
		description:
			"Seedance 2.5, Flash, 2.0, Fast, Mini의 용도와 비용을 비교해 프로젝트에 맞는 모델을 고르세요.",
		html: index,
	},
	{
		path: "/compare/",
		label: "2.5와 Flash 비교",
		title: "Seedance 2.5 vs Flash 비용과 기능 비교",
		description:
			"같은 8초 720p 작업에서 기본 모델과 Flash의 예상 요금, 영상 편집과 초안 제작 용도를 비교합니다.",
		html:
			compare +
			`<section class="prose"><h2>Flash와 Fast는 어떻게 구분하나요?</h2><p>2.5 계열의 경량 모델 이름은 Flash입니다. Fast는 2.0 계열이며 4~15초 영상을 지원합니다. 20초짜리 광고 시안을 한 번에 요청하려면 2.5 Flash의 4~30초 범위를 확인하세요.</p>${link(modelPath(models[3]), "Seedance 2.0 Fast 조건")}<p>${referenceLink}</p>${link("/models/", "Seedance 모델 5종 비교")}</section>`,
	},
	{
		path: "/quickstart/",
		label: "첫 API 호출",
		title: "Seedance API 키 발급과 첫 cURL 요청",
		description:
			"API 키 발급, 영상 요청 전송, 작업 상태와 출력 URL 확인을 예제로 따라 해 보세요.",
		html: guide,
		article: true,
	},
	{
		path: "/pricing/reference-video/",
		label: "참조 영상 요금",
		title: "Seedance 2.5 Flash 참조 영상 요금 · 8초 예시",
		description:
			"8초 720p 출력에 8초 참조 영상을 추가하면 한 편당 얼마가 달라지는지 예산과 입력 조건을 확인하세요.",
		article: true,
		html: reference,
	},
	...models.map((m, i) => ({
		path: modelPath(m),
		label: m.name,
		model: m,
		image: visual.find((item) => item[4] === m)?.[0] ?? null,
		title: `${m.name} API 요금 · ${modelTopics[i]}`,
		description: `${m.name} API · 8초 720p 영상 한 편 USD ${m.rates[1]} (참조 영상 없음). ${details[i][0]} cURL 호출 예제와 입력 조건을 확인하세요.`,
		html:
			intro(`${m.name} API · ${modelTopics[i]}`, details[i][0]) +
			`<div class="twocol"><article><small class="over">8초 생성 요금</small><h2>720p 영상 한 편</h2><strong class="bigprice">$${m.rates[1]}</strong><p>480p 한 편은 $${m.rates[0]}입니다. 참조 영상 없는 8초 기준 · ${snapshotDate}.</p>${link("/pricing/?model=" + m.id + "#calculator", "이 모델로 예산 계산")}${m === flash || m === standard2 ? `<p>${pricingNoteLink}</p>` : ""}</article><article><small class="over">모델 선택</small><h2>어떤 작업에 적합할까요?</h2><p>${details[i][1]}</p><p>${details[i][2]}</p><code>${m.id}</code><small>지원 길이 · ${m.seconds}초</small></article></div><section class="prose"><h2>${workflows[i][0]}</h2><p>${workflows[i][1]}</p><p>${workflows[i][2]}</p></section><section class="prose"><h2>${m.name} cURL 예제</h2><p>터미널에 API 키를 설정한 뒤 아래 요청으로 720p 영상 한 편을 생성하세요. 응답의 <code>data.id</code>로 결과를 조회합니다.</p>${code(videoRequest(m.id, examplePrompts[i]))}</section><section>${rule("접속과 요금 확인")}<p>키 발급과 작업 상태 조회 방법은 시작 가이드에서 확인할 수 있습니다. 참조 영상이 포함되면 요금이 달라집니다.</p><div class="actions">${cta(current(m, "model-" + m.slug), "모델 요금표 확인" + (m.family === "2.0" ? " (영문)" : ""))}${link(modelPath(alternatives[i]), alternatives[i].name + " 요금과 비교")}${link("/quickstart/", "첫 호출 가이드")}${link("https://docs.beatapi.io/ko/api-reference/video-api/" + m.doc, "모델별 요청 필드")}</div></section>`,
	})),
];

export const notFound = {
	path: "/404.html",
	notFound: true,
	title: "페이지를 찾을 수 없습니다",
	description: "모델 목록이나 요금표에서 찾으려는 자료를 확인하세요.",
	html:
		intro(
			"페이지를 찾을 수 없습니다",
			"주소를 확인하거나 아래에서 필요한 자료를 선택하세요.",
		) +
		`<div class="actions">${cta("/models/", "모델 목록")}${link("/pricing/", "요금표")}</div>`,
};
