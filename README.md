# Restaurant Menu Allergen Checker

SWE488 Software Implementation project.

Live site: https://qileon.github.io/restaurant-allergen-checker/

Team: Siraç Süzer, Işık Sarıdaş, Enes Mutlu

A small web application that helps restaurant staff manage menu items, record
ingredients and allergens, and find dishes that contain selected allergens.

**Important:** this is an informational tool only. Warnings depend on manually
entered data. The app cannot detect cross-contamination or missing ingredient
information, and it never marks a dish as "safe". Staff must always verify.

## Features

| ID | Feature |
|----|---------|
| FR1 | Add, edit and delete menu items |
| FR2 | Assign ingredients and allergen tags to each item (with an optional "suggest from ingredients" helper) |
| FR3 | Select one or more allergens to check the menu |
| FR4 | Warning shown on every item that contains a selected allergen |
| FR5 | Search menu items by name |
| FR6 | Data saved in the browser with localStorage |

Items with no recorded allergen data are shown as "not confirmed safe".

### Default menu

The app ships with a full restaurant menu (192 food and non-alcoholic drink items) in
`js/menu-data.js`. Dishes are grouped into categories shown as tabs (breakfast, pizza,
salad, dessert, drinks, ...). Staff can search, pick the allergens a guest cannot eat,
and see flagged dishes at once. "Restore original menu" (page footer) brings back the
default data.

Allergen tags for this menu were **suggested automatically** from the ingredient text
(English keywords) and must be verified by kitchen staff. Alcoholic drinks are not
included. Dishes without ingredient text (for example *Seasonal Fruit Plate*) have no
allergen data and show "No allergen information recorded".

## How to run

No installation is needed.

1. Download or clone the repository.
2. Open `index.html` in a modern desktop browser (Chrome, Edge, Firefox).

## Project structure

```
restaurant-allergen-checker/
|-- index.html
|-- css/style.css
|-- js/
|   |-- menu-data.js      default menu data (192 items)
|   |-- storage.js    localStorage load and save
|   |-- allergens.js  allergen list, matching and warnings
|   |-- menu.js       validation, add, edit, delete, search
|   `-- app.js        connects the page with the modules
`-- README.md
```

## Data format

```js
{
  id: 1,
  name: "Cheese Pizza",
  category: "Pizza",
  ingredients: ["Flour", "Cheese", "Tomato"],
  allergens: ["Gluten", "Milk"]
}
```

## Manual test cases

| ID | Scenario | Expected result |
|----|----------|-----------------|
| TC01 | Add a new menu item | Item appears in the menu |
| TC02 | Edit an existing item | Updated information is displayed |
| TC03 | Delete a menu item | Item is removed |
| TC04 | Select Milk allergen | Meals tagged with Milk are flagged |
| TC05 | Select multiple allergens | All matching meals are flagged |
| TC06 | Search for a meal | Matching items are displayed |
| TC07 | Refresh the browser | Saved information remains available |
| TC08 | Enter an empty meal name | Input is rejected |
| TC09 | Use search and filtering together | Both features work correctly |
| TC10 | View a meal with missing allergen data | Meal is not marked as safe |

Record the result (pass / fail) of each test here after running it:

| ID | Result | Notes |
|----|--------|-------|
| TC01 | Pass | New dish appeared in its category tab |
| TC02 | Pass | Name and ingredients updated |
| TC03 | Pass | Dish removed from list and storage |
| TC04 | Pass | 11 of 11 pizzas flagged, all contain Milk |
| TC05 | Pass | Milk or Eggs: 21 of 22 breakfast dishes flagged |
| TC06 | Pass | "pizza" returned 9 matching dishes |
| TC07 | Pass | Saved dish still present after page reload |
| TC08 | Pass | Blank name rejected, error shown, nothing saved |
| TC09 | Pass | Salad search with Fish selected: 6 of 15 flagged |
| TC10 | Pass | Shown as "No allergen information recorded", not flagged and not called safe |

## Limitations

- Data is stored in one browser and cannot be shared between devices.
- Accuracy depends on the information entered by staff.
- No user accounts, no external restaurant system integration.
