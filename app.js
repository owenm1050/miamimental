/* Builds the finder from content.js, keeps a trail so Back works, and handles the menu and the copy button. */
const finder = document.querySelector("#finder");
const menuButton = document.querySelector("#menu-button");
const nav = document.querySelector("#nav");

menuButton.onclick = () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", open);
  menuButton.textContent = open ? "Close" : "Menu";
};
nav.onclick = () => nav.classList.contains("open") && menuButton.click();

function renderScreen(id, page) {
  const isQuestion = Boolean(page.options);
  const label = isQuestion ? (page.step ? `Question ${page.step} of 3` : "All your options") : page.label;
  const dots = page.step ? `<span class="dots">${[1, 2, 3].map((n) => `<i class="${n <= page.step ? "on" : ""}"></i>`).join("")}</span>` : "";
  const links = [
    id !== "q1" && ["back", "Back"],
    !isQuestion && ["start", "Start over"],
    id !== "all" && id !== "r_crisis" && ["all", "See all options"],
  ].filter(Boolean);

  const body = isQuestion
    ? `<p class="help">${page.help}</p>
       <div class="opts">${page.options.map(([text, next, sub]) => `<button class="opt" data-go="${next}">${text}${sub ? `<small>${sub}</small>` : ""}</button>`).join("")}</div>
       <p class="tip">Not sure? Pick the closest one. You can go back.</p>`
    : `<p class="text">${page.text}</p>
       ${page.facts ? `<dl class="facts">${page.facts.map(([key, value]) => `<dt>${key}</dt><dd>${value}</dd>`).join("")}</dl>` : ""}
       <div class="actions">${page.actions.map(([text, href], i) => `<a class="btn ${i ? "ghost" : ""}" href="${href}" ${href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${text}</a>`).join("")}</div>`;

  return `<section class="screen" id="screen-${id}">
    <div class="top"><span class="label">${label}</span>${dots}</div>
    <h2 tabindex="-1">${page.title}</h2>
    ${body}
    <div class="links">${links.map(([go, text]) => `<button data-go="${go}">${text}</button>`).join("")}</div>
  </section>`;
}

finder.innerHTML = `<div class="screens">${Object.entries(quiz).map(([id, page]) => renderScreen(id, page)).join("")}</div>`;

let current = "q1";
let trail = [];

function show() {
  finder.querySelectorAll(".screen").forEach((el) => el.classList.toggle("on", el.id === `screen-${current}`));
}

finder.onclick = (event) => {
  const go = event.target.closest("[data-go]")?.dataset.go;
  if (!go) return;
  if (go === "back") current = trail.pop();
  else if (go === "start") [current, trail] = ["q1", []];
  else [trail, current] = [[...trail, current], go];
  show();
  finder.querySelector(`#screen-${current} h2`).focus({ preventScroll: true });
};

show();

const message = document.querySelector("#message");
const note = document.querySelector("#status");
if (location.protocol.startsWith("http")) message.textContent += `\n${location.origin}${location.pathname}`;

document.querySelector("#copy").onclick = () => {
  Promise.resolve()
    .then(() => navigator.clipboard.writeText(message.textContent))
    .then(
      () => (note.textContent = "Copied. Paste it into a text."),
      () => {
        getSelection().selectAllChildren(message);
        note.textContent = "Message selected. Copy it with your keyboard or long-press.";
      }
    );
};
