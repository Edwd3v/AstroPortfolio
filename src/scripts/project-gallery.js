const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function initProjectGallery(doc = document, win = window) {
  const tracks = [...doc.querySelectorAll("[data-project-gallery]")];

  if (!tracks.length) {
    return;
  }

  const cleanups = tracks.map((track) => {
    const handleClick = (event) => {
      const link = event.target?.closest?.("a[data-gallery-target]");

      if (!link || !track.contains(link)) {
        return;
      }

      const target = doc.getElementById(link.dataset.galleryTarget);

      if (!target || !track.contains(target)) {
        return;
      }

      event.preventDefault();

      const trackLeft = track.getBoundingClientRect().left;
      const targetLeft = target.getBoundingClientRect().left;
      const left = track.scrollLeft + targetLeft - trackLeft;
      const behavior = win.matchMedia?.(REDUCED_MOTION_QUERY)?.matches
        ? "auto"
        : "smooth";

      track.scrollTo({ left, behavior });

      if (link.hash) {
        win.history.replaceState(win.history.state, "", link.hash);
      }
    };

    track.addEventListener("click", handleClick);

    return () => track.removeEventListener("click", handleClick);
  });

  return () => cleanups.forEach((cleanup) => cleanup());
}
