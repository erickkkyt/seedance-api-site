import { videoRequest } from "./request.js";

const budget = document.getElementById("budget");
if (budget) {
	const count = document.getElementById("count");
	const total = document.getElementById("total");
	const model = document.getElementById("model");
	const resolution = document.getElementById("resolution");
	const sample = document.querySelector("#budget-request pre code");
	const requested = new URLSearchParams(location.search).get("model");
	if ([...model.options].some((option) => option.value === requested))
		model.value = requested;
	const presets = budget.querySelectorAll("[data-count]");
	const calculate = () => {
		for (const button of presets)
			button.setAttribute(
				"aria-pressed",
				String(count.valueAsNumber === Number(button.dataset.count)),
			);
		const option = model.selectedOptions[0];
		const price = Number(option.dataset[resolution.value]);
		sample.textContent = videoRequest(
			option.value,
			"빗길을 달리는 자동차의 낮은 추적 샷",
			resolution.selectedOptions[0].textContent,
		);
		total.textContent =
			count.validity.valid && count.value !== ""
				? new Intl.NumberFormat("en-US", {
						style: "currency",
						currency: "USD",
					}).format(price * count.valueAsNumber)
				: budget.dataset.invalid;
	};
	for (const button of presets) {
		button.addEventListener("click", () => {
			count.value = button.dataset.count;
			calculate();
		});
	}
	budget.addEventListener("input", calculate);
	budget.addEventListener("submit", (event) => event.preventDefault());
	calculate();
}
for (const button of document.querySelectorAll("[data-copy]")) {
	button.addEventListener("click", async () => {
		const code = button.closest(".code").querySelector("code");
		try {
			await navigator.clipboard.writeText(code.textContent);
			button.textContent = button.dataset.done;
		} catch {
			const range = document.createRange();
			range.selectNodeContents(code);
			const selection = window.getSelection();
			selection.removeAllRanges();
			selection.addRange(range);
			button.textContent = button.dataset.fallback;
		}
	});
}
