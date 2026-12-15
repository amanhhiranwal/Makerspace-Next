import { useEffect } from "react";

/**
 * Runs the scripts carried over from the Laravel site (inline <script> blocks,
 * now files in assets/legacy, the CDN libraries and the page JS) in their
 * original document order, once per page load, after React has hydrated.
 *
 * The scripts were written to run while the page was parsing, so most wait for
 * DOMContentLoaded (and some for window load). Those events have already fired
 * by now, so their handlers are queued while the scripts load and called once
 * all scripts have run.
 *
 * Module scripts are deferred by the browser (they run after every classic
 * script, in order, just before DOMContentLoaded), so they are run last here.
 *
 * Each entry: { src, type?: "module", async?: true }.
 */
function inject({ src, type, async }) {
  return new Promise((resolve) => {
    const el = document.createElement("script");
    if (type) el.type = type;
    el.src = src;
    if (async) {
      el.async = true;
      document.body.appendChild(el);
      resolve();
      return;
    }
    el.async = false;
    el.onload = el.onerror = () => resolve();
    document.body.appendChild(el);
  });
}

export default function LegacyScripts({ scripts }) {
  useEffect(() => {
    if (window.__legacyScriptsRan) return;
    window.__legacyScriptsRan = true;

    (async () => {
      await Promise.all(window.__legacyBeforeRun || []);

      const alreadyLoaded = document.readyState === "complete";
      const queued = [];
      const docAdd = document.addEventListener;
      const winAdd = window.addEventListener;
      const prevOnload = window.onload;

      document.addEventListener = function (type, fn, options) {
        if (type === "DOMContentLoaded") return void queued.push([document, type, fn]);
        return docAdd.call(this, type, fn, options);
      };
      window.addEventListener = function (type, fn, options) {
        if (type === "DOMContentLoaded" || (type === "load" && alreadyLoaded)) {
          return void queued.push([window, type, fn]);
        }
        return winAdd.call(this, type, fn, options);
      };

      try {
        const isDeferred = (e) => e.type === "module" && !e.async;
        for (const entry of scripts.filter((e) => !isDeferred(e))) await inject(entry);
        for (const entry of scripts.filter(isDeferred)) await inject(entry);
      } finally {
        document.addEventListener = docAdd;
        window.addEventListener = winAdd;
      }

     const run = (target, type, fn) => {
  try {
    if (typeof fn === "function") {
      fn.call(target, new Event(type));
    } else if (fn && typeof fn.handleEvent === "function") {
      fn.handleEvent(new Event(type));
    }
  } catch (err) {
    console.error("Legacy script event handler failed:", {
      event: type,
      handler: fn,
      error: err,
    });
    

    if (typeof window.reportError === "function") {
      window.reportError(err);
    } else {
      setTimeout(() => {
        throw err;
      });
    }
  }
};
      queued.filter(([, t]) => t === "DOMContentLoaded").forEach((q) => run(...q));
      if (alreadyLoaded) {
        queued.filter(([, t]) => t === "load").forEach((q) => run(...q));
        if (window.onload && window.onload !== prevOnload) run(window, "load", window.onload);
      }
    })();
  }, [scripts]);

  return null;
}
