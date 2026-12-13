// menu-data.js
// Default restaurant menu (food and non-alcoholic drinks).
// Allergen tags were suggested automatically from the printed menu text
// (see suggestAllergens in allergens.js) and MUST be verified by kitchen staff.
// Items with no ingredient text have no allergen data on purpose, so the app
// shows them as "not confirmed safe".

const MENU_DATA = [
  {
    "id": 1,
    "name": "Burger (Caramelized Onion)",
    "category": "Burger & Wrap",
    "ingredients": [
      "160 g beef patty",
      "burger sauce",
      "pickles",
      "lettuce",
      "caramelized onion",
      "served with onion rings and fries"
    ],
    "allergens": [
      "Gluten"
    ]
  },
  {
    "id": 2,
    "name": "Burger (Cheddar)",
    "category": "Burger & Wrap",
    "ingredients": [
      "160 g beef patty",
      "burger sauce",
      "pickles",
      "lettuce",
      "cheddar cheese",
      "caramelized onion",
      "served with fries and onion rings"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 3,
    "name": "Burger (BBQ & Sriracha)",
    "category": "Burger & Wrap",
    "ingredients": [
      "180 g beef patty",
      "burger sauce",
      "pickles",
      "lettuce",
      "cheddar cheese",
      "BBQ sauce",
      "sriracha sauce",
      "caramelized onion",
      "served with fries and onion rings"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 4,
    "name": "Burger (Mushroom)",
    "category": "Burger & Wrap",
    "ingredients": [
      "160 g beef patty",
      "burger sauce",
      "pickles",
      "lettuce",
      "cheddar cheese",
      "mushroom",
      "caramelized onion",
      "served with fries",
      "onion rings and spicy mayonnaise"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 5,
    "name": "Burger (Roasted Pepper & Smoked Beef)",
    "category": "Burger & Wrap",
    "ingredients": [
      "160 g beef patty",
      "burger sauce",
      "pickles",
      "lettuce",
      "roasted hot pepper puree",
      "avocado salsa",
      "cheddar cheese",
      "smoked beef",
      "caramelized onion",
      "served with fries and onion rings"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 6,
    "name": "Short Rib Burger",
    "category": "Burger & Wrap",
    "ingredients": [
      "80 g oven-baked short rib pieces",
      "burger sauce",
      "pickles",
      "lettuce",
      "cheddar cheese",
      "mushroom",
      "caramelized onion",
      "served with fries and onion rings"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 7,
    "name": "Burger (Avocado & Cream Garlic)",
    "category": "Burger & Wrap",
    "ingredients": [
      "160 g beef patty",
      "roasted pepper avocado puree",
      "pickles",
      "lettuce",
      "shoestring fries",
      "cheddar cheese",
      "caramelized onion",
      "mushroom",
      "cream garlic sauce",
      "served with fries",
      "burger sauce and onion rings"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 8,
    "name": "West Side Burger",
    "category": "Burger & Wrap",
    "ingredients": [
      "160 g beef patty",
      "burger sauce",
      "pickles",
      "lettuce",
      "colorful pepper corn salsa",
      "cheddar cheese",
      "caramelized onion",
      "smoked beef",
      "onion rings",
      "jalapeno",
      "served with fries"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 9,
    "name": "Smoked Beef Burger",
    "category": "Burger & Wrap",
    "ingredients": [
      "160 g beef patty",
      "burger sauce",
      "pickles",
      "lettuce",
      "avocado sauce",
      "smoked beef",
      "cheddar",
      "caramelized onion",
      "served with fries and onion rings"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 10,
    "name": "Chicken Katsu Burger",
    "category": "Burger & Wrap",
    "ingredients": [
      "Buttered burger bun",
      "160 g breaded chicken thigh",
      "tonkatsu sauce",
      "aioli sauce",
      "pickles",
      "served with fries"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 11,
    "name": "Cheddar Beef Wrap",
    "category": "Burger & Wrap",
    "ingredients": [
      "Sauteed beef pieces with mushroom",
      "onion and colorful peppers",
      "tomato",
      "parsley",
      "sumac",
      "cheddar cheese",
      "served with Mediterranean greens and fries"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 12,
    "name": "Mozzarella Crispy Chicken Wrap",
    "category": "Burger & Wrap",
    "ingredients": [
      "Tortilla wrap with fried chicken pieces",
      "mozzarella cheese",
      "shoestring fries",
      "avocado salsa",
      "caramelized onion",
      "kashar cheese",
      "spicy mayonnaise",
      "fries and greens"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 13,
    "name": "Falafel Wrap",
    "category": "Burger & Wrap",
    "ingredients": [
      "Tortilla wrap with falafel",
      "avocado",
      "walnut",
      "mint",
      "cucumber",
      "Mediterranean greens"
    ],
    "allergens": [
      "Gluten",
      "Tree Nuts"
    ]
  },
  {
    "id": 14,
    "name": "Margherita",
    "category": "Pizza",
    "ingredients": [
      "Pizza sauce",
      "mozzarella cheese",
      "fresh mozzarella",
      "basil",
      "tomato"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 15,
    "name": "Short Rib Pizza",
    "category": "Pizza",
    "ingredients": [
      "Pizza sauce",
      "mozzarella cheese",
      "oven-baked beef short rib pieces",
      "caramelized onion",
      "village pepper",
      "cheddar cheese",
      "fresh thyme"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 16,
    "name": "Four Cheese",
    "category": "Pizza",
    "ingredients": [
      "Cream cheese",
      "goat cheese",
      "roquefort cheese",
      "parmesan cheese",
      "tomato",
      "arugula"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 17,
    "name": "BBQ Beef",
    "category": "Pizza",
    "ingredients": [
      "Pizza sauce",
      "mozzarella cheese",
      "grilled sliced beef",
      "BBQ sauce",
      "caramelized onion",
      "colorful peppers",
      "arugula"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 18,
    "name": "Combo",
    "category": "Pizza",
    "ingredients": [
      "Pizza sauce",
      "mozzarella cheese",
      "salami",
      "sausage",
      "hot dog",
      "colorful peppers",
      "tomato",
      "olives"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 19,
    "name": "Mushroom Pizza",
    "category": "Pizza",
    "ingredients": [
      "Pizza sauce",
      "mozzarella cheese",
      "button mushroom",
      "wild mushroom",
      "sauteed onion",
      "tomato",
      "basil"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 20,
    "name": "Napoli Pizza",
    "category": "Pizza",
    "ingredients": [
      "Sourdough pizza dough",
      "pizza sauce",
      "mozzarella cheese",
      "fresh mozzarella",
      "pesto sauce",
      "zucchini",
      "olives",
      "roasted pepper",
      "basil"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 21,
    "name": "Steak Pizza",
    "category": "Pizza",
    "ingredients": [
      "Pizza sauce",
      "mozzarella cheese",
      "spiced grilled sirloin slices",
      "parmesan",
      "mushroom",
      "caramelized onion",
      "shoestring fries"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 22,
    "name": "Smoked Beef Parmesan Pizza",
    "category": "Pizza",
    "ingredients": [
      "Sourdough pizza dough",
      "pizza sauce",
      "mozzarella cheese",
      "smoked beef",
      "parmesan",
      "jalapeno",
      "arugula"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 23,
    "name": "Mexican Pizza",
    "category": "Pizza",
    "ingredients": [
      "Pizza sauce",
      "mozzarella cheese",
      "fajita-spiced grilled sliced beef",
      "caramelized onion",
      "jalapeno",
      "tomato",
      "cheddar cheese",
      "Mexican beans",
      "arugula"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 24,
    "name": "Vegetarian Pizza",
    "category": "Pizza",
    "ingredients": [
      "Sourdough pizza dough",
      "colorful roasted peppers",
      "mushroom",
      "grilled zucchini",
      "caramelized onion",
      "pesto sauce"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 25,
    "name": "Grilled Meatballs 240 g",
    "category": "Main Course",
    "ingredients": [
      "Sauteed vegetables",
      "rice",
      "french fries",
      "salsa sauce"
    ],
    "allergens": []
  },
  {
    "id": 26,
    "name": "Spicy Tenderloin Bites",
    "category": "Main Course",
    "ingredients": [
      "Grilled tenderloin pieces",
      "cream garlic sauce",
      "potatoes",
      "beluga lentil mix and broccoli"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 27,
    "name": "Three Mushroom Tenderloin",
    "category": "Main Course",
    "ingredients": [
      "Grilled tenderloin with wild mushroom sauce",
      "truffle oil",
      "sauteed vegetables",
      "baby potatoes"
    ],
    "allergens": []
  },
  {
    "id": 28,
    "name": "Cafe de Paris",
    "category": "Main Course",
    "ingredients": [
      "Grilled tenderloin",
      "cafe de paris sauce",
      "french fries"
    ],
    "allergens": []
  },
  {
    "id": 29,
    "name": "New York Steak",
    "category": "Main Course",
    "ingredients": [
      "Grilled tenderloin",
      "demi glace sauce",
      "sauteed vegetables",
      "fried potatoes"
    ],
    "allergens": []
  },
  {
    "id": 30,
    "name": "Fajita",
    "category": "Main Course",
    "ingredients": [
      "Chicken",
      "beef or combo grilled meat or chicken pieces",
      "spiced sauce",
      "colorful peppers",
      "onion",
      "jalapeno",
      "strained yogurt",
      "salsa and avocado sauce"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 31,
    "name": "Cream Garlic Steak",
    "category": "Main Course",
    "ingredients": [
      "Grilled tenderloin with cream garlic sauce and sauteed potatoes"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 32,
    "name": "Grilled Tenderloin with Thyme",
    "category": "Main Course",
    "ingredients": [
      "Grilled tenderloin",
      "sauteed vegetables",
      "broccoli"
    ],
    "allergens": []
  },
  {
    "id": 33,
    "name": "Grilled Chicken Breast with Thyme",
    "category": "Main Course",
    "ingredients": [
      "Grilled chicken marinated in a special thyme sauce",
      "sauteed vegetables"
    ],
    "allergens": []
  },
  {
    "id": 34,
    "name": "Grilled Zucchini with Basket Cheese",
    "category": "Main Course",
    "ingredients": [
      "Grilled basil zucchini strips",
      "grilled basket cheese",
      "walnut",
      "dried tzatziki"
    ],
    "allergens": [
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 35,
    "name": "Homestyle Meatballs 120 g",
    "category": "Main Course",
    "ingredients": [
      "Rice",
      "potatoes",
      "onion croquette"
    ],
    "allergens": [
      "Gluten",
      "Eggs"
    ]
  },
  {
    "id": 36,
    "name": "Meatball Bowl",
    "category": "Bowl",
    "ingredients": [
      "Grilled meatballs",
      "basmati rice",
      "dried tzatziki",
      "french fries",
      "tomato",
      "cucumber",
      "red onion"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 37,
    "name": "Cajun Steak Bowl",
    "category": "Bowl",
    "ingredients": [
      "Cajun-spiced grilled sirloin",
      "fried potatoes",
      "buckwheat",
      "lentils",
      "bechamel sauce",
      "crispy chickpeas",
      "buttered thyme cajun sauce"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 38,
    "name": "Sriracha Salmon Bowl",
    "category": "Bowl",
    "ingredients": [
      "Marinated grilled salmon skewer",
      "basmati rice",
      "avocado salsa",
      "cajun cauliflower",
      "red onion",
      "dill",
      "spring onion",
      "spicy mayonnaise"
    ],
    "allergens": [
      "Eggs",
      "Fish"
    ]
  },
  {
    "id": 39,
    "name": "Florida Chicken Bowl",
    "category": "Bowl",
    "ingredients": [
      "Grilled chicken pieces marinated in a special sauce",
      "rice",
      "corn salsa",
      "orange",
      "carrot",
      "cucumber",
      "grated coconut"
    ],
    "allergens": []
  },
  {
    "id": 40,
    "name": "Morocco Chicken Bowl",
    "category": "Bowl",
    "ingredients": [
      "Marinated grilled boneless chicken thigh slices",
      "rice",
      "sauteed vegetables",
      "fried cauliflower and chickpeas",
      "hummus",
      "grilled bread"
    ],
    "allergens": [
      "Gluten"
    ]
  },
  {
    "id": 41,
    "name": "Cajun Shrimp Bowl",
    "category": "Bowl",
    "ingredients": [
      "Cajun-spiced shrimp in butter",
      "avocado puree",
      "corn salsa",
      "tomato",
      "cucumber",
      "colorful peppers",
      "red onion",
      "spicy mayonnaise"
    ],
    "allergens": [
      "Milk",
      "Eggs",
      "Crustaceans"
    ]
  },
  {
    "id": 42,
    "name": "Fajita Bowl",
    "category": "Bowl",
    "ingredients": [
      "Grilled sirloin and chicken breast",
      "rice",
      "grilled pepper mix",
      "tomato",
      "cucumber",
      "Mexican beans",
      "jalapeno",
      "avocado puree",
      "strained yogurt",
      "salsa sauce",
      "special sauce"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 43,
    "name": "Lentil Tuna Bowl",
    "category": "Bowl",
    "ingredients": [
      "Buckwheat and beluga lentil mix",
      "green beans with sesame oil",
      "boiled potato",
      "tuna",
      "red onion",
      "dill",
      "olive oil"
    ],
    "allergens": [
      "Fish",
      "Sesame"
    ]
  },
  {
    "id": 44,
    "name": "Crispy Vegan Bowl",
    "category": "Bowl",
    "ingredients": [
      "Carrot and beet patties on Mediterranean greens",
      "corn",
      "salsa",
      "tomato",
      "cucumber",
      "avocado",
      "buckwheat and lentil mix"
    ],
    "allergens": []
  },
  {
    "id": 45,
    "name": "Vegan Buddha Bowl",
    "category": "Bowl",
    "ingredients": [
      "Mediterranean greens with tomato",
      "cucumber",
      "hummus",
      "avocado",
      "buckwheat and lentil mix",
      "falafel balls",
      "tahini sauce"
    ],
    "allergens": [
      "Sesame"
    ]
  },
  {
    "id": 46,
    "name": "Beluga Lentil Patty Bowl",
    "category": "Bowl",
    "ingredients": [
      "Mediterranean greens with beluga lentil patties",
      "corn salsa",
      "chickpeas",
      "carrot",
      "cucumber",
      "buckwheat and lentil mix",
      "avocado"
    ],
    "allergens": []
  },
  {
    "id": 47,
    "name": "Chicken Mushroom",
    "category": "Chicken",
    "ingredients": [
      "Breaded fried chicken",
      "mushroom",
      "melted kashar cheese",
      "greens",
      "fried mushroom",
      "french fries",
      "paysanne sauce"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 48,
    "name": "Sweet and Sour Chicken",
    "category": "Chicken",
    "ingredients": [
      "Chicken pieces sauteed with colorful peppers",
      "carrot",
      "zucchini",
      "corn",
      "sweet and sour sauce",
      "mushroom",
      "sliced almonds and sesame",
      "served with rice and potatoes"
    ],
    "allergens": [
      "Tree Nuts",
      "Sesame"
    ]
  },
  {
    "id": 49,
    "name": "Jamaican Chicken",
    "category": "Chicken",
    "ingredients": [
      "Grilled boneless skinless thigh",
      "rice",
      "fried cauliflower",
      "vegetables",
      "grilled tomato"
    ],
    "allergens": []
  },
  {
    "id": 50,
    "name": "Sweet Chilli Chicken",
    "category": "Chicken",
    "ingredients": [
      "Fried chicken pieces",
      "sweet chili sauce",
      "spring onion",
      "rice"
    ],
    "allergens": []
  },
  {
    "id": 51,
    "name": "Grilled Chicken Skewer",
    "category": "Chicken",
    "ingredients": [
      "Spiced grilled chicken",
      "rice",
      "sauteed vegetables",
      "potatoes"
    ],
    "allergens": []
  },
  {
    "id": 52,
    "name": "Chicken Schnitzel",
    "category": "Chicken",
    "ingredients": [
      "Breaded fried chicken",
      "apple",
      "arugula",
      "potatoes"
    ],
    "allergens": [
      "Gluten",
      "Eggs"
    ]
  },
  {
    "id": 53,
    "name": "Almond Crispy Chicken",
    "category": "Chicken",
    "ingredients": [
      "Breaded chicken with sliced almond and breadcrumb coating",
      "potatoes",
      "purslane",
      "cream sauce",
      "honey mustard sauce"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs",
      "Tree Nuts",
      "Mustard"
    ]
  },
  {
    "id": 54,
    "name": "Chicken Florentine",
    "category": "Chicken",
    "ingredients": [
      "Marinated grilled chicken breast",
      "rice",
      "potatoes",
      "sauteed spinach cream garlic sauce"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 55,
    "name": "Curry Chicken",
    "category": "Chicken",
    "ingredients": [
      "Boneless skinless thigh sauteed with colorful pepper",
      "corn",
      "almond",
      "rice and potatoes"
    ],
    "allergens": [
      "Tree Nuts"
    ]
  },
  {
    "id": 56,
    "name": "Caprese Chicken",
    "category": "Chicken",
    "ingredients": [
      "Marinated grilled chicken breast",
      "fresh mozzarella",
      "tomato",
      "avocado",
      "sauteed vegetables",
      "arugula",
      "basil sauce"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 57,
    "name": "Avocado Salsa Chicken",
    "category": "Chicken",
    "ingredients": [
      "Marinated grilled chicken breast",
      "sauteed vegetables",
      "avocado salsa",
      "basmati rice",
      "BBQ sauce"
    ],
    "allergens": []
  },
  {
    "id": 58,
    "name": "Mexican Chicken",
    "category": "Chicken",
    "ingredients": [
      "Marinated grilled chicken thigh",
      "vegetable Mexican sauce",
      "basmati rice",
      "potatoes"
    ],
    "allergens": []
  },
  {
    "id": 59,
    "name": "Hawaii Chicken",
    "category": "Chicken",
    "ingredients": [
      "Marinated grilled chicken thigh",
      "rice",
      "roasted pepper",
      "green beans",
      "mango sauce"
    ],
    "allergens": []
  },
  {
    "id": 60,
    "name": "Grilled Salmon",
    "category": "Seafood",
    "ingredients": [
      "Grilled salmon on a bed of sauteed spinach",
      "baby potatoes",
      "arugula",
      "dip sauce"
    ],
    "allergens": [
      "Fish"
    ]
  },
  {
    "id": 61,
    "name": "Fish & Chips",
    "category": "Seafood",
    "ingredients": [
      "Breaded fried skinless sea bass (two pieces)",
      "french fries",
      "arugula",
      "dip sauce"
    ],
    "allergens": [
      "Gluten",
      "Eggs",
      "Fish"
    ]
  },
  {
    "id": 62,
    "name": "Paella",
    "category": "Seafood",
    "ingredients": [
      "Shrimp",
      "shelled mussels",
      "squid",
      "corn",
      "peas",
      "turmeric",
      "colorful peppers",
      "wine sauce"
    ],
    "allergens": [
      "Crustaceans",
      "Molluscs",
      "Sulphites"
    ]
  },
  {
    "id": 63,
    "name": "Baked Salmon with Buckwheat",
    "category": "Seafood",
    "ingredients": [
      "Spiced salmon baked in a pouch",
      "buckwheat",
      "avocado",
      "broccoli",
      "cucumber"
    ],
    "allergens": [
      "Fish"
    ]
  },
  {
    "id": 64,
    "name": "Formaggio Ravioli",
    "category": "Pasta & Risotto",
    "ingredients": [
      "Pasta filled with cream cheese",
      "cottage cheese and mozzarella",
      "spinach",
      "tomato cream sauce"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 65,
    "name": "Penne all'Arrabbiata",
    "category": "Pasta & Risotto",
    "ingredients": [
      "Garlic",
      "spicy tomato sauce",
      "parmesan cheese"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 66,
    "name": "Tagliatelle Alfredo",
    "category": "Pasta & Risotto",
    "ingredients": [
      "Pesto cream sauce",
      "mushroom",
      "parmesan cheese"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 67,
    "name": "Mac & Cheese",
    "category": "Pasta & Risotto",
    "ingredients": [
      "Pasta in creamy cheese sauce",
      "garlic and fresh basil"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 68,
    "name": "Fettuccine Chicken Al Pesto",
    "category": "Pasta & Risotto",
    "ingredients": [
      "Sauteed chicken pieces",
      "mushroom",
      "colorful peppers",
      "pesto cream",
      "parmesan cheese"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 69,
    "name": "BC Fredo",
    "category": "Pasta & Risotto",
    "ingredients": [
      "Creamy pesto sauce",
      "cajun-spiced grilled chicken",
      "parmesan cheese"
    ],
    "allergens": [
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 70,
    "name": "House Dumplings",
    "category": "Pasta & Risotto",
    "ingredients": [
      "Buttered mint sauce and yogurt"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 71,
    "name": "Spaghetti Bolognese",
    "category": "Pasta & Risotto",
    "ingredients": [
      "Tomato minced meat sauce",
      "parmesan cheese"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 72,
    "name": "Baked Lasagna",
    "category": "Pasta & Risotto",
    "ingredients": [
      "Bolognese sauce",
      "bechamel sauce",
      "kashar cheese",
      "tomato sauce"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 73,
    "name": "Crispy Chicken Mac & Cheese",
    "category": "Pasta & Risotto",
    "ingredients": [
      "Pasta in creamy cheese sauce",
      "sliced almonds",
      "fried chicken",
      "garlic",
      "parmesan and fresh basil"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 74,
    "name": "Jamaican Chicken Fettuccine",
    "category": "Pasta & Risotto",
    "ingredients": [
      "Creamy pesto sauce",
      "jamaican-spiced grilled chicken",
      "spring onion",
      "parmesan cheese"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 75,
    "name": "Truffle Shrimp Spaghetti",
    "category": "Pasta & Risotto",
    "ingredients": [
      "Shrimp",
      "cream",
      "mushroom mix",
      "basil",
      "dill",
      "spring onion",
      "garlic",
      "parmesan",
      "truffle oil"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Crustaceans"
    ]
  },
  {
    "id": 76,
    "name": "Seafood Spaghetti",
    "category": "Pasta & Risotto",
    "ingredients": [
      "Tomato sauce",
      "squid",
      "shrimp",
      "mussels",
      "parmesan",
      "spring onion",
      "dill",
      "garlic"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Crustaceans",
      "Molluscs"
    ]
  },
  {
    "id": 77,
    "name": "Chicken & Vegetable Noodles",
    "category": "Pasta & Risotto",
    "ingredients": [
      "Chinese noodles",
      "chicken",
      "carrot",
      "zucchini",
      "mushroom",
      "colorful peppers",
      "soy sauce",
      "sesame oil",
      "sesame",
      "parsley"
    ],
    "allergens": [
      "Gluten",
      "Soy",
      "Sesame"
    ]
  },
  {
    "id": 78,
    "name": "Beef & Vegetable Noodles",
    "category": "Pasta & Risotto",
    "ingredients": [
      "Chinese noodles",
      "beef",
      "carrot",
      "zucchini",
      "mushroom",
      "colorful peppers",
      "soy sauce",
      "sesame oil",
      "sesame",
      "parsley"
    ],
    "allergens": [
      "Gluten",
      "Soy",
      "Sesame"
    ]
  },
  {
    "id": 79,
    "name": "Shrimp Noodles",
    "category": "Pasta & Risotto",
    "ingredients": [
      "Chinese noodles",
      "shrimp",
      "carrot",
      "zucchini",
      "mushroom",
      "colorful peppers",
      "soy sauce",
      "sesame oil",
      "sesame",
      "fresh spices"
    ],
    "allergens": [
      "Gluten",
      "Soy",
      "Crustaceans",
      "Sesame"
    ]
  },
  {
    "id": 80,
    "name": "Risotto Milanese",
    "category": "Pasta & Risotto",
    "ingredients": [
      "Saffron risotto",
      "mushroom",
      "caramelized onion",
      "colorful peppers",
      "oven-baked beef short rib pieces",
      "butter",
      "cream",
      "truffle oil",
      "parmesan cheese"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 81,
    "name": "Mushroom Risotto",
    "category": "Pasta & Risotto",
    "ingredients": [
      "Button mushroom",
      "wild mushroom",
      "caramelized onion",
      "truffle oil",
      "cream",
      "butter",
      "parmesan cheese"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 82,
    "name": "Shrimp Risotto",
    "category": "Pasta & Risotto",
    "ingredients": [
      "Shrimp",
      "spring onion",
      "garlic",
      "butter",
      "dill",
      "cream",
      "parmesan cheese"
    ],
    "allergens": [
      "Milk",
      "Crustaceans"
    ]
  },
  {
    "id": 83,
    "name": "Carrot Soup",
    "category": "Vegetarian & Vegan",
    "ingredients": [
      "Carrot",
      "potato",
      "chickpeas",
      "celery",
      "ginger"
    ],
    "allergens": [
      "Celery"
    ]
  },
  {
    "id": 84,
    "name": "Fusilli with Tomato Sauce",
    "category": "Vegetarian & Vegan",
    "ingredients": [
      "Onion",
      "garlic",
      "tomato",
      "parsley"
    ],
    "allergens": []
  },
  {
    "id": 85,
    "name": "Fusilli with Lentils",
    "category": "Vegetarian & Vegan",
    "ingredients": [
      "Tomato sauce",
      "buckwheat",
      "green lentils",
      "beluga lentils"
    ],
    "allergens": []
  },
  {
    "id": 86,
    "name": "Kids Penne",
    "category": "Kids",
    "ingredients": [
      "Tomato sauce"
    ],
    "allergens": [
      "Gluten"
    ]
  },
  {
    "id": 87,
    "name": "Kids Mixed Pizza",
    "category": "Kids",
    "ingredients": [
      "Pizza sauce",
      "mozzarella cheese",
      "sausage",
      "salami",
      "hot dog",
      "corn kernels"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 88,
    "name": "Kids Margherita Pizza",
    "category": "Kids",
    "ingredients": [
      "Pizza sauce",
      "mozzarella cheese",
      "tomato"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 89,
    "name": "Nutella Pancake",
    "category": "Kids",
    "ingredients": [
      "Two fresh pancakes with cottage cheese",
      "banana",
      "chocolate sauce"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs",
      "Tree Nuts"
    ]
  },
  {
    "id": 90,
    "name": "Kids Burger 120 g",
    "category": "Kids",
    "ingredients": [
      "Burger sauce",
      "lettuce",
      "pickles",
      "grilled patty",
      "cheddar",
      "onion croquette",
      "fries"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 91,
    "name": "Kids Crispy Chicken",
    "category": "Kids",
    "ingredients": [
      "Breaded fried chicken pieces",
      "onion croquette",
      "fries"
    ],
    "allergens": [
      "Gluten",
      "Eggs"
    ]
  },
  {
    "id": 92,
    "name": "Mediterranean Salad",
    "category": "Salad",
    "ingredients": [
      "Iceberg slices and Mediterranean greens",
      "cucumber",
      "white cheese",
      "olives",
      "walnut",
      "arugula",
      "corn",
      "capers",
      "tomato",
      "olive oil lemon dressing"
    ],
    "allergens": [
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 93,
    "name": "Camembert Salad",
    "category": "Salad",
    "ingredients": [
      "Purslane",
      "arugula",
      "camembert cheese",
      "avocado",
      "pumpkin seeds",
      "strawberry",
      "cranberry",
      "blueberry",
      "sliced almonds",
      "poppy seeds",
      "sesame and plum mango dressing"
    ],
    "allergens": [
      "Milk",
      "Tree Nuts",
      "Sesame"
    ]
  },
  {
    "id": 94,
    "name": "Cajun Salad",
    "category": "Salad",
    "ingredients": [
      "Mediterranean greens with cajun-spiced fried chicken pieces",
      "grated kashar cheese",
      "tomato",
      "honey mustard sauce"
    ],
    "allergens": [
      "Milk",
      "Mustard"
    ]
  },
  {
    "id": 95,
    "name": "Three Cheese Chicken Salad",
    "category": "Salad",
    "ingredients": [
      "Mediterranean greens with cheddar",
      "aged kashar",
      "tulum cheese",
      "grilled chicken breast",
      "carrot",
      "apple",
      "walnut",
      "tomato and paysanne sauce"
    ],
    "allergens": [
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 96,
    "name": "Beef Salad",
    "category": "Salad",
    "ingredients": [
      "Mediterranean greens with tenderloin pieces sauteed with mushroom and vegetables",
      "tomato",
      "cucumber",
      "beetroot",
      "tulum cheese and paysanne sauce"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 97,
    "name": "Omega 3 Salad",
    "category": "Salad",
    "ingredients": [
      "Mediterranean greens",
      "grilled salmon pieces",
      "broccoli",
      "flaxseed",
      "pumpkin seeds",
      "capers",
      "tomato",
      "avocado",
      "carrot",
      "olive oil lemon dressing"
    ],
    "allergens": [
      "Fish"
    ]
  },
  {
    "id": 98,
    "name": "Caesar Salad Classic",
    "category": "Salad",
    "ingredients": [
      "Lettuce leaves with croutons",
      "caesar sauce",
      "parmesan cheese"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs",
      "Fish"
    ]
  },
  {
    "id": 99,
    "name": "Caesar Salad with Chicken",
    "category": "Salad",
    "ingredients": [
      "Lettuce leaves with grilled chicken",
      "croutons",
      "caesar sauce",
      "parmesan cheese"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs",
      "Fish"
    ]
  },
  {
    "id": 100,
    "name": "Falafel Salad",
    "category": "Salad",
    "ingredients": [
      "Lettuce and arugula with fried chickpea balls",
      "tulum cheese",
      "corn",
      "tomato",
      "sour dressing"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 101,
    "name": "Crispy Artichoke Salad",
    "category": "Salad",
    "ingredients": [
      "Mediterranean greens with fried artichoke hearts",
      "orange",
      "cranberry",
      "walnut",
      "smoked beef",
      "gruyere cheese",
      "plum sauce"
    ],
    "allergens": [
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 102,
    "name": "Tuna Salad",
    "category": "Salad",
    "ingredients": [
      "Mediterranean greens",
      "arugula with tuna",
      "boiled potato",
      "tomato",
      "cucumber",
      "capers",
      "green olives",
      "red onion",
      "dill",
      "egg",
      "green beans",
      "oil and lemon"
    ],
    "allergens": [
      "Eggs",
      "Fish"
    ]
  },
  {
    "id": 103,
    "name": "Sriracha Crispy Chicken Salad",
    "category": "Salad",
    "ingredients": [
      "Mediterranean greens with breaded crispy chicken",
      "avocado",
      "orange",
      "sunflower seeds",
      "pumpkin seeds",
      "nigella seeds",
      "tomato",
      "special sauce"
    ],
    "allergens": [
      "Gluten",
      "Eggs"
    ]
  },
  {
    "id": 104,
    "name": "Smoked Salmon Salad",
    "category": "Salad",
    "ingredients": [
      "Mediterranean greens with arugula",
      "tomato",
      "cucumber",
      "corn",
      "capers",
      "smoked salmon",
      "red onion",
      "pumpkin seeds",
      "dill",
      "caesar sauce"
    ],
    "allergens": [
      "Eggs",
      "Fish"
    ]
  },
  {
    "id": 105,
    "name": "Avocado and Goat Cheese Salad",
    "category": "Salad",
    "ingredients": [
      "Almond-breaded goat cheese",
      "avocado",
      "purslane",
      "walnut",
      "tomato",
      "cucumber",
      "carrot",
      "nigella seeds",
      "honey",
      "sunflower seeds",
      "plum sauce"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs",
      "Tree Nuts"
    ]
  },
  {
    "id": 106,
    "name": "Salmon Antioxidant Salad",
    "category": "Salad",
    "ingredients": [
      "Mediterranean greens with grilled salmon",
      "broccoli",
      "avocado",
      "grapes",
      "pear",
      "almond",
      "artichoke hearts",
      "beetroot",
      "spicy mayonnaise"
    ],
    "allergens": [
      "Eggs",
      "Tree Nuts",
      "Fish"
    ]
  },
  {
    "id": 107,
    "name": "Cheese Plate",
    "category": "Starters & Sharing",
    "ingredients": [
      "Gruyere",
      "izmir tulum cheese",
      "roquefort cheese",
      "camembert",
      "parmesan",
      "almond goat cheese",
      "walnut",
      "kalamata olives",
      "apple",
      "strawberry"
    ],
    "allergens": [
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 108,
    "name": "Avocado Salmon Tartine",
    "category": "Starters & Sharing",
    "ingredients": [
      "Multigrain bread with cream cheese",
      "avocado",
      "smoked salmon",
      "purslane",
      "dill",
      "pickles",
      "ginger",
      "red onion",
      "capers and greens"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Fish"
    ]
  },
  {
    "id": 109,
    "name": "Smoked Salmon & Mozzarella",
    "category": "Starters & Sharing",
    "ingredients": [
      "Smoked salmon",
      "fresh mozzarella cheese",
      "caper berries",
      "sunflower seeds",
      "arugula",
      "kalamata olives",
      "cucumber",
      "red onion",
      "cream sauce"
    ],
    "allergens": [
      "Milk",
      "Fish"
    ]
  },
  {
    "id": 110,
    "name": "Smoked Sirloin",
    "category": "Starters & Sharing",
    "ingredients": [
      "Smoked sirloin",
      "caper berries",
      "arugula",
      "parmesan cheese",
      "multigrain bread",
      "avocado",
      "vinaigrette sauce"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 111,
    "name": "Mozzarella Caprese",
    "category": "Starters & Sharing",
    "ingredients": [
      "Tomato",
      "mozzarella cheese",
      "arugula",
      "sliced almonds",
      "avocado",
      "pesto sauce"
    ],
    "allergens": [
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 112,
    "name": "Baked Camembert with Mango",
    "category": "Starters & Sharing",
    "ingredients": [
      "Baked camembert cheese",
      "apple mango marmalade",
      "walnut",
      "honey",
      "toasted bread"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 113,
    "name": "Shrimp & Smoked Salmon Plate",
    "category": "Starters & Sharing",
    "ingredients": [
      "Smoked salmon",
      "cajun-spiced shrimp",
      "avocado",
      "dill",
      "greens and vinaigrette sauce"
    ],
    "allergens": [
      "Fish",
      "Crustaceans"
    ]
  },
  {
    "id": 114,
    "name": "Antipasti Plate",
    "category": "Starters & Sharing",
    "ingredients": [
      "Ginger green olives",
      "artichoke hearts",
      "camembert",
      "parmesan",
      "walnut",
      "pickles",
      "smoked beef",
      "meat sticks",
      "beef bacon"
    ],
    "allergens": [
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 115,
    "name": "Cajun Chicken Basket",
    "category": "Starters & Sharing",
    "ingredients": [
      "Cajun-spiced fried chicken pieces",
      "fries",
      "greens",
      "honey mustard sauce"
    ],
    "allergens": [
      "Mustard"
    ]
  },
  {
    "id": 116,
    "name": "Nachos",
    "category": "Starters & Sharing",
    "ingredients": [
      "Fried corn tortilla chips topped with beef",
      "melted kashar and cheddar cheese",
      "jalapeno",
      "avocado",
      "strained yogurt and salsa"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 117,
    "name": "Almond Fried Goat Cheese",
    "category": "Starters & Sharing",
    "ingredients": [
      "Almond-breaded goat cheese",
      "apple mango marmalade",
      "apple",
      "greens"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs",
      "Tree Nuts"
    ]
  },
  {
    "id": 118,
    "name": "Fried Appetizer Basket",
    "category": "Starters & Sharing",
    "ingredients": [
      "Polish dumplings",
      "onion rings",
      "falafel",
      "almond fried goat cheese",
      "cajun-spiced chicken pieces",
      "fries",
      "spicy mayonnaise",
      "sweet chilli sauce",
      "dip sauce"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs",
      "Tree Nuts"
    ]
  },
  {
    "id": 119,
    "name": "Crispy Dumplings",
    "category": "Starters & Sharing",
    "ingredients": [
      "Fried dumplings filled with minced meat",
      "fries",
      "spicy yogurt sauce"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 120,
    "name": "Basket Cheese Zucchini Fritters",
    "category": "Starters & Sharing",
    "ingredients": [
      "Grilled zucchini",
      "basket cheese",
      "mint and parsley breaded fritters",
      "garlic",
      "dried tzatziki"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 121,
    "name": "French Fries",
    "category": "Starters & Sharing",
    "ingredients": [
      "Classic / Cheddar / Parmesan truffle"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 122,
    "name": "Crispy Artichoke Hearts",
    "category": "Starters & Sharing",
    "ingredients": [
      "Breaded fried artichoke hearts",
      "spicy mayonnaise",
      "fries"
    ],
    "allergens": [
      "Gluten",
      "Eggs"
    ]
  },
  {
    "id": 123,
    "name": "Crispy Shrimp",
    "category": "Starters & Sharing",
    "ingredients": [
      "Breaded fried shrimp",
      "fries and spicy mayonnaise"
    ],
    "allergens": [
      "Gluten",
      "Eggs",
      "Crustaceans"
    ]
  },
  {
    "id": 124,
    "name": "Fried Polish Dumplings",
    "category": "Starters & Sharing",
    "ingredients": [
      "Fried Polish dumplings filled with minced meat",
      "cheddar",
      "onion",
      "jalapeno",
      "spicy yogurt"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 125,
    "name": "BBQ Chicken Quesadilla",
    "category": "Starters & Sharing",
    "ingredients": [
      "Tortilla filled with chicken sauteed with colorful pepper",
      "caramelized onion",
      "kashar cheese",
      "cheddar cheese",
      "jalapeno",
      "served with fries",
      "greens",
      "strained yogurt and salsa sauce"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 126,
    "name": "Beef Quesadilla",
    "category": "Starters & Sharing",
    "ingredients": [
      "Tortilla filled with beef sauteed with colorful peppers",
      "caramelized onion",
      "kashar cheese",
      "cheddar cheese",
      "jalapeno",
      "served with fries",
      "greens",
      "strained yogurt and salsa sauce"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 127,
    "name": "Short Rib Quesadilla",
    "category": "Starters & Sharing",
    "ingredients": [
      "Tortilla filled with grilled pepper mix",
      "short rib beef",
      "cheddar cheese",
      "mozzarella cheese",
      "jalapeno",
      "avocado sauce",
      "greens",
      "fries",
      "strained yogurt and salsa sauce"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 128,
    "name": "Toasted Sandwich",
    "category": "Sandwich & Croissant",
    "ingredients": [
      "Toast bread with tomato sauce",
      "kashar cheese",
      "salami",
      "sausage",
      "greens"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 129,
    "name": "Short Rib Sandwich",
    "category": "Sandwich & Croissant",
    "ingredients": [
      "Whole wheat toast with short rib",
      "cheddar cheese",
      "kashar cheese",
      "caramelized onion",
      "truffle oil",
      "garlic",
      "colorful pepper",
      "greens",
      "fries"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 130,
    "name": "Chocolate Croissant",
    "category": "Sandwich & Croissant",
    "ingredients": [
      "Croissant",
      "chocolate cream",
      "banana",
      "strawberry",
      "corn flakes",
      "chocolate sauce"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 131,
    "name": "Croissant Club Sandwich",
    "category": "Sandwich & Croissant",
    "ingredients": [
      "Croissant",
      "cream cheese",
      "kashar cheese",
      "chicken",
      "smoked beef",
      "boiled egg",
      "avocado salsa",
      "tomato",
      "cucumber and greens"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 132,
    "name": "Mozzarella Smoked Beef Croissant",
    "category": "Sandwich & Croissant",
    "ingredients": [
      "Croissant",
      "cream cheese",
      "tomato",
      "mozzarella cheese",
      "smoked beef",
      "greens"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 133,
    "name": "Parmesan Beef Croissant",
    "category": "Sandwich & Croissant",
    "ingredients": [
      "Croissant",
      "cream cheese",
      "avocado",
      "tomato",
      "smoked beef",
      "parmesan cheese",
      "greens"
    ],
    "allergens": [
      "Gluten",
      "Milk"
    ]
  },
  {
    "id": 134,
    "name": "Sharing Breakfast (for 2)",
    "category": "Breakfast",
    "ingredients": [
      "Aged kashar cheese",
      "Ezine white cheese",
      "tomato",
      "cucumber",
      "basket cheese",
      "honey",
      "clotted cream",
      "black olives",
      "green olives",
      "egg",
      "pancake"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 135,
    "name": "Rich Breakfast Plate",
    "category": "Breakfast",
    "ingredients": [
      "Boiled egg",
      "Ezine white cheese",
      "aged kashar cheese",
      "basket cheese",
      "olives",
      "honey tahini",
      "chocolate cream",
      "clotted cream",
      "honey",
      "tomato",
      "cucumber",
      "pancake"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs",
      "Sesame"
    ]
  },
  {
    "id": 136,
    "name": "Mother's Breakfast",
    "category": "Breakfast",
    "ingredients": [
      "Ezine white cheese",
      "aged kashar",
      "village cheese",
      "strained white cheese",
      "basket cheese",
      "olives",
      "mulberry strained yogurt",
      "fried potatoes",
      "eggs with sausage or menemen",
      "honey",
      "clotted cream",
      "honey tahini",
      "jam",
      "chocolate cream",
      "tomato",
      "cucumber",
      "pancake",
      "fried dough",
      "focaccia",
      "spicy pepper spread",
      "fried peppers"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs",
      "Sesame"
    ]
  },
  {
    "id": 137,
    "name": "Fried Egg Smoked Beef Breakfast",
    "category": "Breakfast",
    "ingredients": [
      "Two fried eggs",
      "smoked beef",
      "potatoes",
      "sausage in sauce",
      "bergama tulum cheese"
    ],
    "allergens": [
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 138,
    "name": "Keto Salmon Breakfast",
    "category": "Breakfast",
    "ingredients": [
      "Boiled egg",
      "strained yogurt",
      "pickled peppers",
      "avocado",
      "smoked salmon",
      "tomato",
      "cucumber",
      "walnut",
      "orange",
      "tulum cheese",
      "dill",
      "nigella seeds",
      "greens"
    ],
    "allergens": [
      "Milk",
      "Eggs",
      "Tree Nuts",
      "Fish"
    ]
  },
  {
    "id": 139,
    "name": "Keto Beef Breakfast",
    "category": "Breakfast",
    "ingredients": [
      "Boiled egg",
      "strained yogurt",
      "pickles",
      "avocado",
      "smoked sirloin",
      "nigella seeds",
      "dill",
      "bergama tulum cheese",
      "walnut",
      "tomato",
      "cucumber",
      "greens"
    ],
    "allergens": [
      "Milk",
      "Eggs",
      "Tree Nuts"
    ]
  },
  {
    "id": 140,
    "name": "French Breakfast",
    "category": "Breakfast",
    "ingredients": [
      "Multigrain bread with clotted cottage cheese",
      "avocado",
      "gruyere cheese",
      "mini croissant",
      "boiled egg",
      "honey",
      "fresh orange juice",
      "strawberry",
      "blueberry",
      "sliced almonds",
      "mulberry jam"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs",
      "Tree Nuts"
    ]
  },
  {
    "id": 141,
    "name": "Pancake",
    "category": "Breakfast",
    "ingredients": [
      "Fresh cottage cheese pancake with banana",
      "strawberry",
      "blueberry and maple syrup"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 142,
    "name": "Cheese Omelette",
    "category": "Breakfast",
    "ingredients": [
      "Kashar cheese",
      "egg",
      "greens"
    ],
    "allergens": [
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 143,
    "name": "Sausage Omelette",
    "category": "Breakfast",
    "ingredients": [
      "Sausage",
      "egg",
      "greens"
    ],
    "allergens": [
      "Eggs"
    ]
  },
  {
    "id": 144,
    "name": "Village Omelette",
    "category": "Breakfast",
    "ingredients": [
      "Kashar cheese",
      "mushroom",
      "onion",
      "potato",
      "fresh spices"
    ],
    "allergens": [
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 145,
    "name": "Spanish Omelette",
    "category": "Breakfast",
    "ingredients": [
      "Corn",
      "colorful pepper",
      "Mexican beans",
      "fresh spices",
      "potato",
      "kashar cheese",
      "cheddar cheese",
      "egg",
      "tomato",
      "cucumber",
      "greens"
    ],
    "allergens": [
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 146,
    "name": "Fried Eggs",
    "category": "Breakfast",
    "ingredients": [
      "Three eggs"
    ],
    "allergens": [
      "Eggs"
    ]
  },
  {
    "id": 147,
    "name": "Fried Eggs with Sausage",
    "category": "Breakfast",
    "ingredients": [
      "Three eggs with sausage"
    ],
    "allergens": [
      "Eggs"
    ]
  },
  {
    "id": 148,
    "name": "Menemen",
    "category": "Breakfast",
    "ingredients": [],
    "allergens": [
      "Eggs"
    ]
  },
  {
    "id": 149,
    "name": "California Omelette",
    "category": "Breakfast",
    "ingredients": [
      "Colorful roasted pepper",
      "tomato",
      "spring onion",
      "dill",
      "kashar cheese",
      "cheddar cheese",
      "basil",
      "greens"
    ],
    "allergens": [
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 150,
    "name": "Avocado Poached Eggs",
    "category": "Breakfast",
    "ingredients": [
      "Toasted bread with avocado salsa",
      "tomato",
      "2 poached eggs and greens"
    ],
    "allergens": [
      "Gluten",
      "Eggs"
    ]
  },
  {
    "id": 151,
    "name": "Mozzarella Basil Omelette",
    "category": "Breakfast",
    "ingredients": [
      "Mozzarella cheese",
      "kashar cheese",
      "basil",
      "purslane",
      "tomato and greens"
    ],
    "allergens": [
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 152,
    "name": "Tropical Mango Bowl",
    "category": "Breakfast",
    "ingredients": [
      "Mango",
      "banana",
      "granola",
      "strawberry",
      "blueberry",
      "coconut powder",
      "honey"
    ],
    "allergens": [
      "Gluten"
    ]
  },
  {
    "id": 153,
    "name": "Chocolate Bowl",
    "category": "Breakfast",
    "ingredients": [
      "Coconut milk",
      "banana and sugar-free chocolate spread",
      "granola",
      "sliced almonds",
      "walnut",
      "coconut powder",
      "blueberry",
      "strawberry"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 154,
    "name": "Granola Bowl",
    "category": "Breakfast",
    "ingredients": [
      "Yogurt",
      "strawberry",
      "banana",
      "blueberry",
      "sliced almonds",
      "honey",
      "granola"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 155,
    "name": "Chia Bowl",
    "category": "Breakfast",
    "ingredients": [
      "Yogurt",
      "chia seeds",
      "pumpkin seeds",
      "banana",
      "coconut powder",
      "granola",
      "honey",
      "walnut"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 156,
    "name": "Profiterole",
    "category": "Dessert",
    "ingredients": [
      "Pastry cream",
      "chocolate sauce",
      "grated chocolate"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 157,
    "name": "Chocolate Caribbean Layers",
    "category": "Dessert",
    "ingredients": [
      "Ice cream between layers of chocolate wet cake",
      "almond brittle",
      "chocolate drops",
      "chocolate sauce"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 158,
    "name": "Ice Crash",
    "category": "Dessert",
    "ingredients": [
      "Seasonal fruits between layers of puff pastry with special cream",
      "ice cream",
      "blackberry",
      "almond brittle",
      "chocolate sauce and strawberry sauce"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 159,
    "name": "Chocolate Souffle",
    "category": "Dessert",
    "ingredients": [
      "With ice cream"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 160,
    "name": "Pistachio Souffle",
    "category": "Dessert",
    "ingredients": [
      "White chocolate and pistachio",
      "matcha warm dessert",
      "strawberry and Maras ice cream"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs",
      "Tree Nuts"
    ]
  },
  {
    "id": 161,
    "name": "Chestnut Italian Souffle",
    "category": "Dessert",
    "ingredients": [
      "White chocolate",
      "chestnut",
      "warm dessert",
      "strawberry sauce and ice cream"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 162,
    "name": "Creme Brulee",
    "category": "Dessert",
    "ingredients": [],
    "allergens": [
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 163,
    "name": "Apple Pie",
    "category": "Dessert",
    "ingredients": [
      "Tart dough with special cream",
      "grapes",
      "walnut",
      "apple",
      "cinnamon",
      "ice cream"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 164,
    "name": "San Sebastian Cheesecake",
    "category": "Dessert",
    "ingredients": [
      "Cheesecake in a jar with chocolate or caramel sauce"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 165,
    "name": "Mud Pie",
    "category": "Dessert",
    "ingredients": [
      "Biscuit pieces with almond",
      "clotted cream and chocolate pressed ice cream",
      "chocolate sauce"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Tree Nuts"
    ]
  },
  {
    "id": 166,
    "name": "Seasonal Fruit Plate",
    "category": "Dessert",
    "ingredients": [],
    "allergens": []
  },
  {
    "id": 167,
    "name": "Cheesecake",
    "category": "Dessert",
    "ingredients": [
      "Chocolate sauce / blackberry sauce / strawberry sauce"
    ],
    "allergens": [
      "Gluten",
      "Milk",
      "Eggs"
    ]
  },
  {
    "id": 168,
    "name": "Smoothie: Dirty Green",
    "category": "Drinks",
    "ingredients": [
      "Green apple",
      "lime",
      "arugula",
      "dill",
      "cucumber"
    ],
    "allergens": []
  },
  {
    "id": 169,
    "name": "Smoothie: Ginger Pineapple",
    "category": "Drinks",
    "ingredients": [
      "Green apple",
      "carrot",
      "lime",
      "pineapple juice",
      "ginger",
      "cardamom"
    ],
    "allergens": []
  },
  {
    "id": 170,
    "name": "Smoothie: Midtown",
    "category": "Drinks",
    "ingredients": [
      "Green apple",
      "spinach",
      "cucumber",
      "lime",
      "celery"
    ],
    "allergens": [
      "Celery"
    ]
  },
  {
    "id": 171,
    "name": "Smoothie: Redroot Chia",
    "category": "Drinks",
    "ingredients": [
      "Beetroot",
      "spinach",
      "banana",
      "apple",
      "chia seeds",
      "lemon"
    ],
    "allergens": []
  },
  {
    "id": 172,
    "name": "Smoothie: Green Glow",
    "category": "Drinks",
    "ingredients": [
      "Mango banana mix",
      "oat milk",
      "honey",
      "green apple",
      "spinach",
      "flaxseed"
    ],
    "allergens": [
      "Gluten"
    ]
  },
  {
    "id": 173,
    "name": "Smoothie: Garden Refresher",
    "category": "Drinks",
    "ingredients": [
      "Kiwi",
      "spinach",
      "oat milk",
      "apple",
      "honey"
    ],
    "allergens": [
      "Gluten"
    ]
  },
  {
    "id": 174,
    "name": "Forest Fruit Lemonade",
    "category": "Drinks",
    "ingredients": [
      "Black mulberry",
      "sour cherry",
      "blackberry",
      "satsuma",
      "raspberry",
      "strawberry"
    ],
    "allergens": []
  },
  {
    "id": 175,
    "name": "Fresh Apple Lemonade",
    "category": "Drinks",
    "ingredients": [
      "Lemonade",
      "green apple juice",
      "green apple"
    ],
    "allergens": []
  },
  {
    "id": 176,
    "name": "Tropical Lemonade",
    "category": "Drinks",
    "ingredients": [
      "Orange",
      "grapefruit",
      "passion fruit",
      "vanilla"
    ],
    "allergens": []
  },
  {
    "id": 177,
    "name": "Avocado Lemonade",
    "category": "Drinks",
    "ingredients": [
      "Lemonade",
      "fresh avocado"
    ],
    "allergens": []
  },
  {
    "id": 178,
    "name": "Cherry Chocolate Lemonade",
    "category": "Drinks",
    "ingredients": [
      "Lemonade",
      "sour cherry",
      "chocolate"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 179,
    "name": "Watermelon Lemonade",
    "category": "Drinks",
    "ingredients": [
      "Lemonade",
      "watermelon",
      "agave"
    ],
    "allergens": []
  },
  {
    "id": 180,
    "name": "Bodrum Lemonade",
    "category": "Drinks",
    "ingredients": [
      "Bodrum mandarin",
      "coconut",
      "lime"
    ],
    "allergens": []
  },
  {
    "id": 181,
    "name": "Caffe Latte",
    "category": "Drinks",
    "ingredients": [
      "Espresso",
      "milk"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 182,
    "name": "Cappuccino",
    "category": "Drinks",
    "ingredients": [
      "Espresso",
      "milk",
      "milk foam"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 183,
    "name": "Cafe Mocha",
    "category": "Drinks",
    "ingredients": [
      "Espresso",
      "milk",
      "chocolate"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 184,
    "name": "White Chocolate Mocha",
    "category": "Drinks",
    "ingredients": [
      "Espresso",
      "milk",
      "white chocolate"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 185,
    "name": "Flat White",
    "category": "Drinks",
    "ingredients": [
      "Espresso",
      "milk"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 186,
    "name": "Special Caramel Latte",
    "category": "Drinks",
    "ingredients": [
      "Espresso",
      "cardamom",
      "clove",
      "cinnamon",
      "caramel",
      "milk cream",
      "cocoa powder"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 187,
    "name": "Americano",
    "category": "Drinks",
    "ingredients": [
      "Espresso",
      "water"
    ],
    "allergens": []
  },
  {
    "id": 188,
    "name": "Hot Chocolate",
    "category": "Drinks",
    "ingredients": [
      "Milk",
      "chocolate",
      "caramel (optional)"
    ],
    "allergens": [
      "Milk"
    ]
  },
  {
    "id": 189,
    "name": "Turkish Coffee",
    "category": "Drinks",
    "ingredients": [
      "Turkish coffee",
      "mastic gum (optional)"
    ],
    "allergens": []
  },
  {
    "id": 190,
    "name": "Ice Classic Matcha",
    "category": "Drinks",
    "ingredients": [
      "Matcha",
      "oat milk"
    ],
    "allergens": [
      "Gluten"
    ]
  },
  {
    "id": 191,
    "name": "Ice Strawberry Matcha",
    "category": "Drinks",
    "ingredients": [
      "Strawberry and beetroot matcha",
      "oat milk"
    ],
    "allergens": [
      "Gluten"
    ]
  },
  {
    "id": 192,
    "name": "Ice Matcha Blue Mango",
    "category": "Drinks",
    "ingredients": [
      "Mango matcha",
      "blue spirulina",
      "oat milk"
    ],
    "allergens": [
      "Gluten"
    ]
  }
];
