const contact = {
  name: "",
  email: "",
  phone: "",
  booking: ""
};

for (const address of document.querySelectorAll("address")) {
  if (contact.name) address.append(contact.name);
  function addLink(label, href) {
    const link = document.createElement("a");
    link.textContent = label;
    link.href = href;
    address.append(link);
  }
  if (contact.email) addLink(contact.email, "mailto:" + contact.email);
  if (contact.phone) addLink(contact.phone, "tel:" + contact.phone.replace(/[^+0-9]/g, ""));
  if (contact.booking.startsWith("https://")) addLink("Book a consultation", contact.booking);
  address.hidden = !address.hasChildNodes();
}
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
