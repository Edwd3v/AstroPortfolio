import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { initProjectGallery } from "../src/scripts/project-gallery.js";

test("project detail uses one persistent caption and control bar outside the track", () => {
  const source = readFileSync(new URL("../src/components/sections/ProjectDetail.astro", import.meta.url), "utf8");
  const track = source.split("data-project-gallery")[1]?.split("</ul>")[0] ?? "";
  assert.doesNotMatch(track, /<figcaption|data-gallery-previous|data-gallery-next/);
  assert.doesNotMatch(track, /\bscroll-smooth\b/, "CSS smooth scroll overrides behavior:auto on wraparound");
  assert.match(track, /\brelative\b/, "The track must be the slide's offset parent");
  for (const attribute of ["data-gallery-caption", "data-gallery-previous", "data-gallery-next", "data-gallery-expand", "data-gallery-dialog"]) {
    assert.match(source, new RegExp(attribute));
  }
  const slide = track.split("data-gallery-slide")[1]?.split("</li>")[0] ?? "";
  assert.match(slide, /<button[\s\S]*?type="button"[\s\S]*?data-gallery-image=\{index\}/);
  assert.match(slide, /aria-label=\{[\s\S]*?copy\.expandImage/);
  assert.match(slide, /<img/);
  assert.match(source, /data-gallery-dialog-previous/);
  assert.match(source, /data-gallery-dialog-next/);
  assert.match(source, /data-gallery-dialog-count/);
  assert.match(source, /data-gallery-close[\s\S]*?<svg/);
  const stage = source.split("project-gallery__dialog-stage")[1]?.split("</div>")[0] ?? "";
  assert.match(stage, /data-gallery-dialog-previous/);
  assert.match(stage, /data-gallery-full-image/);
  assert.match(stage, /data-gallery-dialog-next/);
  const styles = readFileSync(new URL("../src/styles/global.css", import.meta.url), "utf8");
  assert.match(styles, /\.project-gallery__dialog\s*\{[^}]*height:\s*min\(90dvh,\s*800px\)/);
  assert.match(styles, /\.project-gallery__dialog-stage\s*\{[^}]*grid-template-columns:/);
});

function createGallery({ reducedMotion = false, slideCount = 2, zoom = 1 } = {}) {
  const listeners = new Map();
  const scrollCalls = [];
  const historyCalls = [];
  const element = () => ({
    textContent: "",
    dataset: {},
    listeners: new Map(),
    addEventListener(event, handler) { this.listeners.set(event, handler); },
    removeEventListener(event) { this.listeners.delete(event); },
  });
  const images = Array.from({ length: slideCount }, (_, index) => ({
    src: `/image-${index + 1}.svg`,
    alt: `Image ${index + 1}`,
  }));
  const slides = images.map((image, index) => ({
    id: `slide-${index}`,
    offsetLeft: 50 + index * 320,
    offsetWidth: 160,
    dataset: { active: index === 0 ? "true" : "false", caption: `Caption ${index + 1}` },
    getBoundingClientRect() {
      return { left: 100 + (20 + index * 320) * zoom, width: 160 * zoom };
    },
    querySelector(selector) { return selector === "img" ? image : null; },
  }));
  const imageTriggers = slides.map((_, index) => {
    const trigger = element();
    trigger.dataset.galleryImage = String(index);
    trigger.closest = (selector) => selector === "[data-gallery-image]" ? trigger : null;
    return trigger;
  });
  const previous = element("previous");
  const next = element("next");
  const caption = element("caption");
  const count = element("count");
  const expand = element("expand");
  const close = element("close");
  const fullImage = element("fullImage");
  const fullCaption = element("fullCaption");
  const dialogPrevious = element("dialogPrevious");
  const dialogNext = element("dialogNext");
  const dialogCount = element("dialogCount");
  const dialog = {
    open: false,
    listeners: new Map(),
    addEventListener(event, handler) { this.listeners.set(event, handler); },
    removeEventListener(event) { this.listeners.delete(event); },
    showModal() { this.open = true; },
    close() {
      this.open = false;
      this.listeners.get("close")?.();
    },
  };
  const elements = {
    "[data-gallery-caption]": caption,
    "[data-gallery-count]": count,
    "[data-gallery-previous]": previous,
    "[data-gallery-next]": next,
    "[data-gallery-expand]": expand,
    "[data-gallery-close]": close,
    "[data-gallery-dialog]": dialog,
    "[data-gallery-full-image]": fullImage,
    "[data-gallery-full-caption]": fullCaption,
    "[data-gallery-dialog-previous]": dialogPrevious,
    "[data-gallery-dialog-next]": dialogNext,
    "[data-gallery-dialog-count]": dialogCount,
  };
  const root = {
    addEventListener(event, callback) { listeners.set(event, callback); },
    removeEventListener(event) { listeners.delete(event); },
    contains(value) { return value === previous || value === next || imageTriggers.includes(value); },
    querySelector(selector) { return elements[selector]; },
  };
  const track = {
    scrollLeft: 30,
    clientWidth: 200,
    listeners: new Map(),
    addEventListener(event, callback) { this.listeners.set(event, callback); },
    removeEventListener(event) { this.listeners.delete(event); },
    closest(selector) { return selector === "[data-gallery-root]" ? root : null; },
    querySelectorAll(selector) { return selector === "[data-gallery-slide]" ? slides : []; },
    contains(value) { return slides.includes(value); },
    getBoundingClientRect() { return { left: 100, width: 200 * zoom }; },
    scrollTo(options) { scrollCalls.push(options); },
  };
  const doc = {
    getElementById(id) { return slides.find((slide) => slide.id === id); },
    querySelectorAll(selector) { return selector === "[data-project-gallery]" ? [track] : []; },
  };
  const win = {
    history: {
      state: { current: "page" },
      replaceState(...args) { historyCalls.push(args); },
    },
    matchMedia() { return { matches: reducedMotion }; },
  };
  const click = (link) => {
    let prevented = false;
    link.hash = link.href;
    link.closest = (selector) => selector === "a[data-gallery-target]" ? link : null;
    listeners.get("click")({
      target: link,
      preventDefault() { prevented = true; },
    });
    return prevented;
  };
  const clickImage = (index) => {
    let prevented = false;
    listeners.get("click")({
      target: imageTriggers[index],
      preventDefault() { prevented = true; },
    });
    return prevented;
  };
  return { caption, click, clickImage, close, count, dialog, dialogCount, dialogNext, dialogPrevious, doc, expand, fullCaption, fullImage, historyCalls, imageTriggers, listeners, next, previous, scrollCalls, slides, track, win };
}

test("fixed arrows center the selected image and update caption, counter and target links", () => {
  const gallery = createGallery();
  const cleanup = initProjectGallery(gallery.doc, gallery.win);

  assert.equal(gallery.click(gallery.next), true);
  assert.deepEqual(gallery.scrollCalls, [{ left: 350, behavior: "smooth" }]);
  assert.equal(gallery.caption.textContent, "Caption 2");
  assert.equal(gallery.count.textContent, "02 / 02");
  assert.equal(gallery.slides[0].dataset.active, "false");
  assert.equal(gallery.slides[1].dataset.active, "true");
  assert.equal(gallery.next.dataset.galleryTarget, "slide-0");
  assert.deepEqual(gallery.historyCalls, [[gallery.win.history.state, "", "#slide-1"]]);
  cleanup();
  assert.equal(gallery.listeners.has("click"), false);
  assert.equal(gallery.track.listeners.has("scroll"), false);
});

test("scrolling updates the caption and expansion opens the active image", () => {
  const gallery = createGallery();
  initProjectGallery(gallery.doc, gallery.win);
  gallery.track.listeners.get("scroll")();
  assert.equal(gallery.caption.textContent, "Caption 1");
  gallery.click(gallery.next);
  gallery.expand.listeners.get("click")();
  assert.equal(gallery.dialog.open, true);
  assert.equal(gallery.fullImage.src, "/image-2.svg");
  assert.equal(gallery.fullImage.alt, "Image 2");
  assert.equal(gallery.fullCaption.textContent, "Caption 2");
  gallery.close.listeners.get("click")();
  assert.equal(gallery.dialog.open, false);
});

test("clicking a gallery image opens that exact image at full size", () => {
  const gallery = createGallery();
  initProjectGallery(gallery.doc, gallery.win);

  assert.equal(gallery.clickImage(1), true);
  assert.equal(gallery.dialog.open, true);
  assert.equal(gallery.fullImage.src, "/image-2.svg");
  assert.equal(gallery.fullImage.alt, "Image 2");
  assert.equal(gallery.fullCaption.textContent, "Caption 2");
  assert.equal(gallery.caption.textContent, "Caption 2");
  assert.equal(gallery.count.textContent, "02 / 02");
});

test("gallery navigation respects reduced motion", () => {
  const gallery = createGallery({ reducedMotion: true });
  initProjectGallery(gallery.doc, gallery.win);
  gallery.click(gallery.next);
  assert.deepEqual(gallery.scrollCalls, [{ left: 350, behavior: "auto" }]);
});

test("expanded gallery arrows move between full images and synchronize the inline carousel", () => {
  const gallery = createGallery();
  const cleanup = initProjectGallery(gallery.doc, gallery.win);
  gallery.expand.listeners.get("click")();
  gallery.dialogNext.listeners.get("click")();
  assert.equal(gallery.dialog.open, true);
  assert.equal(gallery.fullImage.src, "/image-2.svg");
  assert.equal(gallery.fullCaption.textContent, "Caption 2");
  assert.equal(gallery.dialogCount.textContent, "02 / 02");
  assert.equal(gallery.caption.textContent, "Caption 2");
  gallery.dialogPrevious.listeners.get("click")();
  assert.equal(gallery.fullImage.src, "/image-1.svg");
  cleanup();
  assert.equal(gallery.dialogNext.listeners.has("click"), false);
});

test("scroll events cannot replace the selected enlarged image during dialog navigation", () => {
  const gallery = createGallery({ slideCount: 7 });
  initProjectGallery(gallery.doc, gallery.win);
  gallery.expand.listeners.get("click")();
  gallery.dialogNext.listeners.get("click")();
  assert.equal(gallery.fullImage.src, "/image-2.svg");
  gallery.track.listeners.get("scroll")();
  assert.equal(gallery.fullImage.src, "/image-2.svg");
  assert.equal(gallery.dialogCount.textContent, "02 / 07");
  gallery.dialog.close();
  assert.equal(gallery.scrollCalls.at(-1).behavior, "auto");
});

test("at 90% zoom, wrapping smoothly in either direction still centers the requested endpoint", () => {
  const gallery = createGallery({ slideCount: 7, zoom: 0.9 });
  initProjectGallery(gallery.doc, gallery.win);
  gallery.click(gallery.previous);
  assert.equal(gallery.count.textContent, "07 / 07");
  assert.equal(gallery.previous.dataset.galleryTarget, "slide-5");
  assert.deepEqual(gallery.scrollCalls.at(-1), { left: 1950, behavior: "smooth" });
  gallery.click(gallery.next);
  assert.equal(gallery.count.textContent, "01 / 07");
  assert.equal(gallery.caption.textContent, "Caption 1");
  assert.equal(gallery.next.dataset.galleryTarget, "slide-1");
  assert.ok(Math.abs(gallery.scrollCalls.at(-1).left - 30) < 0.001);
  assert.equal(gallery.scrollCalls.at(-1).behavior, "smooth");
  assert.deepEqual(gallery.historyCalls.map((call) => call[2]), ["#slide-6", "#slide-0"]);
});

test("wrapping still jumps directly when reduced motion is requested", () => {
  const gallery = createGallery({ slideCount: 7, reducedMotion: true });
  initProjectGallery(gallery.doc, gallery.win);
  gallery.click(gallery.previous);
  gallery.click(gallery.next);
  assert.deepEqual(gallery.scrollCalls, [
    { left: 1950, behavior: "auto" },
    { left: 30, behavior: "auto" },
  ]);
  assert.equal(gallery.count.textContent, "01 / 07");
});
