// Silent Super 8 loops: always playing, never paused by the visitor.
// Clips start as they come near the screen (and rest off screen, which nobody sees),
// and if a phone blocks autoplay (e.g. iPhone Low Power Mode) they start on the first touch or scroll.
(() => {
  const videos = [...document.querySelectorAll("video")];
  if (!videos.length) return;

  const play = (v) => {
    v.muted = true; // autoplay is only allowed for muted video
    const p = v.play();
    if (p) p.catch(() => {});
  };

  const visible = new Set();
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target: v, isIntersecting }) => {
        if (isIntersecting) {
          visible.add(v);
          v.preload = "auto";
          play(v);
        } else {
          visible.delete(v);
          v.pause();
        }
      });
    },
    { rootMargin: "200px 0px" }
  );
  videos.forEach((v) => io.observe(v));

  // Anything that stops a clip on screen (the browser, a tab switch) gets it going again.
  videos.forEach((v) => v.addEventListener("pause", () => { if (visible.has(v) && !document.hidden) play(v); }));
  document.addEventListener("visibilitychange", () => { if (!document.hidden) visible.forEach(play); });

  const nudge = () => visible.forEach(play);
  ["touchstart", "pointerdown", "scroll", "keydown"].forEach((e) =>
    window.addEventListener(e, nudge, { passive: true })
  );
})();
