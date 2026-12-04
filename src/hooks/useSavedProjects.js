import { useSyncExternalStore } from 'react';
import { projects } from '../data/content.js';

const storagePrefix = 'phat-portfolio.saved-project.v1:';
const changeEvent = 'portfolio-saved-projects-change';
const memoryOverrides = new Map();
let snapshot = new Set();

function readSavedProjects() {
  const saved = new Set();
  for (const { slug } of projects) {
    let isSaved = memoryOverrides.get(slug);
    if (isSaved === undefined) {
      try {
        isSaved = window.localStorage.getItem(storagePrefix + slug) === '1';
      } catch {
        isSaved = snapshot.has(slug);
      }
    }
    if (isSaved) saved.add(slug);
  }

  if (saved.size !== snapshot.size || [...saved].some((slug) => !snapshot.has(slug))) {
    snapshot = saved;
  }
  return snapshot;
}

function subscribe(listener) {
  function onStorage(event) {
    if (event.key === null || event.key.startsWith(storagePrefix)) listener();
  }

  window.addEventListener('storage', onStorage);
  window.addEventListener(changeEvent, listener);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(changeEvent, listener);
  };
}

export function toggleSavedProject(slug) {
  const shouldSave = !readSavedProjects().has(slug);
  const key = storagePrefix + slug;

  try {
    if (shouldSave) window.localStorage.setItem(key, '1');
    else window.localStorage.removeItem(key);
    memoryOverrides.delete(slug);
  } catch {
    memoryOverrides.set(slug, shouldSave);
  }

  window.dispatchEvent(new Event(changeEvent));
}

export function useSavedProjects() {
  return useSyncExternalStore(subscribe, readSavedProjects);
}
