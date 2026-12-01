import assert from "node:assert/strict";
import { test } from "node:test";
import {
  DEFAULT_DURATION,
  createDecodedText,
  getDecodedCharacters,
  initLogoDecode,
} from "../src/scripts/logo-decode.js";

function createClassList() {
  const classes = new Set();

  return {
    add(className) {
      classes.add(className);
    },
    contains(className) {
      return classes.has(className);
    },
    remove(className) {
      classes.delete(className);
    },
  };
}

function createLogo(text = "Edwd3v") {
  const doc = createFakeDocument();

  return {
    ariaLabel: "",
    children: [],
    classList: createClassList(),
    dataset: { logoDecodeState: "", logoFinal: text.toUpperCase() },
    ownerDocument: doc,
    textContent: text,
    removeAttribute(name) {
      if (name === "aria-label") {
        this.ariaLabel = "";
      }
    },
    replaceChildren(fragment) {
      this.children = fragment.children;
      this.textContent = fragment.children.map((child) => child.textContent).join("");
    },
    setAttribute(name, value) {
      if (name === "aria-label") {
        this.ariaLabel = value;
      }
    },
  };
}

function createLogoMark() {
  return {
    classList: createClassList(),
    dataset: { logoMarkState: "" },
  };
}

function createLogoDocument(logos = [], logoMarks = []) {
  return {
    querySelectorAll(selector) {
      if (selector === "[data-logo-decode]") {
        return logos;
      }

      if (selector === "[data-logo-cycle]") {
        return logos.filter((logo) => logo.dataset.logoCycle);
      }

      if (selector === "[data-logo-mark]") {
        return logoMarks;
      }

      return [];
    },
  };
}

function createFakeDocument() {
  return {
    createDocumentFragment() {
      return {
        children: [],
        append(child) {
          this.children.push(child);
        },
      };
    },
    createElement(tagName = "span") {
      return {
        tagName,
        className: "",
        textContent: "",
        attributes: new Map(),
        setAttribute(name, value) {
          this.attributes.set(name, value);
        },
      };
    },
  };
}

test("createDecodedText resolves to the final logo when progress is complete", () => {
  assert.equal(createDecodedText("EDWD3V", 1500, () => 0), "EDWD3V");
});

test("createDecodedText keeps unrevealed characters within the technical glyph set", () => {
  const decoded = createDecodedText("EDWD3V", 0, () => 0);

  assert.equal(decoded, "AAAAAA");
});

test("createDecodedText preserves line breaks throughout decoding", () => {
  const decoded = createDecodedText("SOFTWARE ENGINEERING\nSTUDENT", 0, () => 0);

  assert.equal(decoded.split("\n").length, 2);
  assert.equal(decoded.indexOf("\n"), "SOFTWARE ENGINEERING".length);
});

test("createDecodedText keeps characters mutating before the reveal window starts", () => {
  const decoded = createDecodedText("EDWD3V", 450, () => 0);

  assert.equal(decoded, "AAAAAA");
});

test("createDecodedText resolves characters progressively by index", () => {
  assert.equal(createDecodedText("EDWD3V", 500, () => 0), "EAAAAA");
  assert.equal(createDecodedText("EDWD3V", 850, () => 0), "EDWAAA");
  assert.equal(createDecodedText("EDWD3V", 1200, () => 0), "EDWD3A");
  assert.equal(createDecodedText("EDWD3V", 1400, () => 0), "EDWD3V");
});

test("getDecodedCharacters exposes resolved state per character", () => {
  assert.deepEqual(getDecodedCharacters("EDWD3V", 850, () => 0), [
    { character: "E", isResolved: true },
    { character: "D", isResolved: true },
    { character: "W", isResolved: true },
    { character: "A", isResolved: false },
    { character: "A", isResolved: false },
    { character: "A", isResolved: false },
  ]);
});

test("getDecodedCharacters keeps line breaks resolved during decoding", () => {
  assert.deepEqual(getDecodedCharacters("A\nB", 0, () => 0), [
    { character: "A", isResolved: false },
    { character: "\n", isResolved: true },
    { character: "A", isResolved: false },
  ]);
});

test("initLogoDecode renders explicit line breaks as break elements", () => {
  const logo = createLogo("A\nB");
  delete logo.dataset.logoFinal;
  const callbacks = [];
  const timers = [];
  let currentTime = 0;
  const win = {
    matchMedia: () => ({ matches: false }),
    URLSearchParams,
    location: { search: "" },
    localStorage: { getItem: () => null },
    performance: { now: () => currentTime },
    requestAnimationFrame(callback) {
      callbacks.push(callback);
      return callbacks.length;
    },
    setTimeout(callback, delay = 0) {
      timers.push({ callback, delay });
      return timers.length;
    },
  };

  initLogoDecode(createLogoDocument([logo]), win);
  timers.find(({ delay }) => delay === 130).callback();
  currentTime = 56;
  callbacks.shift()(currentTime);

  assert.ok(logo.children.some((child) => child.tagName === "br"));
});

test("default logo decode duration is close to one and a half seconds", () => {
  assert.equal(DEFAULT_DURATION, 1500);
});

test("initLogoDecode stabilizes text and mark immediately when reduced motion is requested", () => {
  const logo = createLogo();
  const logoMark = createLogoMark();
  const callbacks = [];
  let currentTime = 0;
  const doc = createLogoDocument([logo], [logoMark]);
  const win = {
    matchMedia() {
      return { matches: true };
    },
    performance: {
      now() {
        return currentTime;
      },
    },
    requestAnimationFrame(callback) {
      callbacks.push(callback);
      return callbacks.length;
    },
  };

  assert.equal(typeof initLogoDecode(doc, win), "function");
  assert.equal(logo.classList.contains("is-decoding"), false);
  assert.equal(logo.dataset.logoDecodeState, "done");
  assert.equal(logoMark.classList.contains("is-decoding"), false);
  assert.equal(logoMark.dataset.logoMarkState, "done");
  assert.equal(callbacks.length, 0);

  assert.equal(logo.textContent, "EDWD3V");
  assert.equal(logo.dataset.logoDecodeState, "done");
  assert.equal(logo.classList.contains("is-decoded"), true);
  assert.equal(logoMark.dataset.logoMarkState, "done");
  assert.equal(logoMark.classList.contains("is-decoded"), true);
});

test("initLogoDecode does not start recurring brand cycles with reduced motion", () => {
  const logo = createLogo();
  logo.dataset.logoCycle = '["EDWD3V","EDWARD"]';
  const callbacks = [];
  const timers = [];
  let currentTime = 0;
  const win = {
    matchMedia: () => ({ matches: true }),
    performance: { now: () => currentTime },
    requestAnimationFrame(callback) {
      callbacks.push(callback);
    },
    setTimeout(callback, delay) {
      timers.push({ callback, delay });
    },
  };

  initLogoDecode(createLogoDocument([logo]), win);

  assert.equal(logo.dataset.logoDecodeState, "done");
  assert.equal(callbacks.length, 0);
  assert.equal(timers.some(({ delay }) => delay === 3000), false);
});

test("initLogoDecode decodes the logo and stabilizes at the final text", () => {
  const logo = createLogo();
  const logoMark = createLogoMark();
  const callbacks = [];
  let currentTime = 0;
  const timers = [];
  const doc = createLogoDocument([logo], [logoMark]);
  const win = {
    matchMedia() {
      return { matches: false };
    },
    URLSearchParams,
    location: { search: "" },
    localStorage: {
      getItem() {
        return null;
      },
    },
    performance: {
      now() {
        return currentTime;
      },
    },
    requestAnimationFrame(callback) {
      callbacks.push(callback);
      return callbacks.length;
    },
    setTimeout(callback, delay = 0) {
      timers.push({ callback, delay });
      return timers.length;
    },
  };

  assert.equal(typeof initLogoDecode(doc, win), "function");
  assert.equal(timers.length, 2);
  assert.equal(timers[0].delay, 1630);
  assert.equal(timers[1].delay, 130);
  assert.equal(logo.classList.contains("is-decoding"), true);
  assert.equal(logo.dataset.logoDecodeState, "active");
  assert.equal(logo.ariaLabel, "EDWD3V");
  assert.equal(logo.children.length, 6);
  assert.equal(logoMark.classList.contains("is-decoding"), true);
  assert.equal(logoMark.dataset.logoMarkState, "active");

  timers[1].callback();
  assert.equal(callbacks.length, 1);

  currentTime = 750;
  callbacks.shift()(currentTime);

  assert.notEqual(logo.textContent, "EDWD3V");
  assert.equal(logo.children.length, 6);
  assert.equal(logo.classList.contains("is-decoding"), true);
  assert.equal(logo.classList.contains("is-decoded"), false);
  assert.equal(logoMark.dataset.logoMarkState, "active");

  currentTime = 1500;
  callbacks.shift()(currentTime);

  assert.equal(logo.textContent, "EDWD3V");
  assert.equal(logo.ariaLabel, "");
  assert.equal(logo.dataset.logoDecodeState, "done");
  assert.equal(logo.classList.contains("is-decoding"), false);
  assert.equal(logo.classList.contains("is-decoded"), true);

  timers[0].callback();
  assert.equal(logoMark.dataset.logoMarkState, "done");
  assert.equal(logoMark.classList.contains("is-decoding"), false);
  assert.equal(logoMark.classList.contains("is-decoded"), true);
});

test("initLogoDecode ignores stale callbacks after a second init", () => {
  const logo = createLogo();
  const logoMark = createLogoMark();
  const callbacks = [];
  const timers = [];
  let currentTime = 0;
  const doc = createLogoDocument([logo], [logoMark]);
  const win = {
    matchMedia() {
      return { matches: false };
    },
    performance: {
      now() {
        return currentTime;
      },
    },
    requestAnimationFrame(callback) {
      callbacks.push(callback);
      return callbacks.length;
    },
    setTimeout(callback, delay = 0) {
      timers.push({ callback, delay });
      return timers.length;
    },
  };

  initLogoDecode(doc, win);
  initLogoDecode(doc, win);

  assert.equal(logo.dataset.logoDecodeRun, "2");
  assert.equal(logoMark.dataset.logoDecodeRun, "2");

  timers[1].callback();
  timers[3].callback();
  currentTime = 1500;
  callbacks[0](currentTime);

  assert.equal(logo.dataset.logoDecodeState, "active");
  assert.equal(logo.dataset.logoDecodeRun, "2");
  assert.equal(logoMark.dataset.logoMarkState, "active");

  callbacks[1](currentTime);
  timers[0].callback();
  timers[2].callback();

  assert.equal(logo.dataset.logoDecodeState, "done");
  assert.equal(logo.dataset.logoDecodeRun, "2");
  assert.equal(logoMark.dataset.logoMarkState, "done");
  assert.equal(logoMark.dataset.logoDecodeRun, "2");
});

test("initLogoDecode preserves persisted brand state and cycle while decoding new navigation", () => {
  const brand = createLogo();
  brand.dataset.logoCycle = '["EDWD3V","EDWARD"]';
  brand.closest = (selector) => selector === "[data-persisted-brand]" ? {} : null;
  const mark = createLogoMark();
  mark.closest = brand.closest;
  const nav = createLogo("Projects");
  const timers = [];
  const callbacks = [];
  let now = 0;
  const win = {
    matchMedia: () => ({ matches: false }),
    performance: { now: () => now },
    requestAnimationFrame(callback) {
      callbacks.push(callback);
      return callbacks.length;
    },
    setTimeout(callback, delay) {
      timers.push({ callback, delay, cleared: false });
      return timers.length;
    },
    clearTimeout(id) {
      timers[id - 1].cleared = true;
    },
  };

  const firstCleanup = initLogoDecode(createLogoDocument([brand], [mark]), win);
  timers.find(({ delay }) => delay === 130).callback();
  now = 1500;
  callbacks.shift()(now);
  timers.find(({ delay }) => delay === 1630).callback();
  const cycleTimer = timers.find(({ delay }) => delay === 3000);
  assert.ok(cycleTimer);
  const brandRun = brand.dataset.logoDecodeRun;
  const markRun = mark.dataset.logoDecodeRun;

  firstCleanup();
  initLogoDecode(createLogoDocument([brand, nav], [mark]), win);

  assert.equal(brand.dataset.logoDecodeRun, brandRun);
  assert.equal(mark.dataset.logoDecodeRun, markRun);
  assert.equal(brand.dataset.logoDecodeState, "done");
  assert.equal(mark.dataset.logoMarkState, "done");
  assert.equal(cycleTimer.cleared, false);
  assert.equal(nav.dataset.logoDecodeState, "active");
  assert.equal(nav.dataset.logoDecodeRun, "2");
});

test("initLogoDecode stops callbacks on a locale-specific role removed by a navigation", () => {
  const role = createLogo("Ingeniero de software");
  role.closest = () => role;
  role.isConnected = true;
  const callbacks = [];
  const timers = [];
  const win = {
    matchMedia: () => ({ matches: false }),
    performance: { now: () => 0 },
    requestAnimationFrame(callback) {
      callbacks.push(callback);
    },
    setTimeout(callback) {
      timers.push(callback);
    },
  };
  const cleanup = initLogoDecode(createLogoDocument([role]), win);
  const originalText = role.textContent;

  role.isConnected = false;
  cleanup();
  timers[0]();
  callbacks[0](1600);

  assert.equal(role.textContent, originalText);
});

test("initLogoDecode stabilizes text and mark when requestAnimationFrame stalls", () => {
  const logo = createLogo();
  const logoMark = createLogoMark();
  const timers = [];
  const doc = createLogoDocument([logo], [logoMark]);
  const win = {
    matchMedia() {
      return { matches: false };
    },
    performance: {
      now() {
        return 0;
      },
    },
    requestAnimationFrame() {
      return 1;
    },
    setTimeout(callback, delay = 0) {
      timers.push({ callback, delay });
      return timers.length;
    },
  };

  initLogoDecode(doc, win);

  assert.deepEqual(
    timers.map(({ delay }) => delay),
    [1630, 130],
  );

  timers[1].callback();

  assert.equal(logo.dataset.logoDecodeState, "active");
  assert.equal(logoMark.dataset.logoMarkState, "active");

  timers[2].callback();
  timers[0].callback();

  assert.equal(logo.dataset.logoDecodeState, "done");
  assert.equal(logo.textContent, "EDWD3V");
  assert.equal(logoMark.dataset.logoMarkState, "done");
});

test("initLogoDecode exposes debug logs when logo-debug query is present", () => {
  const logo = createLogo();
  const logoMark = createLogoMark();
  const callbacks = [];
  const logs = [];
  let currentTime = 0;
  const timers = [];
  const doc = createLogoDocument([logo], [logoMark]);
  const win = {
    console: {
      log(...args) {
        logs.push(args);
      },
    },
    matchMedia() {
      return { matches: false };
    },
    URLSearchParams,
    location: { search: "?logo-debug" },
    localStorage: {
      getItem() {
        return null;
      },
    },
    performance: {
      now() {
        return currentTime;
      },
    },
    requestAnimationFrame(callback) {
      callbacks.push(callback);
      return callbacks.length;
    },
    setTimeout(callback, delay = 0) {
      timers.push({ callback, delay });
      return timers.length;
    },
  };

  assert.equal(typeof initLogoDecode(doc, win), "function");
  timers[1].callback();
  currentTime = 1500;
  callbacks.shift()(currentTime);
  timers[0].callback();

  assert.equal(logs.some(([message]) => message === "logo decode loaded"), true);
  assert.equal(logs.some(([message]) => message === "logo decode start"), true);
  assert.equal(logs.some(([message]) => message === "logo decode finished"), true);
});

test("initLogoDecode starts cycling when data-logo-cycle is present", () => {
  const logo = createLogo();
  logo.dataset.logoCycle = '["EDWD3V","EDWARD"]';
  const callbacks = [];
  const timers = [];
  let currentTime = 0;
  const doc = createLogoDocument([logo], []);
  const win = {
    matchMedia() {
      return { matches: false };
    },
    performance: {
      now() {
        return currentTime;
      },
    },
    requestAnimationFrame(callback) {
      callbacks.push(callback);
      return callbacks.length;
    },
    setTimeout(callback, delay = 0) {
      timers.push({ callback, delay });
      return timers.length;
    },
    clearTimeout(id) {
      timers.splice(id - 1, 1);
    },
  };

  const cleanup = initLogoDecode(doc, win);
  assert.equal(typeof cleanup, "function");

  const startTimer = timers.find((t) => t.delay === 130);
  assert.notEqual(startTimer, undefined);
  startTimer.callback();

  // Fast-forward to end of initial decode
  currentTime = 1500;
  callbacks.shift()(currentTime);

  assert.equal(logo.textContent, "EDWD3V");
  assert.equal(logo.dataset.logoDecodeState, "done");

  // First cycle timer should be scheduled (3s from now)
  assert.equal(timers.length >= 1, true);
  const cycleTimer = timers.find(t => t.delay === 3000);
  assert.notEqual(cycleTimer, undefined);

  // Execute the cycle timer
  cycleTimer.callback();

  // RAF for scramble should fire
  assert.equal(callbacks.length >= 1, true);
  const scrambleFrame = callbacks.pop();
  assert.notEqual(scrambleFrame, undefined);

  // Run scramble to completion (400ms elapsed)
  currentTime += 400;
  scrambleFrame(currentTime);

  assert.equal(logo.textContent, "EDWARD");

  // Run the next scheduled cycle
  const cycleTimer2 = timers.find(t => t.delay === 3000);
  assert.notEqual(cycleTimer2, undefined);

  // Cleanup should stop everything
  cleanup();
});
