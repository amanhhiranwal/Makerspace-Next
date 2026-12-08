import { useEffect, useRef } from "react";

/**
 * The About page world map (public/images/about/world-map.svg, ~3 MB of paths).
 * Laravel inlined the whole file; here the <svg> box is rendered on the server
 * (so the layout doesn't shift) and its paths are loaded on the client.
 * about.js lights up country paths, so LegacyScripts waits for this to finish.
 */
export default function WorldMap() {
  const ref = useRef(null);

  useEffect(() => {
    const ready = fetch("/images/about/world-map.svg")
      .then((res) => res.text())
      .then((text) => {
        const svg = new DOMParser().parseFromString(text, "image/svg+xml").documentElement;
        if (ref.current) ref.current.innerHTML = svg.innerHTML;
      })
      .catch((err) => console.error("world map failed to load", err));
    (window.__legacyBeforeRun ||= []).push(ready);
  }, []);

  return (
    <svg
      ref={ref}
      className="map-world"
      width="840"
      height="471"
      viewBox="0 0 840 471"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    />
  );
}
