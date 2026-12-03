"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Pause, Play } from "lucide-react";

const storageKey = "rapidnest-animation-preference";
const preferenceEvent = "rapidnest-animation-preference-change";
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const defaultPreference = () => false;
let sessionPaused = false;

function subscribePreference(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(preferenceEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(preferenceEvent, onChange);
  };
}

function getPreference() {
  try {
    return localStorage.getItem(storageKey) === "paused";
  } catch {
    return sessionPaused;
  }
}

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia(reducedMotionQuery).matches;
}

export default function MotionPreferences() {
  const paused = useSyncExternalStore(subscribePreference, getPreference, defaultPreference);
  const systemReduced = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, defaultPreference);
  const Icon = paused && !systemReduced ? Play : Pause;

  useEffect(() => {
    document.documentElement.toggleAttribute("data-motion-paused", paused);
  }, [paused]);

  function toggle() {
    if (systemReduced) return;
    sessionPaused = !paused;
    try {
      if (sessionPaused) localStorage.setItem(storageKey, "paused");
      else localStorage.removeItem(storageKey);
    } catch {
      // The preference still applies in memory when browser storage is unavailable.
    }
    window.dispatchEvent(new Event(preferenceEvent));
  }

  return (
    <button
      id="animation-preferences"
      type="button"
      className="motion-preferences"
      aria-disabled={systemReduced || undefined}
      onClick={toggle}
    >
      <Icon size={14} aria-hidden="true" />
      {systemReduced ? "Animations paused by system" : paused ? "Resume animations" : "Pause animations"}
    </button>
  );
}
