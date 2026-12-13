// allergens.js
// Allergen list, matching logic and ingredient based suggestions.

const ALLERGENS = [
  "Gluten",
  "Milk",
  "Eggs",
  "Peanuts",
  "Tree Nuts",
  "Soy",
  "Fish",
  "Crustaceans",
  "Molluscs",
  "Sesame",
  "Celery",
  "Mustard",
  "Sulphites",
  "Lupin"
];

// Small keyword list used only to SUGGEST tags. Staff must always review them.
const ALLERGEN_KEYWORDS = {
  "Gluten": ["flour", "bread", "pasta", "noodle", "wheat", "barley", "rye", "couscous", "breadcrumb",
    "dough", "ravioli", "penne", "spaghetti", "fettuccine", "tagliatelle", "lasagna", 
    "dumpling", "tortilla", "croissant", "pancake", "focaccia", "granola", "breaded", "croutons",
    "oat milk", "puff pastry", "profiterole", "biscuit", "wet cake", "bechamel", "wrap", "sandwich",
    "burger", "bun", "corn flakes", "onion rings", "croquette", "fritters", "mac &", "pizza", "soy sauce",
    "cheesecake", "souffle", "tart dough", "toast"],
  "Milk": ["milk", "cheese", "butter", "cream", "yogurt", "yoghurt", "feta", "mozzarella", "parmesan",
    "cheddar", "camembert", "gruyere", "roquefort", "tulum", "kashar", "ice cream", "bechamel",
    "chocolate", "pesto", "souffle", "brulee", "nutella", "pancake", "tzatziki", "ravioli"],
  "Eggs": ["egg", "mayonnaise", "mayo", "aioli", "omelette", "menemen", "pancake", "breaded", "caesar",
    "souffle", "profiterole", "brulee", "cheesecake", "fritters", "croquette"],
  "Peanuts": ["peanut"],
  "Tree Nuts": ["almond", "walnut", "hazelnut", "cashew", "pistachio", "pecan", "pesto", "nutella"],
  "Soy": ["soy", "tofu", "edamame"],
  "Fish": ["fish", "salmon", "tuna", "cod", "anchovy", "anchovies", "sea bass", "caesar"],
  "Crustaceans": ["shrimp", "prawn", "crab", "lobster"],
  "Molluscs": ["mussel", "oyster", "squid", "clam", "octopus", "seafood"],
  "Sesame": ["sesame", "tahini"],
  "Celery": ["celery"],
  "Mustard": ["mustard"],
  "Sulphites": ["wine", "sulphite", "sulfite"],
  "Lupin": ["lupin"]
};

// Phrases that would cause wrong matches (plant milks, coconut, corn chips).
const IGNORED_PHRASES = ["coconut milk", "oat milk", "coconut", "corn tortilla", "buckwheat"];

// Allergens of an item that are also in the selected list.
function findMatches(item, selectedAllergens) {
  return item.allergens.filter(function (allergen) {
    return selectedAllergens.includes(allergen);
  });
}

// Decides how an item should be shown for the current selection.
// type "warning"    : the item has a recorded match
// type "unverified" : the item has no allergen data at all, so it is NOT called safe
// type "nomatch"    : allergen data exists but nothing matches (still needs verification)
// type "none"       : no allergen is selected, nothing to report
function getStatus(item, selectedAllergens) {
  if (selectedAllergens.length === 0) {
    return { type: "none", matches: [] };
  }
  const matches = findMatches(item, selectedAllergens);
  if (matches.length > 0) {
    return { type: "warning", matches: matches };
  }
  if (item.allergens.length === 0) {
    return { type: "unverified", matches: [] };
  }
  return { type: "nomatch", matches: [] };
}

// Suggests allergen tags from a list of ingredient names (and the meal name).
function suggestAllergens(ingredients) {
  const original = ingredients.join(" ").toLowerCase();
  let text = original;
  IGNORED_PHRASES.forEach(function (phrase) {
    text = text.split(phrase).join(" ");
  });
  // Oat drink is plant based, but oats contain gluten.
  if (original.includes("oat milk")) {
    text += " wheat";
  }
  return ALLERGENS.filter(function (allergen) {
    return ALLERGEN_KEYWORDS[allergen].some(function (word) {
      return text.includes(word);
    });
  });
}
