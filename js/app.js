// app.js
// Connects the page (HTML) with the menu, allergen and storage modules.
// Text is always inserted with textContent, never innerHTML, so user input
// cannot inject HTML into the page.

const state = {
  items: [],
  selectedAllergens: [],
  query: "",
  tab: "",          // selected category ("" means all dishes)
  view: "all",      // "all" | "flagged" | "without"
  editingId: null
};

const els = {};
let toastTimer = null;

function init() {
  [
    "message", "search-input", "filter-allergens", "view-row", "clear-filters", "tabs",
    "notice", "section-title", "result-count", "menu-list", "add-btn", "reset-menu",
    "item-dialog", "item-form", "form-title", "form-error", "item-name", "item-category",
    "item-ingredients", "form-allergens", "suggest-btn", "submit-btn", "cancel-btn"
  ].forEach(function (id) {
    els[id] = document.getElementById(id);
  });

  const loaded = loadMenu();
  state.items = loaded.items;
  if (loaded.error) {
    showMessage(loaded.error);
  }

  CATEGORIES.forEach(function (category) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    els["item-category"].appendChild(option);
  });
  els["item-category"].value = "Other";

  buildChips(els["filter-allergens"], "filter");
  buildChips(els["form-allergens"], "form");

  state.tab = firstCategory();
  bindEvents();
  render();
}

// ---------- Helpers ----------

function buildChips(container, prefix) {
  ALLERGENS.forEach(function (allergen) {
    const label = document.createElement("label");
    label.className = "chip";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = allergen;
    input.name = prefix + "-allergen";
    const text = document.createElement("span");
    text.textContent = allergen;
    label.appendChild(input);
    label.appendChild(text);
    container.appendChild(label);
  });
}

function getChecked(container) {
  return Array.from(container.querySelectorAll("input:checked")).map(function (input) {
    return input.value;
  });
}

function setChecked(container, values) {
  container.querySelectorAll("input").forEach(function (input) {
    input.checked = values.includes(input.value);
  });
}

// Categories that currently contain at least one dish, in menu order.
function usedCategories() {
  return CATEGORIES.filter(function (category) {
    return state.items.some(function (item) {
      return (item.category || "Other") === category;
    });
  });
}

function firstCategory() {
  const used = usedCategories();
  return used.length > 0 ? used[0] : "";
}

function showMessage(text) {
  els.message.textContent = text;
  els.message.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    els.message.hidden = true;
  }, 4000);
}

function persist() {
  if (!saveMenu(state.items)) {
    showMessage("Could not save to browser storage. Your changes may be lost on refresh.");
  }
}

// ---------- Events ----------

function bindEvents() {
  els["search-input"].addEventListener("input", function () {
    state.query = els["search-input"].value;
    render();
  });

  els["filter-allergens"].addEventListener("change", function () {
    state.selectedAllergens = getChecked(els["filter-allergens"]);
    if (state.selectedAllergens.length === 0) {
      state.view = "all";
      document.querySelector('input[name="view"][value="all"]').checked = true;
    }
    render();
  });

  document.querySelectorAll('input[name="view"]').forEach(function (radio) {
    radio.addEventListener("change", function () {
      state.view = radio.value;
      render();
    });
  });

  els["clear-filters"].addEventListener("click", function () {
    state.selectedAllergens = [];
    state.view = "all";
    document.querySelector('input[name="view"][value="all"]').checked = true;
    setChecked(els["filter-allergens"], []);
    render();
  });

  els.tabs.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-tab]");
    if (!button) {
      return;
    }
    state.tab = button.dataset.tab;
    els["search-input"].value = "";
    state.query = "";
    render();
  });

  els["add-btn"].addEventListener("click", function () {
    openDialog(null);
  });

  els["reset-menu"].addEventListener("click", function () {
    if (!window.confirm("Restore the original menu? All your changes will be lost.")) {
      return;
    }
    state.items = cloneData(SAMPLE_MENU);
    state.tab = firstCategory();
    persist();
    render();
    showMessage("The original menu was restored.");
  });

  els["item-form"].addEventListener("submit", function (event) {
    event.preventDefault();
    handleSubmit();
  });

  els["suggest-btn"].addEventListener("click", function () {
    const suggestions = suggestAllergens(
      parseIngredients(els["item-ingredients"].value).concat([els["item-name"].value])
    );
    setChecked(els["form-allergens"], getChecked(els["form-allergens"]).concat(suggestions));
  });

  els["cancel-btn"].addEventListener("click", function () {
    els["item-dialog"].close();
  });

  els["item-dialog"].addEventListener("close", resetForm);

  // One listener for all Edit / Delete buttons inside the list.
  els["menu-list"].addEventListener("click", function (event) {
    if (event.target.classList.contains("dish-desc")) {
      event.target.classList.toggle("open");
      return;
    }
    const button = event.target.closest("button[data-action]");
    if (!button) {
      return;
    }
    const id = Number(button.dataset.id);
    if (button.dataset.action === "edit") {
      const item = state.items.find(function (i) { return i.id === id; });
      if (item) {
        openDialog(item);
      }
    } else if (button.dataset.action === "delete") {
      handleDelete(id);
    }
  });
}

// ---------- Add / edit dialog ----------

function openDialog(item) {
  resetForm();
  if (item) {
    state.editingId = item.id;
    els["item-name"].value = item.name;
    els["item-category"].value = item.category || "Other";
    els["item-ingredients"].value = item.ingredients.join(", ");
    setChecked(els["form-allergens"], item.allergens);
    els["form-title"].textContent = "Edit dish";
    els["submit-btn"].textContent = "Save changes";
  } else if (state.tab) {
    els["item-category"].value = state.tab;
  }
  els["item-dialog"].showModal();
  els["item-name"].focus();
}

function resetForm() {
  state.editingId = null;
  els["item-form"].reset();
  els["item-category"].value = "Other";
  setChecked(els["form-allergens"], []);
  els["form-title"].textContent = "Add dish";
  els["submit-btn"].textContent = "Add dish";
  els["form-error"].hidden = true;
  els["form-error"].textContent = "";
}

function readForm() {
  return {
    name: els["item-name"].value,
    category: els["item-category"].value,
    ingredients: parseIngredients(els["item-ingredients"].value),
    allergens: getChecked(els["form-allergens"])
  };
}

function handleSubmit() {
  const data = readForm();
  const errors = validateItem(data, state.items, state.editingId);

  if (errors.length > 0) {
    els["form-error"].textContent = errors.join(" ");
    els["form-error"].hidden = false;
    return;
  }

  const name = data.name.trim();
  if (state.editingId === null) {
    state.items = addItem(state.items, data);
    showMessage('"' + name + '" was added.');
  } else {
    state.items = updateItem(state.items, state.editingId, data);
    showMessage('"' + name + '" was updated.');
  }

  state.tab = data.category;
  els["search-input"].value = "";
  state.query = "";
  persist();
  els["item-dialog"].close();
  render();
}

function handleDelete(id) {
  const item = state.items.find(function (i) { return i.id === id; });
  if (!item) {
    return;
  }
  if (!window.confirm('Delete "' + item.name + '"?')) {
    return;
  }
  state.items = deleteItem(state.items, id);
  if (!usedCategories().includes(state.tab)) {
    state.tab = firstCategory();
  }
  persist();
  showMessage('"' + item.name + '" was deleted.');
  render();
}

// ---------- Rendering ----------

function isFlagged(item) {
  return getStatus(item, state.selectedAllergens).type === "warning";
}

// A search looks through the whole menu. Without a search, only the
// selected category is shown, so the page stays short.
function getVisibleItems() {
  const searching = state.query.trim() !== "";
  let visible = searching
    ? searchItems(state.items, state.query)
    : filterByCategory(state.items, state.tab);

  if (state.selectedAllergens.length > 0) {
    if (state.view === "flagged") {
      visible = visible.filter(isFlagged);
    } else if (state.view === "without") {
      visible = visible.filter(function (item) { return !isFlagged(item); });
    }
  }
  return visible;
}

function render() {
  const searching = state.query.trim() !== "";
  const hasSelection = state.selectedAllergens.length > 0;
  const visible = getVisibleItems();

  renderTabs(searching);

  els["view-row"].hidden = !hasSelection;
  els.notice.hidden = !hasSelection;

  els["section-title"].textContent = searching
    ? 'Results for "' + state.query.trim() + '"'
    : (state.tab || "All dishes");

  let countText = visible.length + (visible.length === 1 ? " dish" : " dishes");
  if (hasSelection) {
    const flagged = visible.filter(isFlagged).length;
    countText += " · " + flagged + " contain " + state.selectedAllergens.join(" or ");
  }
  els["result-count"].textContent = countText;

  els["menu-list"].textContent = "";
  if (state.items.length === 0) {
    appendEmpty("The menu is empty. Use “Add dish” to create the first dish.");
  } else if (visible.length === 0) {
    appendEmpty(searching ? "No dishes match your search." : "No dishes to show here.");
  }
  visible.forEach(function (item) {
    els["menu-list"].appendChild(createItemElement(item, searching));
  });
}

function renderTabs(searching) {
  els.tabs.textContent = "";
  usedCategories().forEach(function (category) {
    const count = filterByCategory(state.items, category).length;
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.tab = category;
    button.className = "tab";
    const active = !searching && state.tab === category;
    button.setAttribute("aria-pressed", active ? "true" : "false");
    if (active) {
      button.classList.add("active");
    }
    button.textContent = category;
    const small = document.createElement("span");
    small.className = "tab-count";
    small.textContent = String(count);
    button.appendChild(small);
    els.tabs.appendChild(button);
  });
}

function appendEmpty(text) {
  const li = document.createElement("li");
  li.className = "empty";
  li.textContent = text;
  els["menu-list"].appendChild(li);
}

function createTags(values, highlight) {
  const wrap = document.createElement("div");
  wrap.className = "tags";
  values.forEach(function (value) {
    const tag = document.createElement("span");
    tag.className = "tag" + (highlight.includes(value) ? " match" : "");
    tag.textContent = value;
    wrap.appendChild(tag);
  });
  return wrap;
}

function createButton(text, action, id, label) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = text;
  button.dataset.action = action;
  button.dataset.id = String(id);
  button.className = "link-btn small";
  button.setAttribute("aria-label", label);
  return button;
}

function createItemElement(item, showCategory) {
  const status = getStatus(item, state.selectedAllergens);

  const li = document.createElement("li");
  li.className = "dish";
  if (status.type === "warning") {
    li.classList.add("flagged");
  }

  const top = document.createElement("div");
  top.className = "dish-top";

  const title = document.createElement("h3");
  title.className = "dish-name";
  title.textContent = item.name;
  top.appendChild(title);

  if (showCategory) {
    const badge = document.createElement("span");
    badge.className = "dish-category";
    badge.textContent = item.category || "Other";
    top.appendChild(badge);
  }
  li.appendChild(top);

  const description = document.createElement("p");
  description.className = "dish-desc";
  description.textContent = item.ingredients.length > 0
    ? item.ingredients.join(", ")
    : "No ingredients recorded.";
  description.title = "Click to show or hide the full ingredient list";
  li.appendChild(description);

  if (status.type === "warning") {
    const warning = document.createElement("p");
    warning.className = "warning";
    warning.textContent = "Contains " + status.matches.join(", ");
    li.appendChild(warning);
  } else if (status.type === "unverified") {
    const note = document.createElement("p");
    note.className = "unverified";
    note.textContent = "No allergen information recorded. Please check with the kitchen.";
    li.appendChild(note);
  }

  const bottom = document.createElement("div");
  bottom.className = "dish-bottom";
  if (item.allergens.length > 0) {
    bottom.appendChild(createTags(item.allergens, status.matches));
  } else {
    bottom.appendChild(document.createElement("span"));
  }
  const actions = document.createElement("div");
  actions.className = "dish-actions";
  actions.appendChild(createButton("Edit", "edit", item.id, "Edit " + item.name));
  actions.appendChild(createButton("Delete", "delete", item.id, "Delete " + item.name));
  bottom.appendChild(actions);
  li.appendChild(bottom);

  return li;
}

document.addEventListener("DOMContentLoaded", init);
