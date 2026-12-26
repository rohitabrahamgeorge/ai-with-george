// The reel on index.html: a big play button, and transcript timestamps that jump to that second.
// Without JavaScript the browser's own video controls do the job.
(() => {
  const video = document.getElementById("reel-video");
  const box = video && video.closest("[data-player]");
  if (!box) return;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "play";
  button.innerHTML = '<span><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M6 3.5v17l14.5-8.5z" fill="currentColor"/></svg>Play with sound</span>';
  video.controls = false;
  box.append(button);

  const play = () => {
    video.controls = true;
    button.remove();
    video.play().catch(() => { /* the controls are there to try again */ });
  };
  button.addEventListener("click", () => {
    video.focus({ preventScroll: true });
    play();
  });

  document.querySelectorAll("[data-t]").forEach(b => b.addEventListener("click", () => {
    const go = () => { video.currentTime = Number(b.dataset.t); };
    if (video.readyState > 0) go(); else video.addEventListener("loadedmetadata", go, { once: true });
    play();
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
  }));
})();
