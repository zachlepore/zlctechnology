document.querySelector("#year").textContent = new Date().getFullYear();

const menu = document.querySelector("header button");
const navigation = document.querySelector("#navigation");
const mobile = matchMedia("(max-width: 960px)");
function showMenu(open) {
  menu.hidden = !mobile.matches;
  menu.setAttribute("aria-expanded", String(open));
  navigation.hidden = mobile.matches && !open;
}
menu.onclick = () => showMenu(navigation.hidden);
navigation.onclick = () => showMenu(false);
mobile.onchange = () => showMenu(false);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && mobile.matches && !navigation.hidden) {
    showMenu(false);
    menu.focus();
  }
});
showMenu(false);

function markSection() {
  const hash = location.hash || "#home";
  for (const link of navigation.querySelectorAll("a:not(.button)")) {
    link.classList.toggle("active", link.hash === hash);
  }
}
window.addEventListener("hashchange", markSection);
markSection();

const inquiry = document.querySelector("#inquiry");
const message = inquiry.elements.namedItem("message");
const submit = inquiry.querySelector("button");
const feedback = inquiry.querySelector("[role=status]");
const submitLabel = submit.textContent;

message.addEventListener("input", () => message.setCustomValidity(""));
inquiry.addEventListener("input", () => feedback.textContent = "");
inquiry.addEventListener("submit", async event => {
  event.preventDefault();
  if (submit.disabled) return;
  if (!message.value.trim()) {
    message.setCustomValidity("Please enter a message.");
    message.reportValidity();
    return;
  }

  const data = new FormData(inquiry);
  feedback.textContent = "";
  feedback.classList.remove("error");
  submit.disabled = true;
  submit.textContent = "Sending…";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(inquiry.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: data,
      signal: controller.signal
    });
    if (!response.ok) throw new Error("Submission failed");
    inquiry.reset();
    feedback.textContent = "Thank you for reaching out. A member of the ZLC Technology team will be in touch shortly.";
  } catch {
    feedback.classList.add("error");
    feedback.textContent = "We couldn’t confirm your request. Please try again or contact John by phone or email.";
  } finally {
    clearTimeout(timeout);
    submit.disabled = false;
    submit.textContent = submitLabel;
  }
});
