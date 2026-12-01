const budget = document.getElementById("budget");
if (budget) {
	const count = document.getElementById("count");
	const total = document.getElementById("total");
	const calculate = () => {
		const option = document.getElementById("model").selectedOptions[0];
		const price = Number(
			option.dataset[document.getElementById("resolution").value],
		);
		total.textContent =
			count.validity.valid && count.value !== ""
				? new Intl.NumberFormat("en-US", {
						style: "currency",
						currency: "USD",
					}).format(price * count.valueAsNumber)
				: budget.dataset.invalid;
	};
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
