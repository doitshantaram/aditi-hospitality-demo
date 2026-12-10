const yearElement = document.querySelector("#currentYear");
if (yearElement) yearElement.textContent = new Date().getFullYear();

const navigation = document.querySelector("#siteNavigation");
if (navigation && window.bootstrap) {
	navigation.querySelectorAll("a.nav-link").forEach((link) => {
		link.addEventListener("click", () => {
			if (window.innerWidth < 992) window.bootstrap.Collapse.getOrCreateInstance(navigation).hide();
		});
	});
}

const quoteDialog = document.querySelector("#quoteModal");
const quoteForm = document.querySelector("#quoteForm");
const quoteConfirmation = document.querySelector("#quoteConfirmation");
let lastQuoteTrigger = null;
let quoteCloseTimer = null;

function closeQuoteDialog() {
	if (!quoteDialog?.open || quoteDialog.classList.contains("is-closing")) return;
	quoteDialog.classList.add("is-closing");
	const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 180;
	window.clearTimeout(quoteCloseTimer);
	quoteCloseTimer = window.setTimeout(() => {
		if (quoteDialog.open) quoteDialog.close();
		quoteDialog.classList.remove("is-closing");
	}, delay);
}

function openQuoteDialog(trigger) {
	if (!quoteDialog || !quoteForm) return;
	const fromMobileNavigation = trigger.closest(".navbar-collapse") && window.innerWidth < 992;
	lastQuoteTrigger = fromMobileNavigation ? document.querySelector(".navbar-toggler") : trigger;
	quoteForm.reset();
	quoteForm.hidden = false;
	if (quoteConfirmation) quoteConfirmation.hidden = true;
	const serviceSelect = quoteForm.querySelector("select[name='service']");
	if (serviceSelect) serviceSelect.value = trigger.dataset.service || "";
	if (fromMobileNavigation && navigation && window.bootstrap) {
		const mobileCollapse = window.bootstrap.Collapse.getOrCreateInstance(navigation);
		if (navigation.classList.contains("show")) mobileCollapse.hide();
		else if (navigation.classList.contains("collapsing")) {
			navigation.addEventListener("shown.bs.collapse", () => mobileCollapse.hide(), { once: true });
		}
	}
	quoteDialog.classList.remove("is-closing");
	quoteDialog.showModal();
	document.body.classList.add("quote-open");
	window.requestAnimationFrame(() => quoteForm.querySelector("input[name='name']")?.focus());
}

document.querySelectorAll("[data-open-quote]").forEach((trigger) => {
	trigger.addEventListener("click", () => openQuoteDialog(trigger));
});

quoteDialog?.querySelectorAll("[data-close-quote]").forEach((button) => {
	button.addEventListener("click", closeQuoteDialog);
	});

quoteDialog?.addEventListener("cancel", (event) => {
	event.preventDefault();
	closeQuoteDialog();
});

document.addEventListener("keydown", (event) => {
	if (event.key === "Escape" && quoteDialog?.open) {
		event.preventDefault();
		closeQuoteDialog();
	}
});

quoteDialog?.addEventListener("click", (event) => {
	if (event.target === quoteDialog) closeQuoteDialog();
});

quoteDialog?.addEventListener("close", () => {
	document.body.classList.remove("quote-open");
	quoteDialog.classList.remove("is-closing");
	if (lastQuoteTrigger?.isConnected) lastQuoteTrigger.focus();
	lastQuoteTrigger = null;
});

document.querySelectorAll(".demo-enquiry-form").forEach((form) => {
	const phoneInput = form.querySelector("input[type='tel']");
	if (phoneInput) {
		const validatePhone = () => {
			const digitCount = phoneInput.value.replace(/\D/g, "").length;
			phoneInput.setCustomValidity(digitCount >= 10 && digitCount <= 15 ? "" : "Enter a phone number with 10 to 15 digits.");
		};
		phoneInput.addEventListener("input", validatePhone);
		form.addEventListener("reset", () => phoneInput.setCustomValidity(""));
	}
	form.addEventListener("submit", (event) => {
		event.preventDefault();
		if (form === quoteForm) {
			form.hidden = true;
			if (quoteConfirmation) quoteConfirmation.hidden = false;
			return;
		}
		const formMessage = form.querySelector("[role='status']");
		if (formMessage) formMessage.textContent = "Thank you. This demo does not send or store your enquiry.";
		form.reset();
	});
});
