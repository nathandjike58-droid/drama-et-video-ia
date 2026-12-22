const episodeGrid = document.querySelector("#episodeGrid");
const dialog = document.querySelector("#episodeDialog");
const dialogEyebrow = document.querySelector("#dialogEyebrow");
const dialogTitle = document.querySelector("#dialogTitle");
const dialogText = document.querySelector("#dialogText");

for (let number = 1; number <= 22; number += 1) {
  const locked = number > 4;
  const episode = document.createElement("button");
  episode.type = "button";
  episode.className = `episode${locked ? " episode--locked" : ""}`;
  episode.dataset.number = number;
  episode.innerHTML = `
    <div class="episode__top">
      <span class="episode__number">${String(number).padStart(2, "0")}</span>
      <span class="episode__status" aria-label="${locked ? "Accès payant" : "Accès gratuit"}">${locked ? "🔒" : "→"}</span>
    </div>
    <h3>${locked ? "Accès payant" : `Partie ${number}`}</h3>
  `;
  episodeGrid.appendChild(episode);
}

episodeGrid.addEventListener("click", (event) => {
  const episode = event.target.closest(".episode");
  if (!episode) return;

  const number = Number(episode.dataset.number);
  const locked = number > 4;

  dialogEyebrow.textContent = locked ? "Accès premium" : "Lecture gratuite";
  dialogTitle.textContent = `Partie ${number}`;
  dialogText.textContent = locked
    ? "Cette partie est réservée aux lecteurs abonnés. Choisis un accès ci-dessous pour la recevoir sur WhatsApp."
    : "Le contenu de cette partie sera disponible ici prochainement.";

  dialog.showModal();
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const codeToggle = document.querySelector("#codeToggle");
const codeForm = document.querySelector("#codeForm");

codeToggle.addEventListener("click", () => {
  const opening = codeForm.hidden;
  codeForm.hidden = !opening;
  codeToggle.setAttribute("aria-expanded", String(opening));
});

codeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const code = new FormData(codeForm).get("code").trim();
  const message = document.querySelector("#codeMessage");

  if (!code) {
    message.textContent = "Saisis ton code d’accès.";
    return;
  }

  const text = `Bonjour, voici mon code d'accès : ${code}`;
  message.textContent = "Ton code sera vérifié par notre équipe.";
  window.open(`https://wa.me/2250500975556?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});
