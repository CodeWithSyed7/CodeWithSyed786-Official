/**
 * Project cover images uploaded in the browser.
 *
 * There is no backend on this site, so an uploaded cover is saved in
 * THIS browser only (IndexedDB, with a localStorage fallback). It is a
 * quick way to preview/replace a cover without touching code.
 *
 * To publish a cover for every visitor, save the image into
 * `public/projects/` and set the project's `image` field in
 * `src/data/content.js` — see the note at the top of the projects data.
 */

const DB_NAME = "codewithsyed786-covers";
const STORE_NAME = "covers";
const LS_PREFIX = "codewithsyed786-cover:";

export const COVER_ASPECT = 16 / 10; // card cover shape
export const COVER_MAX_WIDTH = 1280;
export const COVER_MAX_BYTES = 8 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const ACCEPTED_EXT = /\.(jpe?g|png|webp)$/i;

/** Returns an error message string, or null when the file is acceptable. */
export function validateCoverFile(file) {
  if (!file) return "No file selected.";
  const typeOk = ACCEPTED_TYPES.includes(file.type) || ACCEPTED_EXT.test(file.name || "");
  if (!typeOk) return "Please choose a JPG, JPEG, PNG or WebP image.";
  if (file.size > COVER_MAX_BYTES) return "That image is over 8 MB — please choose a smaller one.";
  return null;
}

/** Centre-crop rectangle that fills `aspect` without distorting the image. */
export function coverCropRect(width, height, aspect = COVER_ASPECT) {
  const sourceAspect = width / height;
  if (sourceAspect > aspect) {
    const cropWidth = Math.round(height * aspect);
    return { sx: Math.round((width - cropWidth) / 2), sy: 0, sw: cropWidth, sh: height };
  }
  const cropHeight = Math.round(width / aspect);
  return { sx: 0, sy: Math.round((height - cropHeight) / 2), sw: width, sh: cropHeight };
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("That file could not be read as an image."));
    };
    img.src = url;
  });
}

/**
 * Validate, centre-crop to the card shape, resize and compress an
 * uploaded cover. Resolves to a data URL ready to preview and save.
 */
export async function processCoverFile(file) {
  const error = validateCoverFile(file);
  if (error) throw new Error(error);

  const img = await loadImage(file);
  const { sx, sy, sw, sh } = coverCropRect(img.naturalWidth, img.naturalHeight);
  const outWidth = Math.min(COVER_MAX_WIDTH, sw);
  const outHeight = Math.round(outWidth / COVER_ASPECT);

  const canvas = document.createElement("canvas");
  canvas.width = outWidth;
  canvas.height = outHeight;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, outWidth, outHeight);

  const webp = canvas.toDataURL("image/webp", 0.85);
  return webp.startsWith("data:image/webp") ? webp : canvas.toDataURL("image/jpeg", 0.85);
}

/* ---------- storage: IndexedDB first, localStorage fallback ---------- */

function openDb() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(STORE_NAME);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function idbRequest(mode, run) {
  return openDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, mode);
        const request = run(tx.objectStore(STORE_NAME));
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
        tx.oncomplete = () => db.close();
      }),
  );
}

/** All browser-saved covers as { [projectName]: dataUrl }. */
export async function loadCovers() {
  try {
    const [keys, values] = await Promise.all([
      idbRequest("readonly", (store) => store.getAllKeys()),
      idbRequest("readonly", (store) => store.getAll()),
    ]);
    const covers = {};
    keys.forEach((key, index) => {
      if (typeof values[index] === "string") covers[key] = values[index];
    });
    return covers;
  } catch {
    const covers = {};
    try {
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const key = window.localStorage.key(i);
        if (key?.startsWith(LS_PREFIX)) {
          covers[key.slice(LS_PREFIX.length)] = window.localStorage.getItem(key);
        }
      }
    } catch {
      // Storage blocked (private mode etc.) — covers simply don't persist.
    }
    return covers;
  }
}

export async function saveCover(projectName, dataUrl) {
  try {
    await idbRequest("readwrite", (store) => store.put(dataUrl, projectName));
  } catch {
    window.localStorage.setItem(LS_PREFIX + projectName, dataUrl);
  }
}

export async function deleteCover(projectName) {
  try {
    await idbRequest("readwrite", (store) => store.delete(projectName));
  } catch {
    // fall through to localStorage cleanup below
  }
  try {
    window.localStorage.removeItem(LS_PREFIX + projectName);
  } catch {
    // nothing else to clean
  }
}
