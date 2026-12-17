const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function initProjectGallery(doc = document, win = window) {
  const tracks = [...doc.querySelectorAll("[data-project-gallery]")];

  if (!tracks.length) {
    return;
  }

  const cleanups = tracks.map((track) => {
    const root = track.closest("[data-gallery-root]");
    const slides = [...track.querySelectorAll("[data-gallery-slide]")];
    const caption = root?.querySelector("[data-gallery-caption]");
    const count = root?.querySelector("[data-gallery-count]");
    const previous = root?.querySelector("[data-gallery-previous]");
    const next = root?.querySelector("[data-gallery-next]");
    const expand = root?.querySelector("[data-gallery-expand]");
    const dialog = root?.querySelector("[data-gallery-dialog]");
    const close = root?.querySelector("[data-gallery-close]");
    const fullImage = root?.querySelector("[data-gallery-full-image]");
    const fullCaption = root?.querySelector("[data-gallery-full-caption]");
    const dialogPrevious = root?.querySelector("[data-gallery-dialog-previous]");
    const dialogNext = root?.querySelector("[data-gallery-dialog-next]");
    const dialogCount = root?.querySelector("[data-gallery-dialog-count]");
    let activeIndex = 0;

    const setActive = (index) => {
      if (!slides.length) {
        return;
      }
      activeIndex = index;
      slides.forEach((slide, position) => {
        slide.dataset.active = String(position === index);
      });
      const image = slides[index].querySelector("img");
      if (caption) caption.textContent = slides[index].dataset.caption || "";
      if (count) count.textContent = `${String(index + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
      if (dialogCount) dialogCount.textContent = count?.textContent ||
        `${String(index + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
      for (const [link, target] of [
        [previous, slides[(index - 1 + slides.length) % slides.length]],
        [next, slides[(index + 1) % slides.length]],
      ]) {
        if (link) {
          link.dataset.galleryTarget = target.id;
          link.href = `#${target.id}`;
        }
      }
      if (fullImage && dialog?.open) {
        fullImage.src = image.src;
        fullImage.alt = image.alt;
        fullCaption.textContent = slides[index].dataset.caption || "";
      }
    };

    const centerOf = (rect) => rect.left + rect.width / 2;

    const navigateTo = (index, instant = false) => {
      const target = slides[index];
      // The positioned track is the slide's offset parent. Use layout pixels
      // throughout so zoom and in-flight scrolling cannot skew the destination.
      const left = target.offsetLeft + (target.offsetWidth - track.clientWidth) / 2;
      const behavior = instant || win.matchMedia?.(REDUCED_MOTION_QUERY)?.matches
        ? "auto"
        : "smooth";

      track.scrollTo({ left, behavior });
      setActive(index);
    };

    const handleExpand = (index = activeIndex) => {
      const slide = slides[index];
      const image = slide?.querySelector("img");
      if (!image || !dialog?.showModal || !fullImage) return;
      setActive(index);
      fullImage.src = image.src;
      fullImage.alt = image.alt;
      fullCaption.textContent = slide.dataset.caption || "";
      dialog.showModal();
    };

    const handleClick = (event) => {
      const imageButton = event.target?.closest?.("[data-gallery-image]");
      if (imageButton && root?.contains(imageButton)) {
        const index = Number(imageButton.dataset.galleryImage);
        if (!Number.isInteger(index) || index < 0 || index >= slides.length) {
          return;
        }

        event.preventDefault();
        handleExpand(index);
        return;
      }

      const link = event.target?.closest?.("a[data-gallery-target]");

      if (!link || !root?.contains(link)) {
        return;
      }

      const target = doc.getElementById(link.dataset.galleryTarget);
      const index = slides.indexOf(target);

      if (index < 0 || !track.contains(target)) {
        return;
      }

      event.preventDefault();

      navigateTo(index);

      win.history.replaceState(win.history.state, "", `#${target.id}`);
    };

    const handleScroll = () => {
      if (!slides.length || dialog?.open) return;
      const center = centerOf(track.getBoundingClientRect());
      let nearest = 0;
      let distance = Infinity;
      slides.forEach((slide, index) => {
        const rect = slide.getBoundingClientRect();
        const offset = Math.abs(centerOf(rect) - center);
        if (offset < distance) {
          distance = offset;
          nearest = index;
        }
      });
      setActive(nearest);
    };

    const handleClose = () => dialog?.close();
    const handleDialogClose = () => navigateTo(activeIndex, true);
    const handleDialogPrevious = () => setActive((activeIndex - 1 + slides.length) % slides.length);
    const handleDialogNext = () => setActive((activeIndex + 1) % slides.length);

    root?.addEventListener("click", handleClick);
    track.addEventListener("scroll", handleScroll, { passive: true });
    expand?.addEventListener("click", handleExpand);
    close?.addEventListener("click", handleClose);
    dialogPrevious?.addEventListener("click", handleDialogPrevious);
    dialogNext?.addEventListener("click", handleDialogNext);
    dialog?.addEventListener("close", handleDialogClose);
    if (slides.length) setActive(0);

    return () => {
      root?.removeEventListener("click", handleClick);
      track.removeEventListener("scroll", handleScroll);
      expand?.removeEventListener("click", handleExpand);
      close?.removeEventListener("click", handleClose);
      dialogPrevious?.removeEventListener("click", handleDialogPrevious);
      dialogNext?.removeEventListener("click", handleDialogNext);
      dialog?.removeEventListener("close", handleDialogClose);
      if (dialog?.open) dialog.close();
    };
  });

  return () => cleanups.forEach((cleanup) => cleanup());
}
