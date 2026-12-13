// storage.js
// Saves and loads the menu from the browser's localStorage.
// All access is wrapped in try/catch so a blocked or full storage
// does not crash the application.

const STORAGE_KEY = "allergenChecker.menu.v4";

// The default menu (js/menu-data.js) is the data shown the first time
// the app is opened, and it can be restored with the "Reset" button.
const SAMPLE_MENU = MENU_DATA;

function cloneData(data) {
  return JSON.parse(JSON.stringify(data));
}

// Checks that a loaded value really looks like a list of menu items.
function isValidMenuData(data) {
  return Array.isArray(data) && data.every(function (item) {
    return item &&
      typeof item.id === "number" &&
      typeof item.name === "string" &&
      Array.isArray(item.ingredients) &&
      Array.isArray(item.allergens) &&
      (item.category === undefined || typeof item.category === "string");
  });
}

// Returns { items: [...], error: null | "message" }.
function loadMenu() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      const sample = cloneData(SAMPLE_MENU);
      saveMenu(sample);
      return { items: sample, error: null };
    }
    const parsed = JSON.parse(raw);
    if (!isValidMenuData(parsed)) {
      return {
        items: cloneData(SAMPLE_MENU),
        error: "Saved menu data was damaged. Sample data has been loaded instead."
      };
    }
    return { items: parsed, error: null };
  } catch (e) {
    return {
      items: cloneData(SAMPLE_MENU),
      error: "Saved data could not be read. Changes may not be saved in this browser."
    };
  }
}

// Returns true when the menu was saved successfully.
function saveMenu(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch (e) {
    return false;
  }
}
