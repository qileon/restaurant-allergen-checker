// menu.js
// Menu management: validation, add, edit, delete and search.
// These functions only work with data. They never touch the page,
// so they are easy to test.

// Turns "Flour, Cheese,  Tomato" into ["Flour", "Cheese", "Tomato"].
function parseIngredients(text) {
  const seen = new Set();
  const result = [];
  text.split(",").forEach(function (part) {
    const value = part.trim();
    const key = value.toLowerCase();
    if (value !== "" && !seen.has(key)) {
      seen.add(key);
      result.push(value);
    }
  });
  return result;
}

// Returns a list of error messages. An empty list means the data is valid.
// editingId is the id of the item being edited (or null when adding).
function validateItem(data, items, editingId) {
  const errors = [];
  const name = data.name.trim();

  if (name === "") {
    errors.push("Meal name is required.");
  } else if (name.length > 60) {
    errors.push("Meal name must be 60 characters or fewer.");
  } else {
    const duplicate = items.some(function (item) {
      return item.id !== editingId && item.name.toLowerCase() === name.toLowerCase();
    });
    if (duplicate) {
      errors.push("A menu item with this name already exists.");
    }
  }

  if (data.category && !CATEGORIES.includes(data.category)) {
    errors.push("Unknown category: " + data.category);
  }

  data.ingredients.forEach(function (ingredient) {
    if (ingredient.length > 80) {
      errors.push('Ingredient "' + ingredient.slice(0, 15) + '..." is too long (max 80 characters).');
    }
  });

  data.allergens.forEach(function (allergen) {
    if (!ALLERGENS.includes(allergen)) {
      errors.push("Unknown allergen: " + allergen);
    }
  });

  return errors;
}

// Category list used by the form and the category filter.
const CATEGORIES = [
  "Breakfast", "Starters & Sharing", "Salad", "Burger & Wrap", "Pizza", "Pasta & Risotto",
  "Main Course", "Chicken", "Seafood", "Bowl", "Vegetarian & Vegan", "Sandwich & Croissant",
  "Kids", "Dessert", "Drinks", "Other"
];

function nextId(items) {
  return items.reduce(function (max, item) {
    return Math.max(max, item.id);
  }, 0) + 1;
}

// The functions below return a NEW array and leave the old one unchanged.
function addItem(items, data) {
  const newItem = {
    id: nextId(items),
    name: data.name.trim(),
    category: data.category || "Other",
    ingredients: data.ingredients,
    allergens: data.allergens
  };
  return items.concat([newItem]);
}

function updateItem(items, id, data) {
  return items.map(function (item) {
    if (item.id !== id) {
      return item;
    }
    return {
      id: id,
      name: data.name.trim(),
      category: data.category || "Other",
      ingredients: data.ingredients,
      allergens: data.allergens
    };
  });
}

function deleteItem(items, id) {
  return items.filter(function (item) {
    return item.id !== id;
  });
}

// Case-insensitive search by meal name. An empty query returns everything.
function searchItems(items, query) {
  const q = query.trim().toLowerCase();
  if (q === "") {
    return items;
  }
  return items.filter(function (item) {
    return item.name.toLowerCase().includes(q);
  });
}

// Keeps only the items of one category. An empty category means "all".
function filterByCategory(items, category) {
  if (!category) {
    return items;
  }
  return items.filter(function (item) {
    return (item.category || "Other") === category;
  });
}
