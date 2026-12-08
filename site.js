const dialog = document.querySelector(".film-dialog");
const player = dialog.querySelector("video");
const title = dialog.querySelector("#film-title");
let activeFilm;

if (typeof dialog.showModal === "function") {
  for (const film of document.querySelectorAll("[data-film]")) {
    film.addEventListener("click", (event) => {
      if (event.metaKey || event.altKey || event.shiftKey || event.ctrlKey) return;
      event.preventDefault();

      activeFilm = film;
      title.textContent = film.dataset.title;
      player.src = film.href;
      dialog.showModal();
      player.play().catch(() => {
        // The native controls are available if the browser blocks autoplay.
      });
    });
  }

  dialog.addEventListener("close", () => {
    player.pause();
    player.removeAttribute("src");
    player.load();
    activeFilm?.focus({ preventScroll: true });
  });
}
