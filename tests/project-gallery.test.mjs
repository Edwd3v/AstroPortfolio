import assert from "node:assert/strict";
import { test } from "node:test";
import { initProjectGallery } from "../src/scripts/project-gallery.js";

function createGallery({ reducedMotion = false } = {}) {
  const listeners = new Map();
  const scrollCalls = [];
  const historyCalls = [];
  const slide = {
    getBoundingClientRect() {
      return { left: 440 };
    },
  };
  const link = {
    dataset: { galleryTarget: "slide-next" },
    hash: "#slide-next",
    closest(selector) {
      return selector === "a[data-gallery-target]" ? this : null;
    },
  };
  const track = {
    scrollLeft: 30,
    addEventListener(name, callback) {
      listeners.set(name, callback);
    },
    contains(element) {
      return element === link || element === slide;
    },
    getBoundingClientRect() {
      return { left: 100 };
    },
    removeEventListener(name, callback) {
      if (listeners.get(name) === callback) {
        listeners.delete(name);
      }
    },
    scrollTo(options) {
      scrollCalls.push(options);
    },
  };
  const doc = {
    getElementById(id) {
      return id === "slide-next" ? slide : null;
    },
    querySelectorAll(selector) {
      return selector === "[data-project-gallery]" ? [track] : [];
    },
  };
  const win = {
    history: {
      state: { current: "page" },
      replaceState(...args) {
        historyCalls.push(args);
      },
    },
    matchMedia() {
      return { matches: reducedMotion };
    },
  };

  return {
    doc,
    historyCalls,
    link,
    listeners,
    scrollCalls,
    slide,
    track,
    win,
  };
}

test("gallery arrows scroll only the track and update the fragment without page navigation", () => {
  const gallery = createGallery();
  const cleanup = initProjectGallery(gallery.doc, gallery.win);
  let preventedDefault = false;

  gallery.listeners.get("click")({
    target: gallery.link,
    preventDefault() {
      preventedDefault = true;
    },
  });

  assert.equal(preventedDefault, true);
  assert.deepEqual(gallery.scrollCalls, [{ left: 370, behavior: "smooth" }]);
  assert.deepEqual(gallery.historyCalls, [
    [gallery.win.history.state, "", "#slide-next"],
  ]);
  cleanup();
  assert.equal(gallery.listeners.has("click"), false);
});

test("gallery arrows avoid smooth scrolling when reduced motion is requested", () => {
  const gallery = createGallery({ reducedMotion: true });
  initProjectGallery(gallery.doc, gallery.win);

  gallery.listeners.get("click")({
    target: gallery.link,
    preventDefault() {},
  });

  assert.deepEqual(gallery.scrollCalls, [{ left: 370, behavior: "auto" }]);
});
