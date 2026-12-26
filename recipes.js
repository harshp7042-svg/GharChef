/**
 * GharChef Built-in Recipe Dataset (52 recipes)
 * Quantities are defined for `baseServings` and dynamically scaled in app.js.
 */
const RECIPES = [
  {
    "id": "desi-aloo-tikki-burger",
    "title": "Desi Aloo Tikki Burger",
    "category": "Burgers",
    "isVeg": true,
    "prepTime": 25,
    "difficulty": "Easy",
    "emoji": "🍔",
    "tagline": "Crispy spiced potato-pea patty with mint mayo and crunchy onion rings.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Skip green chillies and use 1/2 tsp Kashmiri red chilli powder for gentle warmth.",
      "medium": "Balanced street-style heat with green chillies, chaat masala, and ginger.",
      "spicy": "Double the green chillies and add a dash of schezwan or extra chilli flakes to the mint mayo."
    },
    "ingredientGroups": [
      {
        "groupName": "Patty / Filling",
        "items": [
          {
            "id": "dat-potato",
            "name": "Boiled & mashed potatoes",
            "qty": 250,
            "unit": "g"
          },
          {
            "id": "dat-peas",
            "name": "Boiled green peas (mashed)",
            "qty": 50,
            "unit": "g"
          },
          {
            "id": "dat-poha",
            "name": "Soaked poha / breadcrumbs (for binding)",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "dat-ginger",
            "name": "Grated ginger-garlic",
            "qty": 1,
            "unit": "tsp"
          },
          {
            "id": "dat-chilli",
            "name": "Finely chopped green chilli",
            "qty": 1,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "dat-chaat",
            "name": "Chaat masala + roasted jeera powder",
            "qty": 1,
            "unit": "tsp"
          },
          {
            "id": "dat-oil",
            "name": "Oil for shallow frying",
            "qty": 2,
            "unit": "tbsp"
          }
        ]
      },
      {
        "groupName": "Buns & Veggies",
        "items": [
          {
            "id": "dat-buns",
            "name": "Soft sesame burger buns",
            "qty": 2,
            "unit": "pcs"
          },
          {
            "id": "dat-onion",
            "name": "Red onion rings",
            "qty": 4,
            "unit": "slices"
          },
          {
            "id": "dat-tomato",
            "name": "Firm tomato slices",
            "qty": 4,
            "unit": "slices"
          },
          {
            "id": "dat-lettuce",
            "name": "Crisp iceberg lettuce leaves",
            "qty": 2,
            "unit": "leaves"
          },
          {
            "id": "dat-butter",
            "name": "Butter for toasting buns",
            "qty": 1,
            "unit": "tbsp"
          }
        ]
      },
      {
        "groupName": "Sauce & Spices",
        "items": [
          {
            "id": "dat-mayo",
            "name": "Eggless mayonnaise",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "dat-chutney",
            "name": "Green mint-coriander chutney",
            "qty": 1.5,
            "unit": "tbsp"
          },
          {
            "id": "dat-ketchup",
            "name": "Tomato ketchup",
            "qty": 1,
            "unit": "tbsp"
          },
          {
            "id": "dat-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Mix the Aloo Tikki Base",
        "instruction": "In a bowl, combine mashed potatoes, mashed peas, soaked poha, ginger-garlic, green chilli, chaat masala, jeera powder, and salt. Mix until smooth and non-sticky.",
        "tip": "Make sure boiled potatoes are completely cooled so the patty holds shape.",
        "visualTag": "mix",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Shape & Coat Patties",
        "instruction": "Divide the mixture into equal portions and flatten into burger-sized discs (about 1.5 cm thick). Lightly dust with breadcrumbs or cornflour for extra crunch.",
        "visualTag": "mix",
        "image": "./images/actions/shaping-patty.jpg"
      },
      {
        "title": "Pan-Fry Until Golden",
        "instruction": "Heat oil in a flat tawa or skillet over medium heat. Place the tikkis gently and cook for 3 minutes on the first side without disturbing.",
        "timerSeconds": 180,
        "tip": "Don’t press down too hard while frying—let the crust set first.",
        "visualTag": "fry",
        "image": "./images/actions/pan-fry.jpg"
      },
      {
        "title": "Flip & Crisp the Other Side",
        "instruction": "Flip each tikki carefully and cook for another 3 minutes until deep golden brown and crisp on both sides. Transfer to a paper towel.",
        "timerSeconds": 180,
        "visualTag": "mix",
        "image": "./images/actions/flip-crispy.jpg"
      },
      {
        "title": "Whisk the Mint Mayo",
        "instruction": "In a small bowl, mix mayonnaise and green mint-coriander chutney until smooth and vibrant green. Taste and adjust salt.",
        "visualTag": "mix",
        "image": "./images/actions/mixing-bowl.jpg"
      },
      {
        "title": "Butter-Toast the Buns",
        "instruction": "Slice the burger buns in half. Spread butter on the cut sides and toast on the hot tawa for 1 minute until lightly golden.",
        "timerSeconds": 60,
        "visualTag": "grill",
        "image": "./images/actions/toasting-bread.jpg"
      },
      {
        "title": "Assemble & Serve Hot",
        "instruction": "Spread mint mayo on the bottom bun, layer lettuce, hot aloo tikki, tomato slices, and onion rings. Drizzle ketchup on the top bun, crown it, and serve immediately!",
        "visualTag": "chop",
        "image": "./images/desi-aloo-tikki-burger.jpg"
      }
    ],
    "image": "./images/desi-aloo-tikki-burger.jpg"
  },
  {
    "id": "crispy-paneer-burger",
    "title": "Crispy Paneer Burger",
    "category": "Burgers",
    "isVeg": true,
    "prepTime": 30,
    "difficulty": "Medium",
    "emoji": "🧀",
    "tagline": "Crunchy spiced paneer slab with smoky chipotle-garlic mayo and slaw.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use mild paprika in the marinade and skip extra chilli flakes in the sauce.",
      "medium": "Classic tandoori-spiced crust with smoky chipotle mayo.",
      "spicy": "Add 1 tsp cayenne/red chilli powder to the slurry and jalapenos to the burger."
    },
    "ingredientGroups": [
      {
        "groupName": "Patty / Filling",
        "items": [
          {
            "id": "cpb-paneer",
            "name": "Thick paneer slabs (burger-sized)",
            "qty": 200,
            "unit": "g"
          },
          {
            "id": "cpb-cornflour",
            "name": "Cornflour + maida (for slurry)",
            "qty": 4,
            "unit": "tbsp"
          },
          {
            "id": "cpb-crumbs",
            "name": "Panko or coarse breadcrumbs",
            "qty": 60,
            "unit": "g"
          },
          {
            "id": "cpb-paprika",
            "name": "Red chilli / paprika powder",
            "qty": 1,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "cpb-oregano",
            "name": "Mixed herbs & garlic powder",
            "qty": 1,
            "unit": "tsp"
          },
          {
            "id": "cpb-oil",
            "name": "Oil for frying",
            "qty": 100,
            "unit": "ml"
          }
        ]
      },
      {
        "groupName": "Buns & Veggies",
        "items": [
          {
            "id": "cpb-buns",
            "name": "Brioche or sesame burger buns",
            "qty": 2,
            "unit": "pcs"
          },
          {
            "id": "cpb-cabbage",
            "name": "Shredded cabbage & carrot",
            "qty": 60,
            "unit": "g"
          },
          {
            "id": "cpb-onion",
            "name": "Sliced onion rings",
            "qty": 4,
            "unit": "slices"
          },
          {
            "id": "cpb-cheese",
            "name": "Cheese slices",
            "qty": 2,
            "unit": "slices"
          }
        ]
      },
      {
        "groupName": "Sauce & Spices",
        "items": [
          {
            "id": "cpb-mayo",
            "name": "Mayonnaise",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "cpb-sriracha",
            "name": "Red chilli / tandoori sauce",
            "qty": 1.5,
            "unit": "tbsp",
            "spiceSensitive": true
          },
          {
            "id": "cpb-lemon",
            "name": "Lemon juice",
            "qty": 1,
            "unit": "tsp"
          },
          {
            "id": "cpb-salt",
            "name": "Salt & black pepper",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Marinate the Paneer Slabs",
        "instruction": "Pat paneer slabs dry. Rub them evenly with half the red chilli powder, garlic powder, herbs, lemon juice, and a pinch of salt. Rest for 5 minutes.",
        "timerSeconds": 300,
        "visualTag": "mix",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Prepare Slurry & Crumb Station",
        "instruction": "Whisk cornflour, maida, remaining spices, salt, and water into a smooth, thick flowing batter. Spread panko breadcrumbs on a wide plate.",
        "visualTag": "mix",
        "image": "./images/actions/toasting-bread.jpg"
      },
      {
        "title": "Coat Paneer for Crunch",
        "instruction": "Dip each marinated paneer slab into the slurry, let excess drip off, then press firmly into breadcrumbs on all sides so it sticks well.",
        "tip": "Use one hand for wet batter and the other for dry crumbs to keep fingers clean.",
        "visualTag": "mix",
        "image": "./images/actions/marinate.jpg"
      },
      {
        "title": "Fry Until Golden & Crisp",
        "instruction": "Heat oil on medium-high. Fry paneer slabs for 3 minutes, turning once halfway, until deeply golden and crunchy. Drain on a wire rack.",
        "timerSeconds": 180,
        "visualTag": "fry",
        "image": "./images/actions/flip-crispy.jpg"
      },
      {
        "title": "Mix Smoky Mayo & Slaw",
        "instruction": "Combine mayonnaise with tandoori/chilli sauce and black pepper. Toss shredded cabbage-carrot with 1 tbsp of this sauce for instant slaw.",
        "visualTag": "mix",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Toast Buns & Assemble",
        "instruction": "Toast buttered buns for 1 minute. Layer smoky mayo, crunchy slaw, hot crispy paneer, a cheese slice, and onion rings. Serve hot!",
        "timerSeconds": 60,
        "visualTag": "grill",
        "image": "./images/crispy-paneer-burger.jpg"
      }
    ],
    "image": "./images/crispy-paneer-burger.jpg"
  },
  {
    "id": "classic-veg-cheese-burger",
    "title": "Classic Veg Cheese Burger",
    "category": "Burgers",
    "isVeg": true,
    "prepTime": 25,
    "difficulty": "Easy",
    "emoji": "🍔",
    "tagline": "Juicy mixed-veggie & corn patty crowned with melted cheddar cheese.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Keep it kid-friendly with sweet corn, herbs, and mild black pepper.",
      "medium": "Classic cafe-style burger with black pepper and tangy mustard-ketchup sauce.",
      "spicy": "Add finely chopped jalapenos and extra chilli flakes into the veggie patty mix."
    },
    "ingredientGroups": [
      {
        "groupName": "Patty / Filling",
        "items": [
          {
            "id": "cvc-potato",
            "name": "Boiled mashed potatoes",
            "qty": 180,
            "unit": "g"
          },
          {
            "id": "cvc-veggies",
            "name": "Finely chopped boiled carrot, beans & corn",
            "qty": 100,
            "unit": "g"
          },
          {
            "id": "cvc-crumbs",
            "name": "Breadcrumbs",
            "qty": 4,
            "unit": "tbsp"
          },
          {
            "id": "cvc-garlic",
            "name": "Finely minced garlic",
            "qty": 1,
            "unit": "tsp"
          },
          {
            "id": "cvc-pepper",
            "name": "Crushed black pepper & oregano",
            "qty": 1,
            "unit": "tsp"
          },
          {
            "id": "cvc-oil",
            "name": "Oil for pan-searing",
            "qty": 2,
            "unit": "tbsp"
          }
        ]
      },
      {
        "groupName": "Buns & Veggies",
        "items": [
          {
            "id": "cvc-buns",
            "name": "Burger buns",
            "qty": 2,
            "unit": "pcs"
          },
          {
            "id": "cvc-cheese",
            "name": "Cheddar or processed cheese slices",
            "qty": 2,
            "unit": "slices"
          },
          {
            "id": "cvc-lettuce",
            "name": "Crisp lettuce leaves",
            "qty": 2,
            "unit": "leaves"
          },
          {
            "id": "cvc-tomato",
            "name": "Tomato slices",
            "qty": 4,
            "unit": "slices"
          },
          {
            "id": "cvc-gherkin",
            "name": "Pickled gherkin / cucumber slices",
            "qty": 6,
            "unit": "slices"
          }
        ]
      },
      {
        "groupName": "Sauce & Spices",
        "items": [
          {
            "id": "cvc-mayo",
            "name": "Mayonnaise",
            "qty": 2.5,
            "unit": "tbsp"
          },
          {
            "id": "cvc-ketchup",
            "name": "Tomato ketchup",
            "qty": 1.5,
            "unit": "tbsp"
          },
          {
            "id": "cvc-mustard",
            "name": "Yellow mustard sauce",
            "qty": 0.5,
            "unit": "tsp"
          },
          {
            "id": "cvc-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Combine Veggie Patty Mix",
        "instruction": "Mix mashed potatoes, finely chopped boiled veggies & sweet corn, garlic, black pepper, oregano, salt, and 2 tbsp breadcrumbs until firm.",
        "visualTag": "mix",
        "image": "./images/actions/toasting-bread.jpg"
      },
      {
        "title": "Shape & Coat Patties",
        "instruction": "Shape into round patties and coat the exterior lightly with the remaining breadcrumbs.",
        "visualTag": "mix",
        "image": "./images/actions/shaping-patty.jpg"
      },
      {
        "title": "Sear & Melt the Cheese",
        "instruction": "Pan-sear in oil on medium heat for 3 minutes per side. In the last 30 seconds, place a cheese slice on each hot patty and cover with a lid to melt.",
        "timerSeconds": 180,
        "tip": "Covering the pan traps steam and melts the cheese evenly.",
        "visualTag": "grill",
        "image": "./images/actions/cheese-melt.jpg"
      },
      {
        "title": "Make Classic Burger Sauce",
        "instruction": "Stir together mayonnaise, ketchup, mustard, and a pinch of pepper in a bowl.",
        "visualTag": "mix",
        "image": "./images/actions/mixing-bowl.jpg"
      },
      {
        "title": "Toast Buns & Stack",
        "instruction": "Toast buns lightly in butter. Spread sauce on both halves, add lettuce, cheesy veggie patty, tomato, and gherkins. Serve warm!",
        "visualTag": "grill",
        "image": "./images/classic-veg-cheese-burger.jpg"
      }
    ],
    "image": "./images/classic-veg-cheese-burger.jpg"
  },
  {
    "id": "crispy-chicken-burger",
    "title": "Crispy Chicken Burger",
    "category": "Burgers",
    "isVeg": false,
    "prepTime": 35,
    "difficulty": "Medium",
    "emoji": "🍗",
    "tagline": "Juicy buttermilk-spiced chicken fillet with shatteringly crisp crust.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use sweet paprika and garlic powder in the dredge for savory crunch.",
      "medium": "Balanced black pepper, paprika, and a touch of sriracha mayo.",
      "spicy": "Nashville-inspired heat: add 1.5 tsp cayenne pepper to the flour & extra hot sauce."
    },
    "ingredientGroups": [
      {
        "groupName": "Patty / Filling",
        "items": [
          {
            "id": "ccb-chicken",
            "name": "Boneless chicken thigh fillets",
            "qty": 250,
            "unit": "g"
          },
          {
            "id": "ccb-buttermilk",
            "name": "Buttermilk (or curd + 2 tbsp milk)",
            "qty": 100,
            "unit": "ml"
          },
          {
            "id": "ccb-flour",
            "name": "All-purpose flour (maida)",
            "qty": 80,
            "unit": "g"
          },
          {
            "id": "ccb-cornflour",
            "name": "Cornflour",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "ccb-spices",
            "name": "Paprika, garlic powder & pepper",
            "qty": 2,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "ccb-oil",
            "name": "Oil for frying",
            "qty": 200,
            "unit": "ml"
          }
        ]
      },
      {
        "groupName": "Buns & Veggies",
        "items": [
          {
            "id": "ccb-buns",
            "name": "Soft brioche burger buns",
            "qty": 2,
            "unit": "pcs"
          },
          {
            "id": "ccb-lettuce",
            "name": "Shredded iceberg lettuce",
            "qty": 50,
            "unit": "g"
          },
          {
            "id": "ccb-pickles",
            "name": "Dill pickle / cucumber slices",
            "qty": 6,
            "unit": "slices"
          },
          {
            "id": "ccb-cheese",
            "name": "Cheddar cheese slice (optional)",
            "qty": 2,
            "unit": "slices"
          }
        ]
      },
      {
        "groupName": "Sauce & Spices",
        "items": [
          {
            "id": "ccb-mayo",
            "name": "Mayonnaise",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "ccb-hotsauce",
            "name": "Sriracha or hot chilli sauce",
            "qty": 1,
            "unit": "tbsp",
            "spiceSensitive": true
          },
          {
            "id": "ccb-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Buttermilk Brine the Chicken",
        "instruction": "Pound chicken thighs gently to an even 1.5 cm thickness. Submerge in buttermilk seasoned with salt and half the spices for at least 10 minutes.",
        "timerSeconds": 600,
        "tip": "Thighs stay much juicier than breast fillets when fried.",
        "visualTag": "mix",
        "image": "./images/actions/marinate.jpg"
      },
      {
        "title": "Prepare Seasoned Dredge",
        "instruction": "In a wide bowl, whisk maida, cornflour, remaining paprika, garlic powder, pepper, and salt. Drizzle 1 tbsp buttermilk into the flour and rub lightly to create craggy flakes.",
        "visualTag": "mix",
        "image": "./images/actions/shaping-patty.jpg"
      },
      {
        "title": "Dredge the Fillets",
        "instruction": "Lift chicken from buttermilk, press firmly into the seasoned flour on both sides until thoroughly coated with shaggy crumbs.",
        "visualTag": "mix",
        "image": "./images/actions/mixing-bowl.jpg"
      },
      {
        "title": "Fry Until Golden & Cooked Through",
        "instruction": "Heat oil to medium (170°C). Fry chicken for 5 minutes, flipping halfway, until deep golden brown and internal juices run clear.",
        "timerSeconds": 300,
        "visualTag": "fry",
        "image": "./images/actions/flip-crispy.jpg"
      },
      {
        "title": "Toast Buns & Assemble",
        "instruction": "Mix mayo and sriracha. Toast buttered buns, spread sriracha mayo, layer lettuce, pickles, hot crispy chicken, and cheese. Bite in!",
        "visualTag": "mix",
        "image": "./images/crispy-chicken-burger.jpg"
      }
    ],
    "image": "./images/crispy-chicken-burger.jpg"
  },
  {
    "id": "street-style-egg-burger",
    "title": "Street-Style Egg Burger",
    "category": "Burgers",
    "isVeg": false,
    "prepTime": 15,
    "difficulty": "Easy",
    "emoji": "🍳",
    "tagline": "Fluffy masala omelette folded into a butter-toasted bun with green chutney.",
    "baseServings": 1,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Omit green chilli and use just a pinch of black pepper and chaat masala.",
      "medium": "Classic Mumbai/Delhi thela style with chopped green chilli & coriander.",
      "spicy": "Add extra green chilli, red chilli powder, and spicy garlic chutney."
    },
    "ingredientGroups": [
      {
        "groupName": "Patty / Filling",
        "items": [
          {
            "id": "seb-eggs",
            "name": "Large eggs",
            "qty": 2,
            "unit": "pcs"
          },
          {
            "id": "seb-onion",
            "name": "Finely chopped onion",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "seb-coriander",
            "name": "Chopped fresh coriander",
            "qty": 1,
            "unit": "tbsp"
          },
          {
            "id": "seb-chilli",
            "name": "Finely chopped green chilli",
            "qty": 0.5,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "seb-turmeric",
            "name": "Turmeric & chaat masala",
            "qty": 0.5,
            "unit": "tsp"
          }
        ]
      },
      {
        "groupName": "Buns & Veggies",
        "items": [
          {
            "id": "seb-bun",
            "name": "Large burger bun",
            "qty": 1,
            "unit": "pc"
          },
          {
            "id": "seb-butter",
            "name": "Amul butter",
            "qty": 1,
            "unit": "tbsp"
          },
          {
            "id": "seb-tomato",
            "name": "Tomato slices",
            "qty": 2,
            "unit": "slices"
          },
          {
            "id": "seb-cheese",
            "name": "Cheese slice (optional)",
            "qty": 1,
            "unit": "slice"
          }
        ]
      },
      {
        "groupName": "Sauce & Spices",
        "items": [
          {
            "id": "seb-chutney",
            "name": "Green chutney",
            "qty": 1,
            "unit": "tbsp"
          },
          {
            "id": "seb-ketchup",
            "name": "Tomato ketchup",
            "qty": 1,
            "unit": "tbsp"
          },
          {
            "id": "seb-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Whisk the Masala Egg",
        "instruction": "Beat eggs with chopped onion, coriander, green chilli, turmeric, chaat masala, and salt until frothy.",
        "visualTag": "mix",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Toast the Bun in Butter",
        "instruction": "Melt half the butter on a hot tawa and toast the sliced bun cut-side down for 1 minute until golden and crisp.",
        "timerSeconds": 60,
        "visualTag": "grill",
        "image": "./images/actions/flip-crispy.jpg"
      },
      {
        "title": "Cook & Fold the Omelette",
        "instruction": "Add remaining butter to the tawa. Pour in the beaten eggs, cook for 2 minutes until set underneath, then fold into a bun-sized square.",
        "timerSeconds": 120,
        "visualTag": "assemble",
        "image": "./images/actions/toasting-bread.jpg"
      },
      {
        "title": "Assemble & Serve",
        "instruction": "Spread green chutney and ketchup on the toasted bun halves. Slide in the hot folded masala omelette, tomato slices, and cheese slice. Serve immediately!",
        "visualTag": "grill",
        "image": "./images/street-style-egg-burger.jpg"
      }
    ],
    "image": "./images/street-style-egg-burger.jpg"
  },
  {
    "id": "bombay-grilled-cheese-sandwich",
    "title": "Bombay Grilled Cheese Sandwich",
    "category": "Sandwiches",
    "isVeg": true,
    "prepTime": 20,
    "difficulty": "Easy",
    "emoji": "🥪",
    "tagline": "Iconic Mumbai street-style 3-layer sandwich with green chutney, veggies & melted cheese.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use mild mint-coriander chutney without extra green chillies.",
      "medium": "Classic Mumbai street taste with spicy green chutney & sandwich masala.",
      "spicy": "Double the green chutney and sprinkle extra chilli flakes with chaat masala."
    },
    "ingredientGroups": [
      {
        "groupName": "Bread & Spreads",
        "items": [
          {
            "id": "bgs-bread",
            "name": "Large sandwich bread slices",
            "qty": 6,
            "unit": "slices"
          },
          {
            "id": "bgs-butter",
            "name": "Softened salted butter",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "bgs-chutney",
            "name": "Spicy green mint-coriander chutney",
            "qty": 4,
            "unit": "tbsp",
            "spiceSensitive": true
          }
        ]
      },
      {
        "groupName": "Veggies & Cheese",
        "items": [
          {
            "id": "bgs-potato",
            "name": "Boiled potato (thinly sliced)",
            "qty": 1,
            "unit": "medium"
          },
          {
            "id": "bgs-cucumber",
            "name": "Cucumber (thinly sliced)",
            "qty": 0.5,
            "unit": "pc"
          },
          {
            "id": "bgs-tomato",
            "name": "Tomato & capsicum slices",
            "qty": 8,
            "unit": "slices"
          },
          {
            "id": "bgs-cheese",
            "name": "Grated mozzarella + cheddar cheese",
            "qty": 80,
            "unit": "g"
          },
          {
            "id": "bgs-masala",
            "name": "Chaat / sandwich masala",
            "qty": 1,
            "unit": "tsp"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Butter & Chutney the Bread",
        "instruction": "Spread softened butter evenly on one side of all bread slices (this prevents sogginess), then layer green chutney on top of the buttered sides.",
        "visualTag": "chop",
        "image": "./images/actions/toasting-bread.jpg"
      },
      {
        "title": "Layer Veggies & Masala",
        "instruction": "On the bottom slice, arrange boiled potato slices and cucumber. Sprinkle chaat masala. Top with the second slice, add tomato, capsicum, and generous grated cheese.",
        "visualTag": "boil",
        "image": "./images/actions/boil-simmer.jpg"
      },
      {
        "title": "Grill Until Golden & Crisp",
        "instruction": "Close with the third slice, butter the outside, and grill in a sandwich maker or weighted skillet for 4 minutes until crisp and cheese is bubbly.",
        "timerSeconds": 240,
        "tip": "Cut into 4 neat squares and serve with extra green chutney and sev!",
        "visualTag": "grill",
        "image": "./images/bombay-grilled-cheese-sandwich.jpg"
      }
    ],
    "image": "./images/bombay-grilled-cheese-sandwich.jpg"
  },
  {
    "id": "creamy-corn-spinach-sandwich",
    "title": "Creamy Corn & Spinach Sandwich",
    "category": "Sandwiches",
    "isVeg": true,
    "prepTime": 18,
    "difficulty": "Easy",
    "emoji": "🥬",
    "tagline": "Cafe-style warm garlic-butter sweet corn and spinach melt.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Gentle black pepper and oregano only.",
      "medium": "Balanced black pepper, garlic, and a pinch of chilli flakes.",
      "spicy": "Add 1 tsp red chilli flakes and finely chopped green chilli to the filling."
    },
    "ingredientGroups": [
      {
        "groupName": "Creamy Filling",
        "items": [
          {
            "id": "ccs-corn",
            "name": "Boiled sweet corn kernels",
            "qty": 120,
            "unit": "g"
          },
          {
            "id": "ccs-spinach",
            "name": "Finely chopped baby spinach",
            "qty": 80,
            "unit": "g"
          },
          {
            "id": "ccs-garlic",
            "name": "Minced garlic",
            "qty": 1,
            "unit": "tsp"
          },
          {
            "id": "ccs-butter",
            "name": "Butter",
            "qty": 1.5,
            "unit": "tbsp"
          },
          {
            "id": "ccs-mayo",
            "name": "Mayonnaise or cream cheese",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "ccs-cheese",
            "name": "Grated mozzarella cheese",
            "qty": 60,
            "unit": "g"
          },
          {
            "id": "ccs-herbs",
            "name": "Oregano & black pepper",
            "qty": 1,
            "unit": "tsp"
          }
        ]
      },
      {
        "groupName": "Bread",
        "items": [
          {
            "id": "ccs-bread",
            "name": "Multigrain or white bread slices",
            "qty": 4,
            "unit": "slices"
          },
          {
            "id": "ccs-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Sauté Garlic, Spinach & Corn",
        "instruction": "Melt 1 tbsp butter in a pan. Sauté minced garlic for 30 seconds, add chopped spinach and sweet corn, and cook for 2 minutes until spinach wilts and moisture evaporates.",
        "timerSeconds": 120,
        "visualTag": "grill",
        "image": "./images/actions/pan-fry.jpg"
      },
      {
        "title": "Mix Creamy Filling",
        "instruction": "Turn off heat. Stir in mayonnaise, grated cheese, oregano, black pepper, and salt until creamy and cohesive.",
        "visualTag": "mix",
        "image": "./images/actions/chopping.jpg"
      },
      {
        "title": "Toast Until Golden",
        "instruction": "Spread the filling between bread slices, butter the outsides lightly, and toast on a pan for 3 minutes until golden brown and melty.",
        "timerSeconds": 180,
        "visualTag": "grill",
        "image": "./images/creamy-corn-spinach-sandwich.jpg"
      }
    ],
    "image": "./images/creamy-corn-spinach-sandwich.jpg"
  },
  {
    "id": "arrabbiata-penne-pasta",
    "title": "Desi Masala Arrabbiata Penne",
    "category": "Pasta",
    "isVeg": true,
    "prepTime": 25,
    "difficulty": "Easy",
    "emoji": "🍝",
    "tagline": "Fiery garlic-tomato penne pasta with Indian-Italian herb kick.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Skip chilli flakes and use sweet ripe tomatoes with basil.",
      "medium": "1 tsp red chilli flakes for a pleasant spicy kick.",
      "spicy": "Double the chilli flakes and add 1 slit green chilli while sautéing garlic."
    },
    "ingredientGroups": [
      {
        "groupName": "Pasta",
        "items": [
          {
            "id": "app-penne",
            "name": "Penne pasta",
            "qty": 180,
            "unit": "g"
          },
          {
            "id": "app-water",
            "name": "Water for boiling + salt",
            "qty": 1,
            "unit": "L"
          }
        ]
      },
      {
        "groupName": "Arrabbiata Sauce",
        "items": [
          {
            "id": "app-tomatoes",
            "name": "Pureed ripe tomatoes",
            "qty": 250,
            "unit": "g"
          },
          {
            "id": "app-garlic",
            "name": "Finely chopped garlic",
            "qty": 1.5,
            "unit": "tbsp"
          },
          {
            "id": "app-oil",
            "name": "Olive oil",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "app-flakes",
            "name": "Red chilli flakes",
            "qty": 1,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "app-oregano",
            "name": "Dried oregano / Italian herbs",
            "qty": 1,
            "unit": "tsp"
          },
          {
            "id": "app-cheese",
            "name": "Grated parmesan or cheddar",
            "qty": 3,
            "unit": "tbsp"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Boil Penne Al Dente",
        "instruction": "Bring salted water to a rolling boil. Add penne and cook for 9 minutes until al dente. Reserve 1/2 cup pasta water before draining.",
        "timerSeconds": 540,
        "visualTag": "boil",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Sauté Garlic & Chilli Flakes",
        "instruction": "Heat olive oil on medium-low. Add chopped garlic and red chilli flakes; sauté for 1 minute until fragrant (don’t brown the garlic).",
        "timerSeconds": 60,
        "visualTag": "fry",
        "image": "./images/actions/pan-fry.jpg"
      },
      {
        "title": "Simmer the Tomato Sauce",
        "instruction": "Pour in pureed tomatoes, oregano, and salt. Simmer for 6 minutes until the sauce thickens and oil separates slightly.",
        "timerSeconds": 360,
        "visualTag": "blend",
        "image": "./images/actions/blend.jpg"
      },
      {
        "title": "Toss Pasta & Finish",
        "instruction": "Add boiled penne and a splash of reserved pasta water. Toss for 1 minute so sauce coats every tube, top with cheese, and serve hot!",
        "visualTag": "boil",
        "image": "./images/arrabbiata-penne-pasta.jpg"
      }
    ],
    "image": "./images/arrabbiata-penne-pasta.jpg"
  },
  {
    "id": "creamy-white-sauce-pasta",
    "title": "Creamy White Sauce Alfredo",
    "category": "Pasta",
    "isVeg": true,
    "prepTime": 25,
    "difficulty": "Medium",
    "emoji": "🍲",
    "tagline": "Silky garlic-butter béchamel pasta loaded with sweet corn and bell peppers.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Classic creamy herb flavor with just a pinch of white/black pepper.",
      "medium": "Balanced black pepper, oregano, and light chilli flakes.",
      "spicy": "Finish with generous crushed red chilli flakes and cracked black pepper."
    },
    "ingredientGroups": [
      {
        "groupName": "Pasta & Veggies",
        "items": [
          {
            "id": "cws-penne",
            "name": "Penne or fusilli pasta",
            "qty": 180,
            "unit": "g"
          },
          {
            "id": "cws-veggies",
            "name": "Diced bell peppers & sweet corn",
            "qty": 100,
            "unit": "g"
          }
        ]
      },
      {
        "groupName": "White Sauce",
        "items": [
          {
            "id": "cws-butter",
            "name": "Butter",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "cws-flour",
            "name": "All-purpose flour (maida)",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "cws-milk",
            "name": "Milk (room temp)",
            "qty": 350,
            "unit": "ml"
          },
          {
            "id": "cws-garlic",
            "name": "Minced garlic",
            "qty": 1,
            "unit": "tsp"
          },
          {
            "id": "cws-cheese",
            "name": "Grated cheese",
            "qty": 40,
            "unit": "g"
          },
          {
            "id": "cws-herbs",
            "name": "Oregano, pepper & chilli flakes",
            "qty": 1.5,
            "unit": "tsp",
            "spiceSensitive": true
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Boil Pasta & Sauté Veggies",
        "instruction": "Boil pasta in salted water for 9 minutes, then drain. Meanwhile, sauté bell peppers and corn in 1 tsp butter for 2 minutes and set aside.",
        "timerSeconds": 540,
        "visualTag": "boil",
        "image": "./images/actions/boil-simmer.jpg"
      },
      {
        "title": "Cook the Butter-Flour Roux",
        "instruction": "In the same pan, melt remaining butter on low heat. Add minced garlic and maida; whisk continuously for 1 minute until bubbly and pale gold (don’t brown).",
        "timerSeconds": 60,
        "visualTag": "mix",
        "image": "./images/actions/mixing-bowl.jpg"
      },
      {
        "title": "Whisk in Milk Smoothly",
        "instruction": "Pour milk in slowly while whisking nonstop to avoid lumps. Simmer for 3 minutes until glossy and thick enough to coat the back of a spoon.",
        "timerSeconds": 180,
        "tip": "Keep heat on low-medium while whisking for a lump-free velvety sauce.",
        "visualTag": "mix",
        "image": "./images/actions/shaping-patty.jpg"
      },
      {
        "title": "Fold in Cheese, Veggies & Pasta",
        "instruction": "Stir in grated cheese, oregano, pepper, chilli flakes, sautéed veggies, and boiled pasta. Toss gently for 1 minute and serve immediately.",
        "visualTag": "boil",
        "image": "./images/creamy-white-sauce-pasta.jpg"
      }
    ],
    "image": "./images/creamy-white-sauce-pasta.jpg"
  },
  {
    "id": "street-style-masala-maggi",
    "title": "Street-Style Masala Maggi",
    "category": "Maggi/Snacks",
    "isVeg": true,
    "prepTime": 12,
    "difficulty": "Easy",
    "emoji": "🍜",
    "tagline": "Pahadi-style buttery veggie Maggi with extra tadka and slurpy masala.",
    "baseServings": 1,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Stick to the tastemaker packet and skip green chilli & extra chilli powder.",
      "medium": "Tastemaker + 1/4 tsp Kashmiri chilli & green chilli for classic hostel/pahadi vibes.",
      "spicy": "Double green chillies, 1/2 tsp red chilli powder, and extra black pepper."
    },
    "ingredientGroups": [
      {
        "groupName": "Noodles & Base",
        "items": [
          {
            "id": "smm-maggi",
            "name": "Maggi noodle cake + tastemaker",
            "qty": 1,
            "unit": "pack"
          },
          {
            "id": "smm-water",
            "name": "Water",
            "qty": 250,
            "unit": "ml"
          },
          {
            "id": "smm-butter",
            "name": "Butter",
            "qty": 1,
            "unit": "tbsp"
          }
        ]
      },
      {
        "groupName": "Veggies & Tadka",
        "items": [
          {
            "id": "smm-onion",
            "name": "Finely chopped onion",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "smm-tomato",
            "name": "Finely chopped tomato",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "smm-peas",
            "name": "Green peas & chopped capsicum",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "smm-chilli",
            "name": "Chopped green chilli & red chilli powder",
            "qty": 0.5,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "smm-salt",
            "name": "Pinch of salt (for veggies)",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Sauté Veggies in Butter",
        "instruction": "Melt butter in a small kadai/pan. Add chopped onion and green chilli; sauté for 1 minute, then add tomatoes, capsicum, peas, and a tiny pinch of salt.",
        "timerSeconds": 90,
        "visualTag": "grill",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Simmer Masala Water",
        "instruction": "Pour in water, add the Maggi tastemaker and extra red chilli powder (if using). Bring to a lively boil.",
        "visualTag": "boil",
        "image": "./images/actions/boil-simmer.jpg"
      },
      {
        "title": "Cook Noodles to Perfection",
        "instruction": "Break the noodle cake into two and drop into the boiling masala. Cook uncovered for 2 minutes, stirring occasionally until saucy and glossy.",
        "timerSeconds": 120,
        "tip": "Turn off heat while there’s still a little sauciness—it thickens as it cools.",
        "visualTag": "boil",
        "image": "./images/street-style-masala-maggi.jpg"
      }
    ],
    "image": "./images/street-style-masala-maggi.jpg"
  },
  {
    "id": "crispy-peri-peri-fries",
    "title": "Crispy Peri-Peri Masala Fries",
    "category": "Maggi/Snacks",
    "isVeg": true,
    "prepTime": 25,
    "difficulty": "Easy",
    "emoji": "🍟",
    "tagline": "Golden crunchy potato fries tossed hot in zesty homemade peri-peri spice.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use sweet paprika, oregano, garlic powder, and a pinch of chaat masala.",
      "medium": "Classic zesty peri-peri balance with paprika, chilli powder, and amchur.",
      "spicy": "Fire it up with extra cayenne/red chilli powder and cracked black pepper."
    },
    "ingredientGroups": [
      {
        "groupName": "Fries",
        "items": [
          {
            "id": "ppf-potato",
            "name": "Large potatoes (cut into batons)",
            "qty": 300,
            "unit": "g"
          },
          {
            "id": "ppf-cornflour",
            "name": "Cornflour (for extra crispiness)",
            "qty": 1.5,
            "unit": "tbsp"
          },
          {
            "id": "ppf-oil",
            "name": "Oil for frying",
            "qty": 250,
            "unit": "ml"
          }
        ]
      },
      {
        "groupName": "Peri-Peri Seasoning",
        "items": [
          {
            "id": "ppf-chilli",
            "name": "Paprika + red chilli powder",
            "qty": 1.5,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "ppf-garlic",
            "name": "Garlic powder & oregano",
            "qty": 1,
            "unit": "tsp"
          },
          {
            "id": "ppf-amchur",
            "name": "Amchur / chaat masala",
            "qty": 0.5,
            "unit": "tsp"
          },
          {
            "id": "ppf-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Soak & Dry Potato Batons",
        "instruction": "Soak cut potato fries in cold water for 5 minutes to remove excess starch. Drain and pat completely dry with a clean kitchen towel.",
        "timerSeconds": 300,
        "visualTag": "mix",
        "image": "./images/actions/boil-simmer.jpg"
      },
      {
        "title": "Lightly Dust with Cornflour",
        "instruction": "Toss dry potato batons with cornflour so each fry has a thin, dry coating.",
        "visualTag": "fry",
        "image": "./images/actions/shaping-patty.jpg"
      },
      {
        "title": "Fry Until Crisp & Golden",
        "instruction": "Fry in hot oil on medium-high heat for 5 minutes until golden and crisp. Drain onto paper towels.",
        "timerSeconds": 300,
        "visualTag": "fry",
        "image": "./images/actions/flip-crispy.jpg"
      },
      {
        "title": "Toss Hot in Peri-Peri Mix",
        "instruction": "While fries are piping hot, transfer to a mixing bowl, sprinkle the peri-peri spice mix and salt, and toss vigorously. Serve immediately!",
        "visualTag": "mix",
        "image": "./images/crispy-peri-peri-fries.jpg"
      }
    ],
    "image": "./images/crispy-peri-peri-fries.jpg"
  },
  {
    "id": "cafe-style-cold-coffee",
    "title": "Cafe-Style Cold Coffee",
    "category": "Beverages",
    "isVeg": true,
    "prepTime": 5,
    "difficulty": "Easy",
    "emoji": "🧋",
    "tagline": "Thick, frothy blended iced coffee with chocolate swirl.",
    "baseServings": 1,
    "hasSpiceToggle": false,
    "ingredientGroups": [
      {
        "groupName": "Coffee Blend",
        "items": [
          {
            "id": "ccc-coffee",
            "name": "Instant coffee powder",
            "qty": 2,
            "unit": "tsp"
          },
          {
            "id": "ccc-sugar",
            "name": "Sugar (or jaggery/honey)",
            "qty": 2,
            "unit": "tsp"
          },
          {
            "id": "ccc-water",
            "name": "Warm water (to dissolve coffee)",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "ccc-milk",
            "name": "Chilled full-cream milk",
            "qty": 220,
            "unit": "ml"
          },
          {
            "id": "ccc-ice",
            "name": "Ice cubes",
            "qty": 5,
            "unit": "pcs"
          },
          {
            "id": "ccc-choco",
            "name": "Chocolate syrup / cocoa dust (for garnish)",
            "qty": 1,
            "unit": "tbsp"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Dissolve Coffee & Sugar",
        "instruction": "In a jar or blender, mix instant coffee, sugar, and warm water until completely dissolved.",
        "visualTag": "blend",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Blend Until Thick & Frothy",
        "instruction": "Add chilled milk and ice cubes. Blend on high for 30 seconds until super frothy with a thick foam head.",
        "timerSeconds": 30,
        "visualTag": "blend",
        "image": "./images/actions/blend.jpg"
      },
      {
        "title": "Swirl & Serve Chilled",
        "instruction": "Drizzle chocolate syrup inside a tall glass, pour in the frothy cold coffee, dust with cocoa, and sip immediately!",
        "visualTag": "assemble",
        "image": "./images/cafe-style-cold-coffee.jpg"
      }
    ],
    "image": "./images/cafe-style-cold-coffee.jpg"
  },
  {
    "id": "adrak-elaichi-masala-chai",
    "title": "Adrak Elaichi Masala Chai",
    "category": "Beverages",
    "isVeg": true,
    "prepTime": 10,
    "difficulty": "Easy",
    "emoji": "☕",
    "tagline": "Soul-warming Indian spiced tea brewed with fresh crushed ginger & cardamom.",
    "baseServings": 2,
    "hasSpiceToggle": false,
    "ingredientGroups": [
      {
        "groupName": "Brew Base",
        "items": [
          {
            "id": "aem-water",
            "name": "Water",
            "qty": 150,
            "unit": "ml"
          },
          {
            "id": "aem-milk",
            "name": "Full-cream milk",
            "qty": 200,
            "unit": "ml"
          },
          {
            "id": "aem-tea",
            "name": "CTC Assam tea leaves",
            "qty": 2,
            "unit": "tsp"
          },
          {
            "id": "aem-sugar",
            "name": "Sugar",
            "qty": 2.5,
            "unit": "tsp"
          }
        ]
      },
      {
        "groupName": "Aromatics",
        "items": [
          {
            "id": "aem-ginger",
            "name": "Freshly crushed ginger (adrak)",
            "qty": 1,
            "unit": "inch"
          },
          {
            "id": "aem-elaichi",
            "name": "Green cardamom pods (crushed)",
            "qty": 2,
            "unit": "pcs"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Boil Water with Crushed Aromatics",
        "instruction": "Crush ginger and cardamom pods in a mortar-pestle. Add to water in a saucepan and boil for 2 minutes so the flavors infuse.",
        "timerSeconds": 120,
        "visualTag": "boil",
        "image": "./images/actions/boil-simmer.jpg"
      },
      {
        "title": "Add Tea Leaves & Sugar",
        "instruction": "Add CTC tea leaves and sugar. Simmer for 1 minute until the liquor turns deep amber.",
        "timerSeconds": 60,
        "visualTag": "boil",
        "image": "./images/actions/mixing-bowl.jpg"
      },
      {
        "title": "Pour Milk & Simmer to Rich Color",
        "instruction": "Pour in milk and bring to a gentle rolling boil. Simmer for 2 minutes, stirring/ladling to aerate, until rich caramel-brown.",
        "timerSeconds": 120,
        "tip": "Strain into kulhads or mugs and pair with hot pakoras or a grilled sandwich!",
        "visualTag": "boil",
        "image": "./images/adrak-elaichi-masala-chai.jpg"
      }
    ],
    "image": "./images/adrak-elaichi-masala-chai.jpg"
  },
  {
    "id": "indori-kanda-poha",
    "title": "Poha (Indori / Kanda Poha)",
    "category": "Breakfast",
    "isVeg": true,
    "prepTime": 15,
    "difficulty": "Easy",
    "emoji": "🥣",
    "tagline": "Fluffy flattened rice tempered with mustard seeds, peanuts, onion, and lemon.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use just 1/2 green chilli (seeded) and mild turmeric.",
      "medium": "Classic Indori balance with green chilli, peanuts, and jeeravan/chaat masala.",
      "spicy": "Add 2 chopped green chillies and a pinch of red chilli powder in the tadka."
    },
    "ingredientGroups": [
      {
        "groupName": "Poha Base",
        "items": [
          {
            "id": "ikp-poha",
            "name": "Thick flattened rice (poha)",
            "qty": 150,
            "unit": "g"
          },
          {
            "id": "ikp-turmeric",
            "name": "Turmeric powder",
            "qty": 0.5,
            "unit": "tsp"
          },
          {
            "id": "ikp-sugar",
            "name": "Sugar",
            "qty": 1,
            "unit": "tsp"
          },
          {
            "id": "ikp-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      },
      {
        "groupName": "Tadka & Garnish",
        "items": [
          {
            "id": "ikp-oil",
            "name": "Cooking oil",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "ikp-mustard",
            "name": "Mustard seeds (rai) & fennel (saunf)",
            "qty": 1,
            "unit": "tsp"
          },
          {
            "id": "ikp-peanuts",
            "name": "Raw peanuts",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "ikp-onion",
            "name": "Finely chopped onion",
            "qty": 1,
            "unit": "medium"
          },
          {
            "id": "ikp-chilli",
            "name": "Slit green chillies & curry leaves",
            "qty": 2,
            "unit": "pcs",
            "spiceSensitive": true
          },
          {
            "id": "ikp-lemon",
            "name": "Fresh lemon juice + sev + coriander",
            "qty": 1,
            "unit": "tbsp"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Rinse & Drain Poha",
        "instruction": "Wash poha gently in a strainer under running water for 15 seconds. Drain completely, toss with turmeric, sugar, and salt, and let it rest for 5 minutes so grains stay fluffy.",
        "timerSeconds": 300,
        "tip": "Never soak thick poha in standing water—a quick rinse and drain keeps it non-mushy.",
        "visualTag": "mix",
        "image": "./images/actions/boil-simmer.jpg"
      },
      {
        "title": "Roast Peanuts & Crackle Tadka",
        "instruction": "Heat oil in a kadai on medium. Fry peanuts for 2 minutes until crunchy, then add mustard seeds, fennel, curry leaves, and green chillies to splutter.",
        "timerSeconds": 120,
        "visualTag": "grill",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Sauté Onions",
        "instruction": "Add chopped onions and sauté for 2 minutes until translucent and lightly sweet.",
        "timerSeconds": 120,
        "visualTag": "fry",
        "image": "./images/actions/pan-fry.jpg"
      },
      {
        "title": "Steam-Fold Poha & Serve",
        "instruction": "Add the seasoned poha, toss gently on low heat, cover with a lid for 2 minutes to steam through, then finish with lemon juice, fresh coriander, and crispy sev.",
        "timerSeconds": 120,
        "visualTag": "steam",
        "image": "./images/indori-kanda-poha.jpg"
      }
    ],
    "image": "./images/indori-kanda-poha.jpg"
  },
  {
    "id": "masala-omelette-toast",
    "title": "Masala Omelette Toast",
    "category": "Breakfast",
    "isVeg": false,
    "prepTime": 10,
    "difficulty": "Easy",
    "emoji": "🍳",
    "tagline": "Fluffy desi spiced egg omelette seared right onto buttered bread.",
    "baseServings": 1,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Skip green chilli and season lightly with black pepper.",
      "medium": "Classic roadside style with chopped onion, tomato, green chilli & coriander.",
      "spicy": "Add extra green chilli and a pinch of red chilli powder + chaat masala."
    },
    "ingredientGroups": [
      {
        "groupName": "Egg Mix",
        "items": [
          {
            "id": "mot-eggs",
            "name": "Large eggs",
            "qty": 2,
            "unit": "pcs"
          },
          {
            "id": "mot-onion",
            "name": "Finely chopped onion & tomato",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "mot-chilli",
            "name": "Chopped green chilli & coriander",
            "qty": 1,
            "unit": "tbsp",
            "spiceSensitive": true
          },
          {
            "id": "mot-turmeric",
            "name": "Turmeric & black pepper",
            "qty": 0.5,
            "unit": "tsp"
          },
          {
            "id": "mot-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      },
      {
        "groupName": "Bread & Butter",
        "items": [
          {
            "id": "mot-bread",
            "name": "Bread slices",
            "qty": 2,
            "unit": "slices"
          },
          {
            "id": "mot-butter",
            "name": "Butter",
            "qty": 1,
            "unit": "tbsp"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Whisk Masala Egg",
        "instruction": "Beat eggs in a bowl with onion, tomato, green chilli, coriander, turmeric, black pepper, and salt until frothy.",
        "visualTag": "mix",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Pour & Press Bread",
        "instruction": "Melt butter on a flat tawa over medium heat. Pour in the egg mix, immediately dip one side of the bread slices into the wet egg, flip them over onto the omelette, and cook for 2 minutes.",
        "timerSeconds": 120,
        "visualTag": "mix",
        "image": "./images/actions/shaping-patty.jpg"
      },
      {
        "title": "Flip & Toast Crisp",
        "instruction": "Carefully flip the entire omelette-bread together, fold the overhanging egg edges inward, and toast for 1 minute until golden. Slice and serve hot with ketchup!",
        "timerSeconds": 60,
        "visualTag": "grill",
        "image": "./images/masala-omelette-toast.jpg"
      }
    ],
    "image": "./images/masala-omelette-toast.jpg"
  },
  {
    "id": "paneer-bhurji",
    "title": "Paneer Bhurji",
    "category": "Breakfast",
    "isVeg": true,
    "prepTime": 18,
    "difficulty": "Easy",
    "emoji": "🧈",
    "tagline": "Soft crumbled paneer tossed in spicy onion-tomato masala with pav or roti.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use Kashmiri chilli powder and skip green chillies.",
      "medium": "Balanced pav-bhaji/garam masala warmth with 1 green chilli.",
      "spicy": "Add 2 green chillies and 1/2 tsp extra red chilli powder."
    },
    "ingredientGroups": [
      {
        "groupName": "Main",
        "items": [
          {
            "id": "pbh-paneer",
            "name": "Fresh crumbled paneer",
            "qty": 200,
            "unit": "g"
          },
          {
            "id": "pbh-butter",
            "name": "Butter + 1 tsp oil",
            "qty": 1.5,
            "unit": "tbsp"
          }
        ]
      },
      {
        "groupName": "Masala Base",
        "items": [
          {
            "id": "pbh-jeera",
            "name": "Cumin seeds (jeera)",
            "qty": 0.5,
            "unit": "tsp"
          },
          {
            "id": "pbh-onion",
            "name": "Finely chopped onion",
            "qty": 1,
            "unit": "medium"
          },
          {
            "id": "pbh-tomato",
            "name": "Finely chopped tomatoes",
            "qty": 2,
            "unit": "medium"
          },
          {
            "id": "pbh-ginger",
            "name": "Ginger-garlic paste + green chilli",
            "qty": 1.5,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "pbh-spices",
            "name": "Turmeric, red chilli & garam masala",
            "qty": 1.5,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "pbh-coriander",
            "name": "Fresh coriander & lemon juice",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "pbh-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Sauté Jeera & Onions",
        "instruction": "Heat butter and oil in a pan. Crackle jeera, add chopped onions, and sauté for 3 minutes until golden-pink.",
        "timerSeconds": 180,
        "visualTag": "fry",
        "image": "./images/actions/tadka.jpg"
      },
      {
        "title": "Cook Tomato Masala",
        "instruction": "Stir in ginger-garlic paste and green chilli for 30 seconds. Add tomatoes, turmeric, chilli powder, and salt; cook for 4 minutes until soft and mushy.",
        "timerSeconds": 240,
        "visualTag": "mix",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Fold in Crumbled Paneer",
        "instruction": "Add crumbled paneer and garam masala. Toss gently for 2 minutes (don’t overcook or paneer turns chewy). Finish with coriander and lemon juice.",
        "timerSeconds": 120,
        "tip": "Add 2 tbsp warm milk if you prefer a moist, creamy Amritsari-style bhurji.",
        "visualTag": "assemble",
        "image": "./images/paneer-bhurji.jpg"
      }
    ],
    "image": "./images/paneer-bhurji.jpg"
  },
  {
    "id": "aloo-paratha",
    "title": "Aloo Paratha",
    "category": "Breakfast",
    "isVeg": true,
    "prepTime": 30,
    "difficulty": "Medium",
    "emoji": "🫓",
    "tagline": "Crisp whole-wheat flatbread stuffed with spiced mashed potatoes and butter.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Skip green chillies and use amchur + roasted jeera for tang.",
      "medium": "Classic Punjabi dhaba style with green chilli, ajwain, and amchur.",
      "spicy": "Double green chillies and add 1/2 tsp crushed red chilli flakes."
    },
    "ingredientGroups": [
      {
        "groupName": "Dough",
        "items": [
          {
            "id": "alp-atta",
            "name": "Whole wheat flour (atta)",
            "qty": 150,
            "unit": "g"
          },
          {
            "id": "alp-water",
            "name": "Water for kneading",
            "qty": 90,
            "unit": "ml"
          }
        ]
      },
      {
        "groupName": "Potato Stuffing & Roasting",
        "items": [
          {
            "id": "alp-potato",
            "name": "Boiled & mashed potatoes",
            "qty": 250,
            "unit": "g"
          },
          {
            "id": "alp-onion",
            "name": "Finely chopped onion & coriander",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "alp-chilli",
            "name": "Chopped green chilli & grated ginger",
            "qty": 1.5,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "alp-spices",
            "name": "Amchur, ajwain & roasted jeera powder",
            "qty": 1.5,
            "unit": "tsp"
          },
          {
            "id": "alp-ghee",
            "name": "Ghee or butter for roasting",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "alp-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Knead Soft Atta Dough",
        "instruction": "Mix atta, a pinch of salt, and water into a soft, pliable dough. Cover and rest for 10 minutes while prepping the filling.",
        "timerSeconds": 600,
        "visualTag": "mix",
        "image": "./images/actions/shaping-patty.jpg"
      },
      {
        "title": "Mix Spiced Potato Filling",
        "instruction": "Combine cooled mashed potatoes, finely chopped onion, coriander, green chilli, ginger, amchur, ajwain, jeera powder, and salt.",
        "visualTag": "mix",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Stuff & Roll Gently",
        "instruction": "Flatten a dough ball into a cup, place a generous ball of potato filling inside, seal the edges, dust with dry atta, and roll evenly into a 7-inch disc.",
        "visualTag": "assemble",
        "image": "./images/actions/shaping-patty.jpg"
      },
      {
        "title": "Roast on Hot Tawa with Ghee",
        "instruction": "Place on a hot tawa for 1 minute, flip, spread ghee/butter, and roast both sides for 2 minutes pressing lightly until golden-brown and crisp.",
        "timerSeconds": 120,
        "tip": "Serve piping hot with cold dahi, mango pickle, and a dollop of white butter.",
        "visualTag": "grill",
        "image": "./images/aloo-paratha.jpg"
      }
    ],
    "image": "./images/aloo-paratha.jpg"
  },
  {
    "id": "quick-chole-bhature",
    "title": "Quick Chole & Bhature",
    "category": "Street Snacks",
    "isVeg": true,
    "prepTime": 35,
    "difficulty": "Medium",
    "emoji": "🍛",
    "tagline": "Tangy, dark-masala Delhi-style chickpeas paired with fluffy golden bhature.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use 1/2 tsp Kashmiri chilli and skip slit green chillies.",
      "medium": "Classic Delhi chole masala with amchur and ginger juliennes.",
      "spicy": "Add 2 slit green chillies in the ghee tadka and extra red chilli powder."
    },
    "ingredientGroups": [
      {
        "groupName": "Chole Masala",
        "items": [
          {
            "id": "qcb-chole",
            "name": "Boiled chickpeas (kabuli chana)",
            "qty": 250,
            "unit": "g"
          },
          {
            "id": "qcb-onion",
            "name": "Finely chopped onion",
            "qty": 1,
            "unit": "large"
          },
          {
            "id": "qcb-tomato",
            "name": "Pureed tomatoes",
            "qty": 150,
            "unit": "g"
          },
          {
            "id": "qcb-ginger",
            "name": "Ginger-garlic paste",
            "qty": 1,
            "unit": "tbsp"
          },
          {
            "id": "qcb-masala",
            "name": "Chole masala + amchur + red chilli",
            "qty": 2.5,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "qcb-ghee",
            "name": "Oil + ghee (for tadka)",
            "qty": 2,
            "unit": "tbsp"
          }
        ]
      },
      {
        "groupName": "Quick Bhature",
        "items": [
          {
            "id": "qcb-maida",
            "name": "Maida (all-purpose flour)",
            "qty": 150,
            "unit": "g"
          },
          {
            "id": "qcb-curd",
            "name": "Curd (dahi) + pinch of baking soda",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "qcb-oil",
            "name": "Oil for deep frying",
            "qty": 200,
            "unit": "ml"
          },
          {
            "id": "qcb-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Knead Instant Bhatura Dough",
        "instruction": "Mix maida, curd, baking soda, salt, and warm water into a smooth dough. Coat with 1 tsp oil and rest for 15 minutes.",
        "timerSeconds": 900,
        "visualTag": "mix",
        "image": "./images/actions/shaping-patty.jpg"
      },
      {
        "title": "Cook Onion-Tomato Chole Masala",
        "instruction": "Sauté onions in oil until deep brown. Add ginger-garlic paste, tomato puree, chole masala, amchur, chilli powder, and salt; cook for 5 minutes until oil separates.",
        "timerSeconds": 300,
        "visualTag": "blend",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Simmer Boiled Chole",
        "instruction": "Add boiled chickpeas with 1/2 cup cooking water, mash a few chickpeas for thick gravy, and simmer for 6 minutes. Top with a hot ghee-ginger tadka.",
        "timerSeconds": 360,
        "visualTag": "boil",
        "image": "./images/actions/tadka.jpg"
      },
      {
        "title": "Fry Fluffy Bhature",
        "instruction": "Roll rested dough balls into ovals and deep-fry in smoking-hot oil for 1 minute each, pressing gently so they puff up golden.",
        "timerSeconds": 60,
        "visualTag": "fry",
        "image": "./images/quick-chole-bhature.jpg"
      }
    ],
    "image": "./images/quick-chole-bhature.jpg"
  },
  {
    "id": "crispy-chilli-potato",
    "title": "Crispy Chilli Potato",
    "category": "Street Snacks",
    "isVeg": true,
    "prepTime": 25,
    "difficulty": "Medium",
    "emoji": "🌶️",
    "tagline": "Indo-Chinese crunchy fried potato fingers glazed in spicy garlic-soy sauce.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use 1 tbsp tomato ketchup + 1 tsp chilli sauce for sweet-tangy glaze.",
      "medium": "Classic street-cart balance of red chilli sauce, soy, and garlic.",
      "spicy": "Double red chilli sauce, add 2 slit green chillies & crushed Schezwan."
    },
    "ingredientGroups": [
      {
        "groupName": "Crispy Potatoes",
        "items": [
          {
            "id": "ccp-potato",
            "name": "Potatoes (cut into thick fingers)",
            "qty": 300,
            "unit": "g"
          },
          {
            "id": "ccp-cornflour",
            "name": "Cornflour + 2 tbsp maida",
            "qty": 4,
            "unit": "tbsp"
          },
          {
            "id": "ccp-oil",
            "name": "Oil for frying",
            "qty": 200,
            "unit": "ml"
          }
        ]
      },
      {
        "groupName": "Chilli-Garlic Glaze",
        "items": [
          {
            "id": "ccp-garlic",
            "name": "Finely chopped garlic & ginger",
            "qty": 1.5,
            "unit": "tbsp"
          },
          {
            "id": "ccp-onion",
            "name": "Cubed onion & capsicum",
            "qty": 100,
            "unit": "g"
          },
          {
            "id": "ccp-soy",
            "name": "Soy sauce + vinegar",
            "qty": 1.5,
            "unit": "tbsp"
          },
          {
            "id": "ccp-chilli",
            "name": "Red chilli sauce + tomato ketchup",
            "qty": 3,
            "unit": "tbsp",
            "spiceSensitive": true
          },
          {
            "id": "ccp-sesame",
            "name": "Toasted sesame seeds & spring onion",
            "qty": 1,
            "unit": "tbsp"
          },
          {
            "id": "ccp-salt",
            "name": "Salt & black pepper",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Coat Potato Fingers",
        "instruction": "Pat potato fingers dry. Toss with cornflour, maida, salt, and 1 tbsp water so they get a crisp, craggy coating.",
        "visualTag": "mix",
        "image": "./images/actions/shaping-patty.jpg"
      },
      {
        "title": "Fry Until Extra Crisp",
        "instruction": "Deep-fry in hot oil for 5 minutes until golden and crunchy. Drain on paper towels.",
        "timerSeconds": 300,
        "visualTag": "fry",
        "image": "./images/actions/flip-crispy.jpg"
      },
      {
        "title": "Toss High-Heat Sauce & Serve",
        "instruction": "In a wok, stir-fry garlic, ginger, cubed onion, and capsicum on high heat for 1 minute. Add soy sauce, chilli sauce, ketchup, vinegar, and 2 tbsp water. Toss in crispy potatoes for 30 seconds, garnish with sesame seeds, and serve immediately!",
        "timerSeconds": 60,
        "visualTag": "fry",
        "image": "./images/crispy-chilli-potato.jpg"
      }
    ],
    "image": "./images/crispy-chilli-potato.jpg"
  },
  {
    "id": "veg-cheese-grilled-sandwich",
    "title": "Veg Cheese Grilled Sandwich",
    "category": "Street Snacks",
    "isVeg": true,
    "prepTime": 15,
    "difficulty": "Easy",
    "emoji": "🥪",
    "tagline": "Quick cafe-style toasted sandwich packed with crunchy veggies, herbs, and melted cheese.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Season with oregano and mild black pepper.",
      "medium": "Balanced black pepper, chaat masala, and chilli flakes.",
      "spicy": "Add finely chopped green chillies and extra red chilli flakes."
    },
    "ingredientGroups": [
      {
        "groupName": "Filling & Cheese",
        "items": [
          {
            "id": "vcg-veggies",
            "name": "Finely chopped onion, tomato & capsicum",
            "qty": 120,
            "unit": "g"
          },
          {
            "id": "vcg-mayo",
            "name": "Mayonnaise",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "vcg-cheese",
            "name": "Grated mozzarella + cheddar cheese",
            "qty": 75,
            "unit": "g"
          },
          {
            "id": "vcg-spices",
            "name": "Oregano, chilli flakes & chaat masala",
            "qty": 1.5,
            "unit": "tsp",
            "spiceSensitive": true
          }
        ]
      },
      {
        "groupName": "Bread",
        "items": [
          {
            "id": "vcg-bread",
            "name": "Sandwich bread slices",
            "qty": 4,
            "unit": "slices"
          },
          {
            "id": "vcg-butter",
            "name": "Butter for grilling",
            "qty": 1.5,
            "unit": "tbsp"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Mix Crunchy Veg Filling",
        "instruction": "Combine chopped onion, tomato (deseeded), capsicum, mayonnaise, oregano, chilli flakes, chaat masala, and half the grated cheese.",
        "visualTag": "mix",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Assemble & Butter Outside",
        "instruction": "Spread the filling onto bread slices, top with remaining cheese, close sandwiches, and butter the outer sides evenly.",
        "visualTag": "chop",
        "image": "./images/actions/toasting-bread.jpg"
      },
      {
        "title": "Grill Until Golden & Melty",
        "instruction": "Grill in a sandwich toaster or weighted tawa for 3 minutes until golden brown and crisp. Cut diagonally and serve hot!",
        "timerSeconds": 180,
        "visualTag": "grill",
        "image": "./images/veg-cheese-grilled-sandwich.jpg"
      }
    ],
    "image": "./images/veg-cheese-grilled-sandwich.jpg"
  },
  {
    "id": "bun-maska-cutting-chai",
    "title": "Bun Maska & Cutting Chai",
    "category": "Street Snacks",
    "isVeg": true,
    "prepTime": 10,
    "difficulty": "Easy",
    "emoji": "🥐",
    "tagline": "Iconic Irani-cafe duo: pillowy sweet bun slathered in whipped butter with kadak chai.",
    "baseServings": 2,
    "hasSpiceToggle": false,
    "ingredientGroups": [
      {
        "groupName": "Bun Maska",
        "items": [
          {
            "id": "bmc-buns",
            "name": "Soft sweet buns (or fruit buns)",
            "qty": 2,
            "unit": "pcs"
          },
          {
            "id": "bmc-butter",
            "name": "Softened salted butter",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "bmc-sugar",
            "name": "Powdered sugar (optional, for whipped maska)",
            "qty": 1,
            "unit": "tsp"
          }
        ]
      },
      {
        "groupName": "Cutting Chai",
        "items": [
          {
            "id": "bmc-water",
            "name": "Water",
            "qty": 120,
            "unit": "ml"
          },
          {
            "id": "bmc-milk",
            "name": "Full-cream milk",
            "qty": 150,
            "unit": "ml"
          },
          {
            "id": "bmc-tea",
            "name": "CTC tea powder",
            "qty": 2,
            "unit": "tsp"
          },
          {
            "id": "bmc-ginger",
            "name": "Crushed ginger & 1 cardamom pod",
            "qty": 1,
            "unit": "inch"
          },
          {
            "id": "bmc-chai-sugar",
            "name": "Sugar",
            "qty": 2.5,
            "unit": "tsp"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Simmer Kadak Chai Base",
        "instruction": "Boil water with crushed ginger, cardamom, tea powder, and sugar for 2 minutes until dark and aromatic.",
        "timerSeconds": 120,
        "visualTag": "boil",
        "image": "./images/actions/boil-simmer.jpg"
      },
      {
        "title": "Pour Milk & Froth",
        "instruction": "Add milk and simmer for 2 minutes, ladling high to aerate into frothy cutting chai.",
        "timerSeconds": 120,
        "visualTag": "boil",
        "image": "./images/actions/blend.jpg"
      },
      {
        "title": "Toast & Slather Bun Maska",
        "instruction": "Slice buns horizontally, lightly warm on a tawa for 30 seconds, and slather generously with whipped butter. Dip into hot cutting chai and enjoy!",
        "timerSeconds": 30,
        "visualTag": "grill",
        "image": "./images/bun-maska-cutting-chai.jpg"
      }
    ],
    "image": "./images/bun-maska-cutting-chai.jpg"
  },
  {
    "id": "dhaba-style-dal-tadka",
    "title": "Dal Tadka (Dhaba Style)",
    "category": "Mains & Rice",
    "isVeg": true,
    "prepTime": 30,
    "difficulty": "Easy",
    "emoji": "🍲",
    "tagline": "Creamy yellow toor-moong dal finished with sizzling smoky garlic-jeera ghee tadka.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Skip dried red chillies in the final tadka and use mild Kashmiri chilli.",
      "medium": "Classic dhaba warmth with green chilli, ginger, and 1 dried red chilli.",
      "spicy": "Double the garlic, green chillies, and add 2 dried red chillies in the tadka."
    },
    "ingredientGroups": [
      {
        "groupName": "Dal Base",
        "items": [
          {
            "id": "dtd-dal",
            "name": "Toor dal + yellow moong dal (rinsed)",
            "qty": 150,
            "unit": "g"
          },
          {
            "id": "dtd-water",
            "name": "Water for pressure cooking",
            "qty": 450,
            "unit": "ml"
          },
          {
            "id": "dtd-turmeric",
            "name": "Turmeric powder",
            "qty": 0.5,
            "unit": "tsp"
          },
          {
            "id": "dtd-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      },
      {
        "groupName": "Masala & Double Tadka",
        "items": [
          {
            "id": "dtd-ghee",
            "name": "Pure ghee",
            "qty": 2.5,
            "unit": "tbsp"
          },
          {
            "id": "dtd-jeera",
            "name": "Cumin seeds (jeera) & hing",
            "qty": 1,
            "unit": "tsp"
          },
          {
            "id": "dtd-garlic",
            "name": "Finely chopped garlic & ginger",
            "qty": 1.5,
            "unit": "tbsp"
          },
          {
            "id": "dtd-onion",
            "name": "Finely chopped onion",
            "qty": 1,
            "unit": "medium"
          },
          {
            "id": "dtd-tomato",
            "name": "Finely chopped tomato",
            "qty": 1,
            "unit": "medium"
          },
          {
            "id": "dtd-chilli",
            "name": "Dried red chilli + Kashmiri chilli powder",
            "qty": 1,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "dtd-kasuri",
            "name": "Kasuri methi & fresh coriander",
            "qty": 1,
            "unit": "tbsp"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Pressure Cook the Dal",
        "instruction": "Cook rinsed toor-moong dal with water, turmeric, and salt for 3 whistles (about 10 minutes) until soft and creamy.",
        "timerSeconds": 600,
        "visualTag": "boil",
        "image": "./images/actions/shaping-patty.jpg"
      },
      {
        "title": "Sauté Onion-Tomato Masala",
        "instruction": "Heat 1.5 tbsp ghee in a pan. Add half the jeera, half the garlic-ginger, and onions; sauté for 3 minutes, then cook tomatoes for 3 minutes until soft.",
        "timerSeconds": 360,
        "visualTag": "fry",
        "image": "./images/actions/tadka.jpg"
      },
      {
        "title": "Simmer Dal & Crush Kasuri Methi",
        "instruction": "Pour cooked dal into the masala, adjust consistency with warm water, and simmer for 3 minutes. Stir in crushed kasuri methi and coriander.",
        "timerSeconds": 180,
        "visualTag": "boil",
        "image": "./images/actions/boil-simmer.jpg"
      },
      {
        "title": "Sizzle Final Dhaba Tadka",
        "instruction": "Heat remaining 1 tbsp ghee in a tadka ladle, crackle remaining jeera, golden garlic, dried red chilli, and Kashmiri chilli powder. Pour sizzling over the dal and serve with jeera rice!",
        "visualTag": "fry",
        "image": "./images/dhaba-style-dal-tadka.jpg"
      }
    ],
    "image": "./images/dhaba-style-dal-tadka.jpg"
  },
  {
    "id": "paneer-butter-masala",
    "title": "Paneer Butter Masala",
    "category": "Mains & Rice",
    "isVeg": true,
    "prepTime": 30,
    "difficulty": "Medium",
    "emoji": "🍛",
    "tagline": "Velvety, restaurant-style spiced tomato-cashew butter gravy with soft paneer cubes.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Sweet, rich makhani gravy with Kashmiri chilli and honey/sugar.",
      "medium": "Balanced warmth with ginger, green chilli, and garam masala.",
      "spicy": "Add 2 slit green chillies and extra red chilli powder to the gravy."
    },
    "ingredientGroups": [
      {
        "groupName": "Makhani Gravy Base",
        "items": [
          {
            "id": "pbm-tomato",
            "name": "Ripe red tomatoes (roughly chopped)",
            "qty": 250,
            "unit": "g"
          },
          {
            "id": "pbm-onion",
            "name": "Onion (sliced)",
            "qty": 1,
            "unit": "medium"
          },
          {
            "id": "pbm-cashew",
            "name": "Whole cashews (kaju)",
            "qty": 12,
            "unit": "pcs"
          },
          {
            "id": "pbm-ginger",
            "name": "Ginger-garlic paste",
            "qty": 1,
            "unit": "tbsp"
          },
          {
            "id": "pbm-spices",
            "name": "Kashmiri red chilli + garam masala",
            "qty": 2,
            "unit": "tsp",
            "spiceSensitive": true
          }
        ]
      },
      {
        "groupName": "Paneer & Finish",
        "items": [
          {
            "id": "pbm-paneer",
            "name": "Soft paneer cubes",
            "qty": 200,
            "unit": "g"
          },
          {
            "id": "pbm-butter",
            "name": "Butter",
            "qty": 2.5,
            "unit": "tbsp"
          },
          {
            "id": "pbm-cream",
            "name": "Fresh cream (or malai)",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "pbm-kasuri",
            "name": "Crushed kasuri methi + 1/2 tsp sugar",
            "qty": 1,
            "unit": "tsp"
          },
          {
            "id": "pbm-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Simmer Tomato-Cashew Base",
        "instruction": "Sauté sliced onion, ginger-garlic, tomatoes, and cashews in 1 tbsp butter for 6 minutes until tomatoes collapse completely. Cool slightly.",
        "timerSeconds": 360,
        "visualTag": "boil",
        "image": "./images/actions/boil-simmer.jpg"
      },
      {
        "title": "Blend Silky Smooth",
        "instruction": "Blend the cooked tomato-cashew mixture with 1/2 cup water into a velvety puree.",
        "visualTag": "blend",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Cook Makhani Gravy in Butter",
        "instruction": "Melt remaining butter on low heat, add Kashmiri chilli powder, and pour in the puree. Simmer for 5 minutes until glossy.",
        "timerSeconds": 300,
        "visualTag": "blend",
        "image": "./images/actions/blend.jpg"
      },
      {
        "title": "Simmer Paneer & Finish with Cream",
        "instruction": "Add paneer cubes, garam masala, sugar, crushed kasuri methi, and salt. Simmer for 2 minutes, swirl in fresh cream, and serve hot with naan or jeera rice!",
        "timerSeconds": 120,
        "visualTag": "boil",
        "image": "./images/paneer-butter-masala.jpg"
      }
    ],
    "image": "./images/paneer-butter-masala.jpg"
  },
  {
    "id": "veg-fried-rice",
    "title": "Veg Fried Rice",
    "category": "Mains & Rice",
    "isVeg": true,
    "prepTime": 20,
    "difficulty": "Easy",
    "emoji": "🍚",
    "tagline": "Smoky wok-tossed basmati rice with crunchy veggies, garlic, and soy sauce.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Keep it classic with black pepper and soy sauce only.",
      "medium": "Add 1 chopped green chilli and cracked black pepper.",
      "spicy": "Stir in 1 tbsp Schezwan chutney and extra green chillies."
    },
    "ingredientGroups": [
      {
        "groupName": "Rice & Veggies",
        "items": [
          {
            "id": "vfr-rice",
            "name": "Cooked & cooled basmati rice",
            "qty": 300,
            "unit": "g"
          },
          {
            "id": "vfr-veggies",
            "name": "Finely diced carrot, beans, cabbage & capsicum",
            "qty": 150,
            "unit": "g"
          },
          {
            "id": "vfr-spring",
            "name": "Chopped spring onion",
            "qty": 3,
            "unit": "tbsp"
          }
        ]
      },
      {
        "groupName": "Wok Seasoning",
        "items": [
          {
            "id": "vfr-oil",
            "name": "Neutral oil",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "vfr-garlic",
            "name": "Finely chopped garlic & green chilli",
            "qty": 1.5,
            "unit": "tbsp",
            "spiceSensitive": true
          },
          {
            "id": "vfr-soy",
            "name": "Soy sauce + 1 tsp vinegar",
            "qty": 1.5,
            "unit": "tbsp"
          },
          {
            "id": "vfr-pepper",
            "name": "Cracked black pepper & salt",
            "qty": 1,
            "unit": "tsp"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Sauté Garlic & Crunchy Veggies",
        "instruction": "Heat oil in a wok on high flame. Toss chopped garlic, green chilli, and spring onion whites for 20 seconds, then stir-fry diced veggies for 2 minutes so they stay crisp.",
        "timerSeconds": 120,
        "tip": "Always use cold, day-old or completely cooled rice so grains stay separate.",
        "visualTag": "fry",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Toss Rice & Sauces on High Heat",
        "instruction": "Add cooled cooked rice, soy sauce, vinegar, black pepper, and salt. Toss briskly on high heat for 2 minutes until steaming and smoky. Top with spring onion greens!",
        "timerSeconds": 120,
        "visualTag": "steam",
        "image": "./images/veg-fried-rice.jpg"
      }
    ],
    "image": "./images/veg-fried-rice.jpg"
  },
  {
    "id": "home-style-chicken-curry",
    "title": "Chicken Curry (Home Style)",
    "category": "Mains & Rice",
    "isVeg": false,
    "prepTime": 40,
    "difficulty": "Medium",
    "emoji": "🍗",
    "tagline": "Comforting Indian home-style chicken curry simmered in onion-tomato-garam masala gravy.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use 1/2 tsp Kashmiri chilli and skip green chillies.",
      "medium": "Balanced home-style heat with coriander, turmeric, and garam masala.",
      "spicy": "Add 2 slit green chillies and 1 tsp extra red chilli powder."
    },
    "ingredientGroups": [
      {
        "groupName": "Chicken & Marinade",
        "items": [
          {
            "id": "hcc-chicken",
            "name": "Curry-cut chicken (bone-in)",
            "qty": 400,
            "unit": "g"
          },
          {
            "id": "hcc-curd",
            "name": "Curd (dahi) + 1/2 tsp turmeric",
            "qty": 2,
            "unit": "tbsp"
          }
        ]
      },
      {
        "groupName": "Curry Base",
        "items": [
          {
            "id": "hcc-oil",
            "name": "Mustard or cooking oil",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "hcc-whole",
            "name": "Bay leaf, 2 cloves & 1 tsp jeera",
            "qty": 1,
            "unit": "set"
          },
          {
            "id": "hcc-onion",
            "name": "Finely chopped onions",
            "qty": 2,
            "unit": "medium"
          },
          {
            "id": "hcc-ginger",
            "name": "Ginger-garlic paste",
            "qty": 1.5,
            "unit": "tbsp"
          },
          {
            "id": "hcc-tomato",
            "name": "Finely chopped or pureed tomatoes",
            "qty": 150,
            "unit": "g"
          },
          {
            "id": "hcc-spices",
            "name": "Coriander, red chilli & garam masala",
            "qty": 3,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "hcc-coriander",
            "name": "Fresh coriander leaves",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "hcc-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Quick-Marinate Chicken",
        "instruction": "Toss chicken pieces with curd, turmeric, and a pinch of salt; set aside while prepping the masala.",
        "visualTag": "mix",
        "image": "./images/actions/marinate.jpg"
      },
      {
        "title": "Brown the Onions",
        "instruction": "Heat oil in a heavy kadai. Add whole spices, then fry chopped onions for 6 minutes until rich golden-brown.",
        "timerSeconds": 360,
        "visualTag": "fry",
        "image": "./images/actions/pan-fry.jpg"
      },
      {
        "title": "Bhuno Masala & Chicken",
        "instruction": "Add ginger-garlic paste, tomatoes, coriander powder, chilli powder, and salt; cook for 4 minutes. Add marinated chicken and sear on medium-high for 4 minutes.",
        "timerSeconds": 480,
        "visualTag": "mix",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Simmer Until Tender",
        "instruction": "Pour in 1 cup hot water, cover with a lid, and simmer on low for 15 minutes until chicken is tender and oil floats on top. Finish with garam masala and coriander!",
        "timerSeconds": 900,
        "visualTag": "boil",
        "image": "./images/home-style-chicken-curry.jpg"
      }
    ],
    "image": "./images/home-style-chicken-curry.jpg"
  },
  {
    "id": "one-pot-egg-biryani",
    "title": "Egg Biryani (One-Pot)",
    "category": "Mains & Rice",
    "isVeg": false,
    "prepTime": 35,
    "difficulty": "Medium",
    "emoji": "🥚",
    "tagline": "Fragrant basmati rice layered and cooked in one pot with spiced boiled eggs and mint.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use gentle biryani masala and skip green chillies.",
      "medium": "Aromatic biryani masala with mint, coriander, and 1 green chilli.",
      "spicy": "Add 2 slit green chillies and extra red chilli powder in the egg masala."
    },
    "ingredientGroups": [
      {
        "groupName": "Eggs & Rice",
        "items": [
          {
            "id": "oeb-eggs",
            "name": "Hard-boiled eggs (lightly pricked)",
            "qty": 4,
            "unit": "pcs"
          },
          {
            "id": "oeb-rice",
            "name": "Aged basmati rice (soaked 20 mins)",
            "qty": 200,
            "unit": "g"
          },
          {
            "id": "oeb-water",
            "name": "Warm water",
            "qty": 320,
            "unit": "ml"
          }
        ]
      },
      {
        "groupName": "Biryani Masala",
        "items": [
          {
            "id": "oeb-ghee",
            "name": "Ghee + oil",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "oeb-onion",
            "name": "Thinly sliced onions",
            "qty": 2,
            "unit": "medium"
          },
          {
            "id": "oeb-tomato",
            "name": "Chopped tomato + 2 tbsp curd",
            "qty": 1,
            "unit": "medium"
          },
          {
            "id": "oeb-ginger",
            "name": "Ginger-garlic paste + green chilli",
            "qty": 1.5,
            "unit": "tbsp",
            "spiceSensitive": true
          },
          {
            "id": "oeb-masala",
            "name": "Biryani masala + turmeric + red chilli",
            "qty": 2.5,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "oeb-herbs",
            "name": "Fresh mint & coriander leaves",
            "qty": 4,
            "unit": "tbsp"
          },
          {
            "id": "oeb-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Crisp Onions & Sear Boiled Eggs",
        "instruction": "Heat ghee-oil in a deep pot. Fry sliced onions for 5 minutes until golden. Remove half for garnish; sear boiled eggs with a pinch of turmeric and chilli for 1 minute, then set eggs aside.",
        "timerSeconds": 300,
        "visualTag": "boil",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Cook Biryani Masala Base",
        "instruction": "Add ginger-garlic paste, green chilli, tomato, curd, biryani masala, mint, coriander, and salt; cook for 3 minutes until thick.",
        "timerSeconds": 180,
        "visualTag": "mix",
        "image": "./images/actions/mixing-bowl.jpg"
      },
      {
        "title": "Layer Rice, Eggs & Dum Cook",
        "instruction": "Spread drained soaked rice over the masala, nestle in the seared eggs, pour warm water, and top with reserved fried onions. Cover tightly and cook on low for 12 minutes.",
        "timerSeconds": 720,
        "tip": "Let it rest covered for 5 minutes before fluffing with a fork; serve with boondi raita!",
        "visualTag": "fry",
        "image": "./images/one-pot-egg-biryani.jpg"
      }
    ],
    "image": "./images/one-pot-egg-biryani.jpg"
  },
  {
    "id": "mango-banana-shake",
    "title": "Mango / Banana Shake",
    "category": "Drinks & Desserts",
    "isVeg": true,
    "prepTime": 5,
    "difficulty": "Easy",
    "emoji": "🥭",
    "tagline": "Creamy, naturally sweet chilled fruit milkshake topped with chopped nuts.",
    "baseServings": 2,
    "hasSpiceToggle": false,
    "ingredientGroups": [
      {
        "groupName": "Shake",
        "items": [
          {
            "id": "mbs-fruit",
            "name": "Ripe mango cubes or sliced bananas",
            "qty": 200,
            "unit": "g"
          },
          {
            "id": "mbs-milk",
            "name": "Chilled milk",
            "qty": 350,
            "unit": "ml"
          },
          {
            "id": "mbs-sugar",
            "name": "Sugar or honey (adjust to fruit sweetness)",
            "qty": 1.5,
            "unit": "tbsp"
          },
          {
            "id": "mbs-elaichi",
            "name": "Cardamom powder (elaichi)",
            "qty": 0.25,
            "unit": "tsp"
          },
          {
            "id": "mbs-ice",
            "name": "Ice cubes & chopped almonds/cashews",
            "qty": 4,
            "unit": "pcs"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Blend Fruit & Milk Smoothly",
        "instruction": "Add mango cubes or ripe bananas, chilled milk, sugar/honey, cardamom powder, and ice cubes to a blender. Blend on high for 30 seconds until silky thick.",
        "timerSeconds": 30,
        "visualTag": "blend",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Garnish & Serve Chilled",
        "instruction": "Pour into tall glasses, top with chopped almonds/cashews, and serve immediately!",
        "visualTag": "chop",
        "image": "./images/mango-banana-shake.jpg"
      }
    ],
    "image": "./images/mango-banana-shake.jpg"
  },
  {
    "id": "quick-suji-halwa",
    "title": "Suji Halwa (Quick)",
    "category": "Drinks & Desserts",
    "isVeg": true,
    "prepTime": 15,
    "difficulty": "Easy",
    "emoji": "🍮",
    "tagline": "Melt-in-mouth golden semolina pudding roasted in pure ghee with cardamom & nuts.",
    "baseServings": 2,
    "hasSpiceToggle": false,
    "ingredientGroups": [
      {
        "groupName": "Halwa",
        "items": [
          {
            "id": "qsh-suji",
            "name": "Fine semolina (suji / rava)",
            "qty": 100,
            "unit": "g"
          },
          {
            "id": "qsh-ghee",
            "name": "Pure ghee",
            "qty": 4,
            "unit": "tbsp"
          },
          {
            "id": "qsh-sugar",
            "name": "Sugar",
            "qty": 80,
            "unit": "g"
          },
          {
            "id": "qsh-water",
            "name": "Hot water (or half milk + water)",
            "qty": 300,
            "unit": "ml"
          },
          {
            "id": "qsh-elaichi",
            "name": "Cardamom powder & chopped cashews/raisins",
            "qty": 2,
            "unit": "tbsp"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Roast Suji in Ghee",
        "instruction": "Melt ghee in a kadai on medium-low. Roast cashews briefly, then add suji and stir continuously for 5 minutes until nutty, fragrant, and light golden.",
        "timerSeconds": 300,
        "tip": "Keep flame low-medium and stir nonstop so suji roasts evenly without burning.",
        "visualTag": "grill",
        "image": "./images/actions/tadka.jpg"
      },
      {
        "title": "Pour Hot Water Carefully",
        "instruction": "Lower the heat and slowly pour in hot water (careful of steam). Stir continuously for 2 minutes until suji absorbs all water and turns fluffy.",
        "timerSeconds": 120,
        "visualTag": "steam",
        "image": "./images/actions/steam.jpg"
      },
      {
        "title": "Fold in Sugar & Cardamom",
        "instruction": "Add sugar and cardamom powder. Stir for 2 minutes until sugar melts, halwa turns glossy, and leaves the sides of the pan. Serve warm!",
        "timerSeconds": 120,
        "visualTag": "grill",
        "image": "./images/quick-suji-halwa.jpg"
      }
    ],
    "image": "./images/quick-suji-halwa.jpg"
  },
  {
    "id": "masala-dosa-aloo",
    "title": "Masala Dosa (with Aloo Filling)",
    "category": "South Indian",
    "isVeg": true,
    "prepTime": 25,
    "difficulty": "Medium",
    "emoji": "🥞",
    "tagline": "Crisp golden fermented dosa crepe stuffed with spiced potato-onion bhaji.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use 1/2 green chilli and mild ginger in the potato masala.",
      "medium": "Classic Udupi style with mustard, curry leaves, green chilli, and turmeric.",
      "spicy": "Spread spicy red garlic chutney inside the dosa before adding the aloo masala."
    },
    "ingredientGroups": [
      {
        "groupName": "Dosa & Roasting",
        "items": [
          {
            "id": "mda-batter",
            "name": "Fermented dosa batter",
            "qty": 300,
            "unit": "ml"
          },
          {
            "id": "mda-ghee",
            "name": "Ghee or oil for roasting",
            "qty": 2,
            "unit": "tbsp"
          }
        ]
      },
      {
        "groupName": "Aloo Masala Filling",
        "items": [
          {
            "id": "mda-potato",
            "name": "Boiled & roughly mashed potatoes",
            "qty": 250,
            "unit": "g"
          },
          {
            "id": "mda-onion",
            "name": "Thinly sliced onion",
            "qty": 1,
            "unit": "medium"
          },
          {
            "id": "mda-tadka",
            "name": "Mustard seeds, chana dal & curry leaves",
            "qty": 1.5,
            "unit": "tsp"
          },
          {
            "id": "mda-chilli",
            "name": "Chopped green chillies & grated ginger",
            "qty": 1.5,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "mda-turmeric",
            "name": "Turmeric powder",
            "qty": 0.5,
            "unit": "tsp"
          },
          {
            "id": "mda-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Temper Spices & Sauté Onions",
        "instruction": "Heat 1 tbsp oil in a pan. Crackle mustard seeds, chana dal, curry leaves, green chillies, and ginger. Add sliced onions and sauté for 3 minutes until soft.",
        "timerSeconds": 180,
        "visualTag": "fry",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Fold in Potatoes & Turmeric",
        "instruction": "Add turmeric, salt, 2 tbsp water, and mashed potatoes. Mix well and cook for 2 minutes until warm and aromatic.",
        "timerSeconds": 120,
        "visualTag": "mix",
        "image": "./images/actions/boil-simmer.jpg"
      },
      {
        "title": "Spread & Crisp the Dosa",
        "instruction": "Heat a flat tawa, sprinkle water and wipe clean. Pour a ladle of batter in the center and spiral outward thinly. Drizzle ghee around edges and cook for 2 minutes until golden brown.",
        "timerSeconds": 120,
        "tip": "Keep tawa medium-hot—if too hot, batter won’t spread smoothly.",
        "visualTag": "mix",
        "image": "./images/actions/flip-crispy.jpg"
      },
      {
        "title": "Stuff & Fold Crisp",
        "instruction": "Place 2 tbsp aloo masala in the center, fold the dosa into a crisp roll or triangle, and serve hot with coconut chutney and sambhar!",
        "visualTag": "assemble",
        "image": "./images/masala-dosa-aloo.jpg"
      }
    ],
    "image": "./images/masala-dosa-aloo.jpg"
  },
  {
    "id": "instant-rava-idli",
    "title": "Rava Idli (Instant)",
    "category": "South Indian",
    "isVeg": true,
    "prepTime": 20,
    "difficulty": "Easy",
    "emoji": "⚪",
    "tagline": "Soft, spongy steamed semolina idlis tempered with mustard, cashews, and curry leaves.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Skip green chilli and use grated carrot + coriander.",
      "medium": "Classic MTR-style tempering with 1 green chilli and ginger.",
      "spicy": "Add 2 finely chopped green chillies and cracked black pepper."
    },
    "ingredientGroups": [
      {
        "groupName": "Batter",
        "items": [
          {
            "id": "iri-rava",
            "name": "Fine rava / sooji (semolina)",
            "qty": 150,
            "unit": "g"
          },
          {
            "id": "iri-curd",
            "name": "Fresh sour curd (dahi)",
            "qty": 150,
            "unit": "ml"
          },
          {
            "id": "iri-water",
            "name": "Water (to adjust consistency)",
            "qty": 80,
            "unit": "ml"
          },
          {
            "id": "iri-eno",
            "name": "Eno fruit salt (or baking soda)",
            "qty": 1,
            "unit": "tsp"
          },
          {
            "id": "iri-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      },
      {
        "groupName": "Tempering & Veggies",
        "items": [
          {
            "id": "iri-ghee",
            "name": "Ghee or oil",
            "qty": 1.5,
            "unit": "tbsp"
          },
          {
            "id": "iri-tadka",
            "name": "Mustard seeds, urad dal, cashews & curry leaves",
            "qty": 2,
            "unit": "tsp"
          },
          {
            "id": "iri-chilli",
            "name": "Finely chopped green chilli & grated ginger",
            "qty": 1,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "iri-carrot",
            "name": "Grated carrot & fresh coriander",
            "qty": 3,
            "unit": "tbsp"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Roast Rava in Tempering",
        "instruction": "Heat ghee in a pan, crackle mustard seeds, urad dal, cashews, curry leaves, chilli, and ginger. Add rava and roast on low for 3 minutes until fragrant (don’t brown).",
        "timerSeconds": 180,
        "visualTag": "grill",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Soak Batter in Curd",
        "instruction": "Cool slightly, then mix roasted rava with curd, grated carrot, coriander, salt, and water into a thick idli batter. Rest for 10 minutes.",
        "timerSeconds": 600,
        "visualTag": "mix",
        "image": "./images/actions/boil-simmer.jpg"
      },
      {
        "title": "Activate Eno & Steam Idlis",
        "instruction": "Grease idli moulds. Stir Eno gently into the batter until frothy, pour immediately into moulds, and steam on medium-high for 10 minutes.",
        "timerSeconds": 600,
        "tip": "Insert a toothpick to check—it should come out clean!",
        "visualTag": "mix",
        "image": "./images/instant-rava-idli.jpg"
      }
    ],
    "image": "./images/instant-rava-idli.jpg"
  },
  {
    "id": "vegetable-rava-upma",
    "title": "Upma (Vegetable Rava Upma)",
    "category": "South Indian",
    "isVeg": true,
    "prepTime": 18,
    "difficulty": "Easy",
    "emoji": "🥣",
    "tagline": "Fluffy, comforting roasted sooji breakfast loaded with crunchy veggies and ghee tadka.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use 1/2 green chilli and sweet green peas.",
      "medium": "Balanced South Indian style with 1 slit green chilli and ginger.",
      "spicy": "Add 2 green chillies and a pinch of black pepper."
    },
    "ingredientGroups": [
      {
        "groupName": "Upma Base",
        "items": [
          {
            "id": "vru-rava",
            "name": "Bombay rava / sooji",
            "qty": 120,
            "unit": "g"
          },
          {
            "id": "vru-water",
            "name": "Hot boiling water",
            "qty": 320,
            "unit": "ml"
          },
          {
            "id": "vru-ghee",
            "name": "Ghee or oil",
            "qty": 2,
            "unit": "tbsp"
          }
        ]
      },
      {
        "groupName": "Tadka & Veggies",
        "items": [
          {
            "id": "vru-tadka",
            "name": "Mustard seeds, urad dal, chana dal & curry leaves",
            "qty": 2,
            "unit": "tsp"
          },
          {
            "id": "vru-onion",
            "name": "Finely chopped onion",
            "qty": 1,
            "unit": "medium"
          },
          {
            "id": "vru-veggies",
            "name": "Finely diced carrot & green peas",
            "qty": 80,
            "unit": "g"
          },
          {
            "id": "vru-chilli",
            "name": "Slit green chilli & chopped ginger",
            "qty": 1,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "vru-lemon",
            "name": "Lemon juice & coriander",
            "qty": 1,
            "unit": "tbsp"
          },
          {
            "id": "vru-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Dry Roast the Rava",
        "instruction": "Dry roast rava in a kadai on medium-low for 3 minutes until aromatic and free-flowing. Transfer to a plate.",
        "timerSeconds": 180,
        "visualTag": "grill",
        "image": "./images/actions/pan-fry.jpg"
      },
      {
        "title": "Temper & Sauté Veggies",
        "instruction": "Heat ghee in the kadai. Crackle mustard seeds, dals, curry leaves, chilli, and ginger. Sauté onions for 2 minutes, then add carrots and peas for 2 minutes.",
        "timerSeconds": 240,
        "visualTag": "fry",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Boil Water & Fold Rava",
        "instruction": "Pour in hot water and salt; bring to a rolling boil. Lower heat, slowly pour roasted rava in a thin stream while stirring continuously to avoid lumps. Cover and steam for 2 minutes, then finish with lemon juice!",
        "timerSeconds": 120,
        "visualTag": "steam",
        "image": "./images/vegetable-rava-upma.jpg"
      }
    ],
    "image": "./images/vegetable-rava-upma.jpg"
  },
  {
    "id": "south-indian-lemon-rice",
    "title": "Lemon Rice (South Indian Style)",
    "category": "South Indian",
    "isVeg": true,
    "prepTime": 15,
    "difficulty": "Easy",
    "emoji": "🍋",
    "tagline": "Bright, zesty turmeric rice tempered with crunchy peanuts, curry leaves, and fresh lemon.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use 1 dried red chilli and skip green chillies.",
      "medium": "Classic chitranna balance with 1 green chilli and 1 dried red chilli.",
      "spicy": "Double the green chillies and add extra black pepper."
    },
    "ingredientGroups": [
      {
        "groupName": "Rice",
        "items": [
          {
            "id": "slr-rice",
            "name": "Cooked & cooled sona masoori / basmati rice",
            "qty": 300,
            "unit": "g"
          },
          {
            "id": "slr-lemon",
            "name": "Fresh lemon juice",
            "qty": 2.5,
            "unit": "tbsp"
          },
          {
            "id": "slr-turmeric",
            "name": "Turmeric powder",
            "qty": 0.5,
            "unit": "tsp"
          }
        ]
      },
      {
        "groupName": "Tadka",
        "items": [
          {
            "id": "slr-oil",
            "name": "Sesame or cooking oil",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "slr-peanuts",
            "name": "Raw peanuts",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "slr-tadka",
            "name": "Mustard seeds, chana dal, urad dal & hing",
            "qty": 2,
            "unit": "tsp"
          },
          {
            "id": "slr-chilli",
            "name": "Green chillies, dried red chilli & curry leaves",
            "qty": 2,
            "unit": "pcs",
            "spiceSensitive": true
          },
          {
            "id": "slr-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Roast Peanuts & Crackle Tadka",
        "instruction": "Heat oil in a pan. Fry peanuts for 2 minutes until crisp, then add mustard seeds, chana dal, urad dal, hing, curry leaves, green chillies, and dried red chilli.",
        "timerSeconds": 120,
        "visualTag": "grill",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Bloom Turmeric & Toss Rice",
        "instruction": "Turn heat to low, add turmeric and salt. Gently fold in cooled cooked rice until evenly golden.",
        "tip": "Turn off the flame before adding lemon juice so it stays bright and never turns bitter.",
        "visualTag": "assemble",
        "image": "./images/actions/mixing-bowl.jpg"
      },
      {
        "title": "Finish with Fresh Lemon Juice",
        "instruction": "Switch off the stove, pour fresh lemon juice over the warm rice, toss gently with coriander, and serve!",
        "visualTag": "assemble",
        "image": "./images/south-indian-lemon-rice.jpg"
      }
    ],
    "image": "./images/south-indian-lemon-rice.jpg"
  },
  {
    "id": "quick-home-sambhar",
    "title": "Sambhar (Quick Home Style)",
    "category": "South Indian",
    "isVeg": true,
    "prepTime": 25,
    "difficulty": "Easy",
    "emoji": "🍲",
    "tagline": "Tangy, aromatic lentil-vegetable stew simmered with tamarind and sambar powder.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use 1.5 tsp mild sambar powder and a small piece of jaggery.",
      "medium": "Classic tangy-savory tiffin sambar with tamarind and 2 tsp sambar powder.",
      "spicy": "Add 1/2 tsp red chilli powder and 2 dried red chillies in the tadka."
    },
    "ingredientGroups": [
      {
        "groupName": "Dal & Veggies",
        "items": [
          {
            "id": "qhs-dal",
            "name": "Toor dal (cooked & mashed)",
            "qty": 100,
            "unit": "g"
          },
          {
            "id": "qhs-veggies",
            "name": "Chopped drumstick, carrot & shallots/onion",
            "qty": 150,
            "unit": "g"
          },
          {
            "id": "qhs-tomato",
            "name": "Chopped tomato",
            "qty": 1,
            "unit": "medium"
          }
        ]
      },
      {
        "groupName": "Tamarind & Tadka",
        "items": [
          {
            "id": "qhs-tamarind",
            "name": "Tamarind pulp (imli water)",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "qhs-sambar",
            "name": "Sambar powder + turmeric",
            "qty": 2.5,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "qhs-jaggery",
            "name": "Jaggery (gur) - optional",
            "qty": 1,
            "unit": "tsp"
          },
          {
            "id": "qhs-oil",
            "name": "Oil + mustard seeds + curry leaves + hing",
            "qty": 1.5,
            "unit": "tbsp"
          },
          {
            "id": "qhs-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Simmer Veggies in Tamarind Water",
        "instruction": "In a pot, boil chopped veggies, tomato, tamarind pulp, turmeric, sambar powder, salt, and 1.5 cups water for 8 minutes until veggies are tender.",
        "timerSeconds": 480,
        "visualTag": "boil",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Whisk in Cooked Toor Dal",
        "instruction": "Pour in mashed toor dal and jaggery; simmer for 4 minutes so all flavors meld smoothly.",
        "timerSeconds": 240,
        "visualTag": "mix",
        "image": "./images/actions/boil-simmer.jpg"
      },
      {
        "title": "Add Sizzling Mustard Tadka",
        "instruction": "Heat oil in a tadka pan, crackle mustard seeds, dried red chilli, hing, and curry leaves. Pour over hot sambhar and serve with idli or dosa!",
        "visualTag": "fry",
        "image": "./images/quick-home-sambhar.jpg"
      }
    ],
    "image": "./images/quick-home-sambhar.jpg"
  },
  {
    "id": "rajma-masala",
    "title": "Rajma Masala",
    "category": "North Indian",
    "isVeg": true,
    "prepTime": 35,
    "difficulty": "Medium",
    "emoji": "🫘",
    "tagline": "Rich, slow-simmered Punjabi red kidney bean curry in thick onion-tomato masala.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use Kashmiri red chilli powder and finish with 1 tsp butter.",
      "medium": "Classic Jammu/Punjabi style with ginger, garlic, coriander, and garam masala.",
      "spicy": "Add 2 slit green chillies and extra red chilli powder."
    },
    "ingredientGroups": [
      {
        "groupName": "Rajma",
        "items": [
          {
            "id": "rm-rajma",
            "name": "Boiled red kidney beans (rajma) with stock",
            "qty": 250,
            "unit": "g"
          },
          {
            "id": "rm-ghee",
            "name": "Ghee or oil",
            "qty": 2,
            "unit": "tbsp"
          }
        ]
      },
      {
        "groupName": "Masala Gravy",
        "items": [
          {
            "id": "rm-onion",
            "name": "Finely chopped onions",
            "qty": 2,
            "unit": "medium"
          },
          {
            "id": "rm-tomato",
            "name": "Pureed ripe tomatoes",
            "qty": 200,
            "unit": "g"
          },
          {
            "id": "rm-ginger",
            "name": "Ginger-garlic paste",
            "qty": 1,
            "unit": "tbsp"
          },
          {
            "id": "rm-spices",
            "name": "Coriander, Kashmiri chilli & garam masala",
            "qty": 2.5,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "rm-kasuri",
            "name": "Kasuri methi & fresh coriander",
            "qty": 1,
            "unit": "tbsp"
          },
          {
            "id": "rm-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Brown Onions Deeply",
        "instruction": "Heat ghee/oil in a kadai. Add jeera and finely chopped onions; sauté for 6 minutes until golden-brown.",
        "timerSeconds": 360,
        "visualTag": "fry",
        "image": "./images/actions/tadka.jpg"
      },
      {
        "title": "Bhuno Tomato-Spice Masala",
        "instruction": "Add ginger-garlic paste for 1 minute, then tomato puree, coriander powder, chilli powder, and salt. Cook for 5 minutes until thick and glossy.",
        "timerSeconds": 300,
        "visualTag": "blend",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Simmer Rajma Until Creamy",
        "instruction": "Add boiled rajma along with its cooking water. Mash a few beans against the pot side for creamy thickness and simmer on low for 10 minutes. Finish with garam masala, kasuri methi, and coriander!",
        "timerSeconds": 600,
        "tip": "Serve piping hot over steamed jeera rice with sliced onion rings.",
        "visualTag": "boil",
        "image": "./images/rajma-masala.jpg"
      }
    ],
    "image": "./images/rajma-masala.jpg"
  },
  {
    "id": "kadhai-paneer",
    "title": "Kadhai Paneer",
    "category": "North Indian",
    "isVeg": true,
    "prepTime": 25,
    "difficulty": "Medium",
    "emoji": "🥘",
    "tagline": "Smoky dhaba-style paneer & crisp bell peppers tossed in freshly pounded kadhai masala.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use Kashmiri chilli and fewer black peppercorns in the kadhai masala.",
      "medium": "Classic smoky dhaba balance of roasted coriander seeds and dried chillies.",
      "spicy": "Add 2 slit green chillies and extra crushed red chillies."
    },
    "ingredientGroups": [
      {
        "groupName": "Paneer & Peppers",
        "items": [
          {
            "id": "kp-paneer",
            "name": "Paneer cubes",
            "qty": 200,
            "unit": "g"
          },
          {
            "id": "kp-peppers",
            "name": "Cubed capsicum & onion petals",
            "qty": 120,
            "unit": "g"
          },
          {
            "id": "kp-oil",
            "name": "Oil + butter",
            "qty": 2,
            "unit": "tbsp"
          }
        ]
      },
      {
        "groupName": "Kadhai Masala & Gravy",
        "items": [
          {
            "id": "kp-kadhai",
            "name": "Coarsely crushed coriander seeds + jeera + red chilli",
            "qty": 2,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "kp-onion",
            "name": "Finely chopped onion",
            "qty": 1,
            "unit": "medium"
          },
          {
            "id": "kp-tomato",
            "name": "Finely chopped or pureed tomatoes",
            "qty": 180,
            "unit": "g"
          },
          {
            "id": "kp-ginger",
            "name": "Ginger-garlic paste + ginger juliennes",
            "qty": 1,
            "unit": "tbsp"
          },
          {
            "id": "kp-kasuri",
            "name": "Kasuri methi & garam masala",
            "qty": 1,
            "unit": "tsp"
          },
          {
            "id": "kp-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Sear Paneer & Crunchy Peppers",
        "instruction": "In 1 tsp oil, stir-fry cubed capsicum, onion petals, and paneer cubes on high heat for 2 minutes until lightly blistered. Set aside.",
        "timerSeconds": 120,
        "visualTag": "fry",
        "image": "./images/actions/pan-fry.jpg"
      },
      {
        "title": "Cook Onion-Tomato Kadhai Base",
        "instruction": "In remaining oil-butter, sauté chopped onion and ginger-garlic for 3 minutes. Add tomatoes, crushed kadhai masala, and salt; cook for 5 minutes until oil separates.",
        "timerSeconds": 300,
        "visualTag": "fry",
        "image": "./images/actions/chopping.jpg"
      },
      {
        "title": "Toss Paneer & Finish",
        "instruction": "Add 1/4 cup warm water, seared paneer, peppers, garam masala, and crushed kasuri methi. Toss for 2 minutes and garnish with ginger juliennes!",
        "timerSeconds": 120,
        "visualTag": "fry",
        "image": "./images/kadhai-paneer.jpg"
      }
    ],
    "image": "./images/kadhai-paneer.jpg"
  },
  {
    "id": "aloo-gobhi",
    "title": "Aloo Gobhi",
    "category": "North Indian",
    "isVeg": true,
    "prepTime": 25,
    "difficulty": "Easy",
    "emoji": "🥦",
    "tagline": "Homestyle dry-roasted cauliflower florets and golden potatoes with turmeric & ginger.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use mild Kashmiri chilli and amchur for gentle tang.",
      "medium": "Classic Punjabi style with ginger juliennes, jeera, and coriander.",
      "spicy": "Add 2 slit green chillies and 1/2 tsp extra red chilli powder."
    },
    "ingredientGroups": [
      {
        "groupName": "Veggies",
        "items": [
          {
            "id": "ag-gobhi",
            "name": "Cauliflower florets (gobhi)",
            "qty": 250,
            "unit": "g"
          },
          {
            "id": "ag-potato",
            "name": "Cubed potatoes",
            "qty": 150,
            "unit": "g"
          },
          {
            "id": "ag-oil",
            "name": "Mustard or cooking oil",
            "qty": 2.5,
            "unit": "tbsp"
          }
        ]
      },
      {
        "groupName": "Spices",
        "items": [
          {
            "id": "ag-jeera",
            "name": "Cumin seeds (jeera) & hing",
            "qty": 1,
            "unit": "tsp"
          },
          {
            "id": "ag-ginger",
            "name": "Grated ginger & green chilli",
            "qty": 1.5,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "ag-tomato",
            "name": "Chopped tomato",
            "qty": 1,
            "unit": "medium"
          },
          {
            "id": "ag-spices",
            "name": "Turmeric, coriander, chilli & amchur",
            "qty": 2,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "ag-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Temper & Sear Potatoes + Gobhi",
        "instruction": "Heat oil in a heavy kadai. Crackle jeera, hing, ginger, and green chilli. Add cubed potatoes and gobhi florets; sauté on medium for 4 minutes until edges turn golden.",
        "timerSeconds": 240,
        "visualTag": "fry",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Steam-Cook with Spices",
        "instruction": "Add turmeric, coriander powder, chilli powder, chopped tomato, and salt. Cover with a tight lid and cook on low for 10 minutes, tossing twice, until tender without adding water.",
        "timerSeconds": 600,
        "tip": "Sprinkle amchur and garam masala at the very end for bright flavor.",
        "visualTag": "steam",
        "image": "./images/aloo-gobhi.jpg"
      }
    ],
    "image": "./images/aloo-gobhi.jpg"
  },
  {
    "id": "jeera-rice",
    "title": "Jeera Rice",
    "category": "North Indian",
    "isVeg": true,
    "prepTime": 20,
    "difficulty": "Easy",
    "emoji": "🍚",
    "tagline": "Fluffy, fragrant basmati rice tempered in pure ghee with roasted cumin and bay leaf.",
    "baseServings": 2,
    "hasSpiceToggle": false,
    "ingredientGroups": [
      {
        "groupName": "Rice & Tempering",
        "items": [
          {
            "id": "jr-rice",
            "name": "Aged basmati rice (soaked 20 mins)",
            "qty": 180,
            "unit": "g"
          },
          {
            "id": "jr-water",
            "name": "Hot water",
            "qty": 320,
            "unit": "ml"
          },
          {
            "id": "jr-ghee",
            "name": "Pure ghee",
            "qty": 1.5,
            "unit": "tbsp"
          },
          {
            "id": "jr-jeera",
            "name": "Cumin seeds (jeera)",
            "qty": 1.5,
            "unit": "tsp"
          },
          {
            "id": "jr-whole",
            "name": "Bay leaf, 2 cloves & 1 green cardamom",
            "qty": 1,
            "unit": "set"
          },
          {
            "id": "jr-coriander",
            "name": "Freshly chopped coriander",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "jr-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Crackle Jeera in Ghee",
        "instruction": "Heat ghee in a heavy pot. Add bay leaf, cloves, cardamom, and jeera; let cumin splutter and turn aromatic (don’t burn).",
        "visualTag": "fry",
        "image": "./images/actions/tadka.jpg"
      },
      {
        "title": "Sauté Soaked Rice Gently",
        "instruction": "Drain soaked basmati rice and gently sauté in the ghee for 1 minute so every grain is coated.",
        "timerSeconds": 60,
        "visualTag": "fry",
        "image": "./images/actions/shaping-patty.jpg"
      },
      {
        "title": "Simmer Covered Until Fluffy",
        "instruction": "Pour in hot water and salt, bring to a boil, cover tightly, and cook on the lowest flame for 10 minutes. Rest 5 minutes, fluff with a fork, and garnish with coriander!",
        "timerSeconds": 600,
        "visualTag": "boil",
        "image": "./images/jeera-rice.jpg"
      }
    ],
    "image": "./images/jeera-rice.jpg"
  },
  {
    "id": "home-style-butter-chicken",
    "title": "Butter Chicken (Home Style)",
    "category": "North Indian",
    "isVeg": false,
    "prepTime": 40,
    "difficulty": "Medium",
    "emoji": "🍗",
    "tagline": "Succulent tandoori-spiced chicken simmered in velvety tomato-butter makhani gravy.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Classic sweet-creamy makhani with Kashmiri chilli and honey.",
      "medium": "Balanced smoky paprika/chilli, ginger, and kasuri methi.",
      "spicy": "Add 1 tsp extra red chilli powder to both marinade and gravy."
    },
    "ingredientGroups": [
      {
        "groupName": "Chicken Marinade",
        "items": [
          {
            "id": "hbc-chicken",
            "name": "Boneless chicken thigh/breast cubes",
            "qty": 300,
            "unit": "g"
          },
          {
            "id": "hbc-curd",
            "name": "Hung curd (dahi) + lemon juice",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "hbc-spices",
            "name": "Ginger-garlic, Kashmiri chilli & garam masala",
            "qty": 2,
            "unit": "tsp",
            "spiceSensitive": true
          }
        ]
      },
      {
        "groupName": "Makhani Gravy",
        "items": [
          {
            "id": "hbc-tomato",
            "name": "Ripe tomatoes (roughly chopped)",
            "qty": 250,
            "unit": "g"
          },
          {
            "id": "hbc-cashew",
            "name": "Cashews (kaju)",
            "qty": 10,
            "unit": "pcs"
          },
          {
            "id": "hbc-butter",
            "name": "Butter",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "hbc-cream",
            "name": "Fresh cream (or malai)",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "hbc-kasuri",
            "name": "Crushed kasuri methi + 1 tsp honey/sugar",
            "qty": 1,
            "unit": "tbsp"
          },
          {
            "id": "hbc-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Marinate & Pan-Sear Chicken",
        "instruction": "Coat chicken cubes with curd, lemon juice, spices, and salt. Sear in 1 tbsp butter on medium-high for 5 minutes until lightly charred and cooked through. Set aside.",
        "timerSeconds": 300,
        "visualTag": "mix",
        "image": "./images/actions/marinate.jpg"
      },
      {
        "title": "Simmer & Blend Makhani Base",
        "instruction": "In the same pan, simmer tomatoes, cashews, 1 tbsp butter, and 1/2 cup water for 6 minutes until soft. Cool slightly and blend into a silky puree.",
        "timerSeconds": 360,
        "visualTag": "blend",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Simmer Chicken in Butter Gravy",
        "instruction": "Melt remaining butter, pour in tomato puree, seared chicken, honey, crushed kasuri methi, and salt. Simmer for 4 minutes, swirl in fresh cream, and serve with naan!",
        "timerSeconds": 240,
        "visualTag": "blend",
        "image": "./images/home-style-butter-chicken.jpg"
      }
    ],
    "image": "./images/home-style-butter-chicken.jpg"
  },
  {
    "id": "high-protein-besan-chilla",
    "title": "High-Protein Besan Chilla (Paneer Stuffed)",
    "category": "High-Protein",
    "isVeg": true,
    "prepTime": 18,
    "difficulty": "Easy",
    "emoji": "🥙",
    "tagline": "Savory protein-packed chickpea flour crepes stuffed with spiced paneer & herbs.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Skip green chilli and season with ajwain and black pepper.",
      "medium": "Classic style with green chilli, ginger, and chaat masala.",
      "spicy": "Add extra green chillies and red chilli flakes to the paneer stuffing."
    },
    "ingredientGroups": [
      {
        "groupName": "Besan Batter",
        "items": [
          {
            "id": "hpbc-besan",
            "name": "Chickpea flour (besan)",
            "qty": 120,
            "unit": "g"
          },
          {
            "id": "hpbc-water",
            "name": "Water",
            "qty": 160,
            "unit": "ml"
          },
          {
            "id": "hpbc-ajwain",
            "name": "Ajwain, turmeric & chopped coriander",
            "qty": 1.5,
            "unit": "tsp"
          },
          {
            "id": "hpbc-oil",
            "name": "Oil/ghee for cooking",
            "qty": 1,
            "unit": "tbsp"
          }
        ]
      },
      {
        "groupName": "Paneer Stuffing",
        "items": [
          {
            "id": "hpbc-paneer",
            "name": "Crumbled low-fat paneer",
            "qty": 150,
            "unit": "g"
          },
          {
            "id": "hpbc-onion",
            "name": "Finely chopped onion, tomato & green chilli",
            "qty": 4,
            "unit": "tbsp",
            "spiceSensitive": true
          },
          {
            "id": "hpbc-chaat",
            "name": "Chaat masala & black pepper",
            "qty": 1,
            "unit": "tsp"
          },
          {
            "id": "hpbc-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Whisk Smooth Besan Batter",
        "instruction": "Whisk besan, ajwain, turmeric, coriander, salt, and water into a smooth, lump-free pouring batter. Rest 5 minutes.",
        "timerSeconds": 300,
        "visualTag": "mix",
        "image": "./images/actions/boil-simmer.jpg"
      },
      {
        "title": "Mix Paneer Filling",
        "instruction": "Toss crumbled paneer with finely chopped onion, tomato, green chilli, chaat masala, black pepper, and a pinch of salt.",
        "visualTag": "mix",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Cook & Stuff Chillas",
        "instruction": "Spread a ladle of batter onto a lightly greased hot tawa. Cook for 2 minutes until golden underneath, flip, cook 1 minute, add paneer stuffing, fold in half, and serve with green chutney!",
        "timerSeconds": 180,
        "visualTag": "mix",
        "image": "./images/high-protein-besan-chilla.jpg"
      }
    ],
    "image": "./images/high-protein-besan-chilla.jpg"
  },
  {
    "id": "boiled-egg-sprouts-salad",
    "title": "Boiled Egg & Sprouts Salad Bowl",
    "category": "High-Protein",
    "isVeg": false,
    "prepTime": 12,
    "difficulty": "Easy",
    "emoji": "🥗",
    "tagline": "Crunchy moong sprouts, protein-rich boiled eggs, and zesty lemon-chaat dressing.",
    "baseServings": 1,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Season with lemon juice, black salt, and mild black pepper.",
      "medium": "Classic Indian chaat-style dressing with roasted jeera & black pepper.",
      "spicy": "Add finely chopped green chilli and extra red chilli flakes."
    },
    "ingredientGroups": [
      {
        "groupName": "Protein & Crunch",
        "items": [
          {
            "id": "bes-eggs",
            "name": "Hard-boiled eggs (quartered)",
            "qty": 3,
            "unit": "pcs"
          },
          {
            "id": "bes-sprouts",
            "name": "Steamed or raw moong sprouts",
            "qty": 100,
            "unit": "g"
          },
          {
            "id": "bes-veggies",
            "name": "Diced cucumber, onion & tomato",
            "qty": 100,
            "unit": "g"
          }
        ]
      },
      {
        "groupName": "Zesty Dressing",
        "items": [
          {
            "id": "bes-lemon",
            "name": "Fresh lemon juice",
            "qty": 1.5,
            "unit": "tbsp"
          },
          {
            "id": "bes-spices",
            "name": "Roasted jeera, chaat masala & black pepper",
            "qty": 1,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "bes-coriander",
            "name": "Fresh coriander leaves",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "bes-salt",
            "name": "Black salt (kala namak)",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Steam Sprouts Briefly (Optional)",
        "instruction": "For easier digestion, microwave or steam moong sprouts for 2 minutes with a splash of water, then cool slightly.",
        "timerSeconds": 120,
        "visualTag": "steam",
        "image": "./images/actions/steam.jpg"
      },
      {
        "title": "Toss Bowl & Serve Fresh",
        "instruction": "In a bowl, toss sprouts, diced cucumber, onion, tomato, lemon juice, chaat masala, jeera powder, pepper, black salt, and coriander. Top with quartered boiled eggs and enjoy!",
        "visualTag": "boil",
        "image": "./images/boiled-egg-sprouts-salad.jpg"
      }
    ],
    "image": "./images/boiled-egg-sprouts-salad.jpg"
  },
  {
    "id": "grilled-tikka-protein-wrap",
    "title": "Grilled Chicken / Paneer Tikka Wrap",
    "category": "High-Protein",
    "isVeg": false,
    "prepTime": 22,
    "difficulty": "Medium",
    "emoji": "🌯",
    "tagline": "Charred tandoori chicken or paneer rolled in whole-wheat roti with crunchy slaw & mint curd.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use Kashmiri chilli and mild chaat masala in the tikka marinade.",
      "medium": "Classic smoky tandoori spice with ginger-garlic and mint curd.",
      "spicy": "Add extra red chilli powder and sliced green chillies inside the wrap."
    },
    "ingredientGroups": [
      {
        "groupName": "Tikka Filling",
        "items": [
          {
            "id": "gtw-protein",
            "name": "Chicken breast strips or paneer cubes",
            "qty": 250,
            "unit": "g"
          },
          {
            "id": "gtw-curd",
            "name": "Thick curd (dahi) + lemon juice",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "gtw-spices",
            "name": "Ginger-garlic, tandoori/garam masala & chilli",
            "qty": 2,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "gtw-oil",
            "name": "Olive oil or ghee (for searing)",
            "qty": 1,
            "unit": "tbsp"
          }
        ]
      },
      {
        "groupName": "Wrap & Mint Curd",
        "items": [
          {
            "id": "gtw-roti",
            "name": "Whole wheat rotis or tortillas",
            "qty": 2,
            "unit": "pcs"
          },
          {
            "id": "gtw-slaw",
            "name": "Shredded cabbage, onion rings & capsicum",
            "qty": 80,
            "unit": "g"
          },
          {
            "id": "gtw-mint",
            "name": "Mint chutney mixed with 2 tbsp curd",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "gtw-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Marinate & Grill Tikka",
        "instruction": "Toss chicken strips or paneer with curd, lemon juice, ginger-garlic, tandoori spices, and salt. Sear on a hot grill pan with oil for 5 minutes until charred and cooked through.",
        "timerSeconds": 300,
        "visualTag": "mix",
        "image": "./images/actions/marinate.jpg"
      },
      {
        "title": "Warm Rotis & Assemble",
        "instruction": "Warm whole-wheat rotis on the tawa for 30 seconds. Spread mint-curd sauce, layer crunchy slaw and hot tikka pieces, roll tightly, and toast seam-side down for 1 minute!",
        "timerSeconds": 60,
        "visualTag": "grill",
        "image": "./images/grilled-tikka-protein-wrap.jpg"
      }
    ],
    "image": "./images/grilled-tikka-protein-wrap.jpg"
  },
  {
    "id": "oats-peanut-butter-smoothie",
    "title": "Oats & Peanut Butter Protein Smoothie",
    "category": "High-Protein",
    "isVeg": true,
    "prepTime": 5,
    "difficulty": "Easy",
    "emoji": "🥤",
    "tagline": "Creamy, sustained-energy post-workout shake with rolled oats, banana, and peanut butter.",
    "baseServings": 1,
    "hasSpiceToggle": false,
    "ingredientGroups": [
      {
        "groupName": "Smoothie Blend",
        "items": [
          {
            "id": "opb-oats",
            "name": "Rolled or instant oats",
            "qty": 35,
            "unit": "g"
          },
          {
            "id": "opb-pb",
            "name": "Unsweetened peanut butter",
            "qty": 2,
            "unit": "tbsp"
          },
          {
            "id": "opb-banana",
            "name": "Ripe banana (frozen or fresh)",
            "qty": 1,
            "unit": "medium"
          },
          {
            "id": "opb-milk",
            "name": "Chilled milk (or soy/almond milk)",
            "qty": 250,
            "unit": "ml"
          },
          {
            "id": "opb-cocoa",
            "name": "Cocoa powder or cinnamon (optional)",
            "qty": 1,
            "unit": "tsp"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Pulse Oats Fine First",
        "instruction": "Add dry oats to the blender and pulse for 10 seconds into a fine powder so the smoothie blends silky-smooth.",
        "visualTag": "blend",
        "image": "./images/actions/blend.jpg"
      },
      {
        "title": "Blend All Ingredients",
        "instruction": "Add banana, peanut butter, chilled milk, cocoa/cinnamon, and a few ice cubes. Blend on high for 40 seconds until thick and creamy!",
        "timerSeconds": 40,
        "visualTag": "blend",
        "image": "./images/oats-peanut-butter-smoothie.jpg"
      }
    ],
    "image": "./images/oats-peanut-butter-smoothie.jpg"
  },
  {
    "id": "balanced-moong-dal-khichdi",
    "title": "Moong Dal Khichdi (Light & Balanced)",
    "category": "High-Protein",
    "isVeg": true,
    "prepTime": 25,
    "difficulty": "Easy",
    "emoji": "🍲",
    "tagline": "Gentle, gut-friendly one-pot protein meal of yellow moong dal, rice, and veggies.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Soothing jeera-hing-ginger flavor without chillies.",
      "medium": "Balanced home style with 1 slit green chilli and black pepper.",
      "spicy": "Finish with a sizzling garlic-red-chilli ghee tadka on top."
    },
    "ingredientGroups": [
      {
        "groupName": "Dal, Rice & Veggies",
        "items": [
          {
            "id": "mdk-dal",
            "name": "Yellow moong dal (rinsed)",
            "qty": 100,
            "unit": "g"
          },
          {
            "id": "mdk-rice",
            "name": "Rice (rinsed)",
            "qty": 80,
            "unit": "g"
          },
          {
            "id": "mdk-veggies",
            "name": "Diced carrot, peas & spinach",
            "qty": 100,
            "unit": "g"
          },
          {
            "id": "mdk-water",
            "name": "Water",
            "qty": 600,
            "unit": "ml"
          }
        ]
      },
      {
        "groupName": "Tempering",
        "items": [
          {
            "id": "mdk-ghee",
            "name": "Pure ghee",
            "qty": 1.5,
            "unit": "tbsp"
          },
          {
            "id": "mdk-jeera",
            "name": "Cumin seeds (jeera), hing & grated ginger",
            "qty": 1.5,
            "unit": "tsp"
          },
          {
            "id": "mdk-turmeric",
            "name": "Turmeric & black pepper",
            "qty": 0.75,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "mdk-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Temper Spices in Ghee",
        "instruction": "Heat ghee in a pressure cooker. Crackle jeera, hing, and grated ginger for 30 seconds.",
        "visualTag": "boil",
        "image": "./images/actions/shaping-patty.jpg"
      },
      {
        "title": "Sauté Dal, Rice & Veggies",
        "instruction": "Add rinsed moong dal, rice, diced veggies, turmeric, black pepper, and salt; stir gently for 1 minute.",
        "timerSeconds": 60,
        "visualTag": "fry",
        "image": "./images/actions/pan-fry.jpg"
      },
      {
        "title": "Pressure Cook Until Soft & Creamy",
        "instruction": "Pour in water, close lid, and pressure cook for 3 whistles (about 10 minutes). Let pressure release naturally and serve warm with curd!",
        "timerSeconds": 600,
        "visualTag": "boil",
        "image": "./images/balanced-moong-dal-khichdi.jpg"
      }
    ],
    "image": "./images/balanced-moong-dal-khichdi.jpg"
  },
  {
    "id": "df-steamed-momos-chutney",
    "title": "Steamed Momos (Veg / Paneer) + Quick Red Chutney",
    "category": "Delivery Fast",
    "isVeg": true,
    "prepTime": 12,
    "difficulty": "Easy",
    "emoji": "🥟",
    "tagline": "Juicy steamed veg or paneer momos paired with fiery 3-minute street-style red garlic chutney.",
    "baseServings": 1,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use Kashmiri red chilli paste in the chutney and mild garlic.",
      "medium": "Classic Tibetan-street balance of spicy red garlic chutney & mayo.",
      "spicy": "Double the red chilli garlic chutney and sprinkle peri-peri chaat masala on top."
    },
    "packingTip": "Line a ventilated food box with butter paper so steam escapes without making momos soggy; pack red chutney & mayo in sealed 30 ml dip cups.",
    "ingredientGroups": [
      {
        "groupName": "Momos (Fast Prep)",
        "items": [
          {
            "id": "dsm-momos",
            "name": "Ready/frozen veg or paneer momos (pre-shaped)",
            "qty": 7,
            "unit": "pcs"
          },
          {
            "id": "dsm-oil",
            "name": "Oil for brushing steamer plate",
            "qty": 0.5,
            "unit": "tsp"
          }
        ]
      },
      {
        "groupName": "Quick Red Chutney & Dip",
        "items": [
          {
            "id": "dsm-chilli",
            "name": "Soaked red chillies + tomato puree",
            "qty": 3,
            "unit": "tbsp",
            "spiceSensitive": true
          },
          {
            "id": "dsm-garlic",
            "name": "Minced garlic & ginger",
            "qty": 1,
            "unit": "tbsp"
          },
          {
            "id": "dsm-vinegar",
            "name": "Vinegar + soy sauce + pinch of sugar",
            "qty": 1,
            "unit": "tsp"
          },
          {
            "id": "dsm-mayo",
            "name": "Eggless mayonnaise (side dip)",
            "qty": 1.5,
            "unit": "tbsp"
          },
          {
            "id": "dsm-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Steam Momos on High",
        "instruction": "Bring water to a rolling boil in a steamer. Brush the perforated plate with oil, space out frozen/prepped momos, and steam covered for 8 minutes until wrappers turn glossy and translucent.",
        "timerSeconds": 480,
        "tip": "Keep 1 cm gap between momos so they don’t stick together during steaming.",
        "visualTag": "steam",
        "image": "./images/actions/shaping-patty.jpg"
      },
      {
        "title": "Simmer 3-Min Red Garlic Chutney",
        "instruction": "While momos steam, blend soaked red chillies, tomato puree, and garlic. Simmer in 1 tsp oil with vinegar, soy sauce, sugar, and salt for 3 minutes until glossy.",
        "timerSeconds": 180,
        "visualTag": "blend",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Pack Hot & Dispatch",
        "instruction": "Transfer hot steamed momos into a butter-paper-lined ventilated box, sprinkle a pinch of chaat masala if desired, and pack red chutney & mayo in sealed dip cups.",
        "visualTag": "pack",
        "image": "./images/df-steamed-momos-chutney.jpg"
      }
    ],
    "image": "./images/df-steamed-momos-chutney.jpg"
  },
  {
    "id": "df-kurkure-fried-momos",
    "title": "Kurkure / Crispy Fried Momos",
    "category": "Delivery Fast",
    "isVeg": true,
    "prepTime": 15,
    "difficulty": "Easy",
    "emoji": "🥟",
    "tagline": "Shatteringly crunchy cornflake-crusted fried momos tossed in zesty chaat-peri seasoning.",
    "baseServings": 1,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Coat in light cornflakes & season with mild oregano + chaat masala.",
      "medium": "Classic Delhi-style crunch with spicy red chutney & peri-peri dust.",
      "spicy": "Add extra red chilli powder to the slurry and double peri-peri seasoning."
    },
    "packingTip": "Use a perforated/ventilated kraft box (never airtight plastic) so condensation doesn’t soften the crispy crust during transit.",
    "ingredientGroups": [
      {
        "groupName": "Momos & Crunch Coat",
        "items": [
          {
            "id": "dkm-momos",
            "name": "Pre-steamed or frozen veg/paneer momos",
            "qty": 7,
            "unit": "pcs"
          },
          {
            "id": "dkm-slurry",
            "name": "Maida + cornflour (for thin batter)",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "dkm-cornflakes",
            "name": "Crushed unsweetened cornflakes (or panko)",
            "qty": 50,
            "unit": "g"
          },
          {
            "id": "dkm-oil",
            "name": "Oil for deep frying",
            "qty": 200,
            "unit": "ml"
          }
        ]
      },
      {
        "groupName": "Seasoning & Dips",
        "items": [
          {
            "id": "dkm-spice",
            "name": "Peri-peri / chaat masala",
            "qty": 1,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "dkm-chutney",
            "name": "Spicy momo red chutney + mayo",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "dkm-salt",
            "name": "Salt",
            "qty": null,
            "unit": "to taste"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Dip in Slurry & Roll in Cornflakes",
        "instruction": "Whisk maida, cornflour, salt, and water into a thin flowing slurry. Dip each momo in slurry, then press firmly into crushed cornflakes for an even crunchy coat.",
        "visualTag": "mix",
        "image": "./images/actions/shaping-patty.jpg"
      },
      {
        "title": "Deep-Fry Until Golden & Kurkure",
        "instruction": "Fry coated momos in medium-hot oil for 4 minutes, turning once, until deep golden and super crispy. Drain on a wire rack for 30 seconds.",
        "timerSeconds": 240,
        "visualTag": "fry",
        "image": "./images/actions/flip-crispy.jpg"
      },
      {
        "title": "Dust Seasoning & Pack Crisp",
        "instruction": "Dust piping hot momos with peri-peri / chaat masala and pack immediately in a ventilated box with sealed chutney & mayo cups.",
        "visualTag": "pack",
        "image": "./images/df-kurkure-fried-momos.jpg"
      }
    ],
    "image": "./images/df-kurkure-fried-momos.jpg"
  },
  {
    "id": "df-loaded-kulhad-pizza",
    "title": "Loaded Mini / Kulhad Pizza",
    "category": "Delivery Fast",
    "isVeg": true,
    "prepTime": 12,
    "difficulty": "Easy",
    "emoji": "🍕",
    "tagline": "Gooey, cheesy tandoori-veggie kulhad pizza loaded with sweet corn, capsicum, and oregano.",
    "baseServings": 1,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use sweet pizza-pasta sauce and oregano only.",
      "medium": "Classic cafe style with tandoori mayo, chilli flakes, and oregano.",
      "spicy": "Add chopped jalapenos and extra red chilli flakes on top."
    },
    "packingTip": "Cover the hot kulhad tightly with a double layer of aluminium foil and place upright in a snug cardboard sleeve or cup holder.",
    "ingredientGroups": [
      {
        "groupName": "Base & Veggies",
        "items": [
          {
            "id": "dkp-bread",
            "name": "Cubed bread or mini pizza base pieces",
            "qty": 2,
            "unit": "slices"
          },
          {
            "id": "dkp-veggies",
            "name": "Diced onion, capsicum, tomato & sweet corn",
            "qty": 80,
            "unit": "g"
          },
          {
            "id": "dkp-paneer",
            "name": "Small paneer cubes (optional)",
            "qty": 30,
            "unit": "g"
          }
        ]
      },
      {
        "groupName": "Sauces & Cheese",
        "items": [
          {
            "id": "dkp-sauce",
            "name": "Pizza-pasta sauce + tandoori mayo",
            "qty": 2.5,
            "unit": "tbsp"
          },
          {
            "id": "dkp-cheese",
            "name": "Grated mozzarella + cheddar blend",
            "qty": 60,
            "unit": "g"
          },
          {
            "id": "dkp-herbs",
            "name": "Oregano & red chilli flakes",
            "qty": 1,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "dkp-butter",
            "name": "Melted butter",
            "qty": 1,
            "unit": "tsp"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Toss Bread Cubes & Veggies in Sauce",
        "instruction": "In a bowl, toss toasted bread/pizza base cubes, diced veggies, paneer, pizza sauce, tandoori mayo, and half the cheese.",
        "visualTag": "grill",
        "image": "./images/actions/toasting-bread.jpg"
      },
      {
        "title": "Layer into Kulhad with Extra Cheese",
        "instruction": "Spoon the saucy mix into a food-safe kulhad or oven-safe bowl. Top generously with remaining mozzarella cheese, oregano, and chilli flakes.",
        "visualTag": "mix",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Bake / Air-Fry Until Bubbly",
        "instruction": "Bake in a preheated oven/air-fryer at 190°C (or cover in a heavy kadai) for 6 minutes until cheese melts and bubbles golden. Drizzle melted butter and pack!",
        "timerSeconds": 360,
        "visualTag": "pack",
        "image": "./images/df-loaded-kulhad-pizza.jpg"
      }
    ],
    "image": "./images/df-loaded-kulhad-pizza.jpg"
  },
  {
    "id": "df-crispy-tawa-bread-pizza",
    "title": "Crispy Tawa Bread Pizza",
    "category": "Delivery Fast",
    "isVeg": true,
    "prepTime": 10,
    "difficulty": "Easy",
    "emoji": "🍕",
    "tagline": "Zero-oven, super-crisp buttered bread pizza with melty mozzarella and crunchy veggies.",
    "baseServings": 2,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Stick to sweet pizza sauce and oregano.",
      "medium": "Classic balance of oregano and 1/2 tsp chilli flakes.",
      "spicy": "Double chilli flakes and add finely chopped green chilli."
    },
    "packingTip": "Place a small parchment square between stacked slices or pack flat in a shallow pizza box lined with butter paper.",
    "ingredientGroups": [
      {
        "groupName": "Bread & Toppings",
        "items": [
          {
            "id": "dtb-bread",
            "name": "Thick sandwich bread slices",
            "qty": 4,
            "unit": "slices"
          },
          {
            "id": "dtb-butter",
            "name": "Salted butter",
            "qty": 1.5,
            "unit": "tbsp"
          },
          {
            "id": "dtb-veggies",
            "name": "Finely chopped onion, capsicum, tomato & corn",
            "qty": 100,
            "unit": "g"
          }
        ]
      },
      {
        "groupName": "Sauce & Cheese",
        "items": [
          {
            "id": "dtb-sauce",
            "name": "Pizza sauce (or ketchup + garlic)",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "dtb-cheese",
            "name": "Grated mozzarella cheese",
            "qty": 80,
            "unit": "g"
          },
          {
            "id": "dtb-herbs",
            "name": "Oregano & chilli flakes",
            "qty": 1,
            "unit": "tsp",
            "spiceSensitive": true
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Pre-Toast One Side Crisp",
        "instruction": "Lightly butter one side of the bread slices and toast butter-side down on a tawa for 1 minute until crisp. Flip off heat.",
        "timerSeconds": 60,
        "visualTag": "grill",
        "image": "./images/actions/flip-crispy.jpg"
      },
      {
        "title": "Spread Sauce, Veggies & Cheese",
        "instruction": "Spread pizza sauce on the toasted side, scatter chopped veggies and corn, and top with mozzarella, oregano, and chilli flakes.",
        "visualTag": "grill",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Cover & Melt on Low Tawa",
        "instruction": "Butter the tawa lightly, place topped bread slices on lowest heat, cover with a domed lid, and cook for 4 minutes until bottom is golden crisp and cheese is melty.",
        "timerSeconds": 240,
        "visualTag": "grill",
        "image": "./images/df-crispy-tawa-bread-pizza.jpg"
      }
    ],
    "image": "./images/df-crispy-tawa-bread-pizza.jpg"
  },
  {
    "id": "df-street-egg-bread-omelette",
    "title": "Street-Style Egg Bread Omelette",
    "category": "Delivery Fast",
    "isVeg": false,
    "prepTime": 8,
    "difficulty": "Easy",
    "emoji": "🍳",
    "tagline": "8-minute high-turnover Mumbai/Delhi street-style masala egg omelette folded with toasted bread.",
    "baseServings": 1,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Skip green chilli and season with black pepper & salt.",
      "medium": "Classic thela style with chopped onion, green chilli, coriander & chaat masala.",
      "spicy": "Add extra green chilli and a drizzle of spicy green chutney inside."
    },
    "packingTip": "Wrap tightly in butter paper followed by aluminium foil, then slice diagonally so it stays piping hot and neat to eat.",
    "ingredientGroups": [
      {
        "groupName": "Omelette",
        "items": [
          {
            "id": "deb-eggs",
            "name": "Large eggs",
            "qty": 2,
            "unit": "pcs"
          },
          {
            "id": "deb-onion",
            "name": "Finely chopped onion & coriander",
            "qty": 3,
            "unit": "tbsp"
          },
          {
            "id": "deb-chilli",
            "name": "Chopped green chilli & chaat masala",
            "qty": 1,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "deb-salt",
            "name": "Salt & black pepper",
            "qty": null,
            "unit": "to taste"
          }
        ]
      },
      {
        "groupName": "Bread & Butter",
        "items": [
          {
            "id": "deb-bread",
            "name": "Bread slices",
            "qty": 2,
            "unit": "slices"
          },
          {
            "id": "deb-butter",
            "name": "Butter",
            "qty": 1,
            "unit": "tbsp"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Whisk Frothy Masala Eggs",
        "instruction": "Beat eggs briskly with chopped onion, coriander, green chilli, chaat masala, pepper, and salt.",
        "visualTag": "mix",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Pour, Dip Bread & Fold",
        "instruction": "Melt butter on a hot tawa, pour in beaten eggs, immediately dip both bread slices onto the wet surface, flip them onto the omelette, and cook for 2 minutes. Flip whole, fold edges, and toast 1 minute until golden.",
        "timerSeconds": 180,
        "visualTag": "grill",
        "image": "./images/df-street-egg-bread-omelette.jpg"
      }
    ],
    "image": "./images/df-street-egg-bread-omelette.jpg"
  },
  {
    "id": "df-paneer-egg-kathi-roll",
    "title": "Paneer / Egg Kathi Roll",
    "category": "Delivery Fast",
    "isVeg": false,
    "prepTime": 12,
    "difficulty": "Easy",
    "emoji": "🌯",
    "tagline": "Flaky paratha layered with masala egg (skip egg for pure veg) and smoky spiced paneer.",
    "baseServings": 1,
    "hasSpiceToggle": true,
    "spiceNotes": {
      "mild": "Use mild Kashmiri chilli in the paneer and skip green chillies.",
      "medium": "Classic Kolkata street roll with mint chutney, pickled onions & chaat masala.",
      "spicy": "Add extra green chilli-vinegar onions and spicy red garlic sauce."
    },
    "packingTip": "Roll tightly in parchment/butter paper (twist the bottom closed), then wrap in foil so the roll holds shape without leaking.",
    "ingredientGroups": [
      {
        "groupName": "Paratha & Egg Base",
        "items": [
          {
            "id": "dpk-paratha",
            "name": "Ready lachha paratha or tortilla",
            "qty": 1,
            "unit": "pc"
          },
          {
            "id": "dpk-egg",
            "name": "Egg (beaten with pinch of salt — omit for Veg)",
            "qty": 1,
            "unit": "pc"
          },
          {
            "id": "dpk-oil",
            "name": "Oil or ghee",
            "qty": 1,
            "unit": "tbsp"
          }
        ]
      },
      {
        "groupName": "Smoky Paneer Filling",
        "items": [
          {
            "id": "dpk-paneer",
            "name": "Paneer strips",
            "qty": 100,
            "unit": "g"
          },
          {
            "id": "dpk-spices",
            "name": "Ginger-garlic, tandoori masala & chilli",
            "qty": 1.5,
            "unit": "tsp",
            "spiceSensitive": true
          },
          {
            "id": "dpk-onion",
            "name": "Thinly sliced onion rings + capsicum",
            "qty": 4,
            "unit": "tbsp"
          },
          {
            "id": "dpk-chutney",
            "name": "Mint-coriander chutney + tomato ketchup + chaat masala",
            "qty": 2,
            "unit": "tbsp"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Sear Spiced Paneer & Veggies",
        "instruction": "In 1 tsp oil on high heat, toss paneer strips with tandoori masala, ginger-garlic, salt, and capsicum for 3 minutes until lightly charred. Set aside.",
        "timerSeconds": 180,
        "visualTag": "fry",
        "image": "./images/actions/pan-fry.jpg"
      },
      {
        "title": "Crisp Paratha with Egg Layer",
        "instruction": "Cook paratha on a hot tawa for 1 minute. Pour beaten egg onto the tawa, place paratha right over it, press gently, and cook 1 minute until egg sets onto the paratha. (For Veg, skip egg and crisp paratha directly.)",
        "timerSeconds": 120,
        "visualTag": "assemble",
        "image": "./images/actions/shaping-patty.jpg"
      },
      {
        "title": "Assemble & Roll Tightly",
        "instruction": "Place paratha egg-side up, layer seared paneer, raw onion rings, mint chutney, ketchup, and chaat masala. Roll tightly in butter paper + foil!",
        "visualTag": "pack",
        "image": "./images/df-paneer-egg-kathi-roll.jpg"
      }
    ],
    "image": "./images/df-paneer-egg-kathi-roll.jpg"
  },
  {
    "id": "df-no-bake-tiramisu-cup",
    "title": "No-Bake Tiramisu Cup (Make-Ahead)",
    "category": "Delivery Fast",
    "isVeg": true,
    "prepTime": 10,
    "difficulty": "Easy",
    "emoji": "🍨",
    "tagline": "10-minute active assembly (+ chill): espresso-soaked sponge/biscuits layered with velvety cream.",
    "baseServings": 2,
    "hasSpiceToggle": false,
    "packingTip": "Assemble in clear 200 ml PET dessert cups with dome lids; tape the lid edge securely and pack upright with a wooden spoon.",
    "ingredientGroups": [
      {
        "groupName": "Coffee Soak",
        "items": [
          {
            "id": "dtc-coffee",
            "name": "Strong instant coffee powder",
            "qty": 2,
            "unit": "tsp"
          },
          {
            "id": "dtc-water",
            "name": "Warm water",
            "qty": 80,
            "unit": "ml"
          },
          {
            "id": "dtc-biscuits",
            "name": "Ladyfingers or Marie/sponge cake pieces",
            "qty": 8,
            "unit": "pcs"
          }
        ]
      },
      {
        "groupName": "Cream Layer & Dust",
        "items": [
          {
            "id": "dtc-cream",
            "name": "Whipped cream (sweetened, soft peaks)",
            "qty": 150,
            "unit": "g"
          },
          {
            "id": "dtc-cheese",
            "name": "Cream cheese or hung curd (for richness)",
            "qty": 60,
            "unit": "g"
          },
          {
            "id": "dtc-cocoa",
            "name": "Unsweetened cocoa powder (for dusting)",
            "qty": 1,
            "unit": "tbsp"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Brew Quick Coffee Soak",
        "instruction": "Dissolve instant coffee in warm water in a shallow bowl and let it cool slightly.",
        "visualTag": "mix",
        "image": "./images/actions/boil-simmer.jpg"
      },
      {
        "title": "Fold Silky Cream Mix",
        "instruction": "Gently fold cream cheese (or smooth hung curd) into whipped cream until thick and velvety.",
        "visualTag": "mix",
        "image": "./images/actions/mixing-bowl.jpg"
      },
      {
        "title": "Layer Cups, Dust Cocoa & Chill",
        "instruction": "Quickly dip biscuits/sponge in coffee (1 second each so they don’t turn mushy) and layer in cups alternating with cream. Dust generously with cocoa powder and chill at least 30 mins before dispatch!",
        "tip": "Prep cups in batches ahead of rush hour—they stay fresh refrigerated for 48 hours.",
        "visualTag": "pack",
        "image": "./images/df-no-bake-tiramisu-cup.jpg"
      }
    ],
    "image": "./images/df-no-bake-tiramisu-cup.jpg"
  },
  {
    "id": "df-no-bake-cheese-cupcake-jar",
    "title": "No-Bake Cheese Cupcake / Jar",
    "category": "Delivery Fast",
    "isVeg": true,
    "prepTime": 12,
    "difficulty": "Easy",
    "emoji": "🍰",
    "tagline": "12-minute active assembly (+ chill): crunchy buttery biscuit base topped with whipped cheesecake mousse.",
    "baseServings": 2,
    "hasSpiceToggle": false,
    "packingTip": "Use leak-proof 200 ml dessert jars with screw-top or snap lids; tape lid rim and keep chilled until rider pickup.",
    "ingredientGroups": [
      {
        "groupName": "Crunchy Base",
        "items": [
          {
            "id": "dcj-biscuits",
            "name": "Crushed digestive / Lotus Biscoff biscuits",
            "qty": 80,
            "unit": "g"
          },
          {
            "id": "dcj-butter",
            "name": "Melted unsalted butter",
            "qty": 2,
            "unit": "tbsp"
          }
        ]
      },
      {
        "groupName": "No-Bake Cheesecake Layer",
        "items": [
          {
            "id": "dcj-cheese",
            "name": "Softened cream cheese",
            "qty": 120,
            "unit": "g"
          },
          {
            "id": "dcj-cream",
            "name": "Chilled whipped cream",
            "qty": 100,
            "unit": "g"
          },
          {
            "id": "dcj-sugar",
            "name": "Powdered sugar + 1/2 tsp vanilla",
            "qty": 2.5,
            "unit": "tbsp"
          },
          {
            "id": "dcj-compote",
            "name": "Berry compote, Nutella or Biscoff spread (topping)",
            "qty": 2,
            "unit": "tbsp"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Press Buttery Biscuit Base",
        "instruction": "Mix crushed biscuits with melted butter until like wet sand. Press firmly into the bottom of 2 dessert jars/cups.",
        "visualTag": "mix",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Whip Smooth Cheesecake Mousse",
        "instruction": "Beat softened cream cheese with powdered sugar and vanilla until smooth, then fold in chilled whipped cream until light and airy.",
        "timerSeconds": 120,
        "visualTag": "assemble",
        "image": "./images/actions/mixing-bowl.jpg"
      },
      {
        "title": "Pipe, Top & Chill",
        "instruction": "Spoon or pipe cheesecake mousse over the biscuit base, swirl berry compote or melted Nutella on top, and chill at least 30 minutes before packing!",
        "visualTag": "pack",
        "image": "./images/df-no-bake-cheese-cupcake-jar.jpg"
      }
    ],
    "image": "./images/df-no-bake-cheese-cupcake-jar.jpg"
  },
  {
    "id": "df-hot-cafe-coffee",
    "title": "Hot Cafe-Style Coffee",
    "category": "Delivery Fast",
    "isVeg": true,
    "prepTime": 5,
    "difficulty": "Easy",
    "emoji": "☕",
    "tagline": "Rich, velvety frothed hot coffee whipped in 2 minutes and poured with hot milk.",
    "baseServings": 1,
    "hasSpiceToggle": false,
    "packingTip": "Use a double-wall paper cup with a sip-lid, place a small foil/cling-film seal under the lid, and tape the lid edge to prevent spills.",
    "ingredientGroups": [
      {
        "groupName": "Coffee Froth & Milk",
        "items": [
          {
            "id": "dhc-coffee",
            "name": "Instant coffee powder",
            "qty": 2,
            "unit": "tsp"
          },
          {
            "id": "dhc-sugar",
            "name": "Sugar",
            "qty": 2,
            "unit": "tsp"
          },
          {
            "id": "dhc-water",
            "name": "Hot water (for whipping)",
            "qty": 1.5,
            "unit": "tbsp"
          },
          {
            "id": "dhc-milk",
            "name": "Hot steaming full-cream milk",
            "qty": 200,
            "unit": "ml"
          },
          {
            "id": "dhc-cocoa",
            "name": "Cocoa powder (optional dust)",
            "qty": 0.25,
            "unit": "tsp"
          }
        ]
      }
    ],
    "steps": [
      {
        "title": "Whip Thick Coffee Foam",
        "instruction": "In a cup, whisk instant coffee, sugar, and 1.5 tbsp hot water briskly (with a spoon or handheld frother) for 2 minutes until pale caramel-colored and thick.",
        "timerSeconds": 120,
        "visualTag": "mix",
        "image": "./images/actions/chill-fridge.jpg"
      },
      {
        "title": "Pour Hot Milk & Seal Cup",
        "instruction": "Slowly pour steaming hot milk into the whipped coffee, stir gently to create a thick foam top, dust with cocoa, and seal the double-wall cup tightly!",
        "visualTag": "mix",
        "image": "./images/df-hot-cafe-coffee.jpg"
      }
    ],
    "image": "./images/df-hot-cafe-coffee.jpg"
  }
];

/**
 * Common pantry staples for "What's in My Kitchen?" quick-tap matcher.
 */
const PANTRY_STAPLES = [
  { id: 'potato', label: 'Potato', keywords: ['potato'] },
  { id: 'paneer', label: 'Paneer', keywords: ['paneer'] },
  { id: 'eggs', label: 'Eggs', keywords: ['egg'] },
  { id: 'cheese', label: 'Cheese', keywords: ['cheese', 'mozzarella', 'cheddar', 'parmesan'] },
  { id: 'bread', label: 'Bread', keywords: ['bread'] },
  { id: 'buns', label: 'Buns', keywords: ['bun'] },
  { id: 'onion', label: 'Onion', keywords: ['onion'] },
  { id: 'tomato', label: 'Tomato', keywords: ['tomato'] },
  { id: 'maggi', label: 'Maggi', keywords: ['maggi'] },
  { id: 'pasta', label: 'Pasta', keywords: ['penne', 'pasta', 'fusilli'] },
  { id: 'chicken', label: 'Chicken', keywords: ['chicken'] },
  { id: 'milk', label: 'Milk', keywords: ['milk'] },
  { id: 'corn', label: 'Sweet Corn', keywords: ['corn'] },
  { id: 'spinach', label: 'Spinach', keywords: ['spinach'] },
  { id: 'rice', label: 'Rice', keywords: ['rice', 'basmati'] },
  { id: 'dal', label: 'Dal', keywords: ['dal', 'toor', 'moong'] },
  { id: 'poha', label: 'Poha', keywords: ['poha'] },
  { id: 'atta', label: 'Atta / Flour', keywords: ['atta', 'wheat flour', 'maida'] },
  { id: 'coffee', label: 'Coffee', keywords: ['coffee'] },
  { id: 'suji', label: 'Rava / Sooji', keywords: ['suji', 'semolina', 'rava', 'sooji'] },
  { id: 'chole', label: 'Chole', keywords: ['chole', 'chickpea'] },
  { id: 'fruit', label: 'Mango / Banana', keywords: ['mango', 'banana'] },
  { id: 'rajma', label: 'Rajma', keywords: ['rajma', 'kidney bean'] },
  { id: 'besan', label: 'Besan', keywords: ['besan', 'chickpea flour'] },
  { id: 'oats', label: 'Oats', keywords: ['oats'] },
  { id: 'sprouts', label: 'Sprouts', keywords: ['sprout'] },
  { id: 'curd', label: 'Curd / Dahi', keywords: ['curd', 'dahi'] },
  { id: 'moong', label: 'Moong Dal', keywords: ['moong'] },
  { id: 'gobhi', label: 'Gobhi', keywords: ['gobhi', 'cauliflower'] },
  { id: 'pb', label: 'Peanut Butter', keywords: ['peanut butter'] },
  { id: 'momos', label: 'Frozen Momos', keywords: ['momo'] },
  { id: 'pizzabase', label: 'Pizza Base', keywords: ['pizza base', 'kulhad'] },
  { id: 'wrap', label: 'Paratha / Wrap', keywords: ['paratha', 'roti', 'tortilla'] },
  { id: 'cream', label: 'Cream / Cream Cheese', keywords: ['cream', 'whipped'] }
];

/**
 * Smart Indian home-kitchen ingredient substitutes.
 * Matched case-insensitively against ingredient names.
 */
const INGREDIENT_SUBSTITUTES = [
  {
    keywords: ['mayonnaise', 'mayo'],
    substitute: 'Thick Hung Curd (Chakka Dahi) + Mustard + Pinch of Sugar',
    ratio: '1:1 (1 tbsp hung curd + 1/4 tsp mustard + pinch of salt & sugar = 1 tbsp mayo)'
  },
  {
    keywords: ['cream cheese', 'cream'],
    substitute: 'Fresh Ghar ki Malai whisked with a splash of milk',
    ratio: '1:1 (Use chilled malai gently whisked; avoid over-beating into butter)'
  },
  {
    keywords: ['mozzarella'],
    substitute: 'Grated Amul Processed Cheese Cube + 1 tsp Milk',
    ratio: '1:1 (Toss grated cheese with 1 tsp milk for extra melt & stretch)'
  },
  {
    keywords: ['parmesan'],
    substitute: 'Grated Cheddar / Amul Cheese + Pinch of Roasted Garlic & Salt',
    ratio: '1:1 (Use slightly less salt elsewhere in the dish)'
  },
  {
    keywords: ['oregano', 'italian herbs'],
    substitute: 'Crushed Kasuri Methi + Pinch of Ajwain & Black Pepper',
    ratio: '1:1 (Lightly rub kasuri methi between palms before adding)'
  },
  {
    keywords: ['buttermilk'],
    substitute: 'Fresh Curd (Dahi) whisked with Water + Lemon Juice',
    ratio: '100 ml = 3 tbsp curd + 4 tbsp water + 1/2 tsp lemon juice (rest 5 mins)'
  },
  {
    keywords: ['cornflour'],
    substitute: 'Rice Flour (Chawal ka Atta) or Arrowroot / Maida',
    ratio: '1:1 for crispy coating; use 1.5x maida if thickening sauces'
  },
  {
    keywords: ['panko', 'breadcrumbs'],
    substitute: 'Crushed Cornflakes, Rusk Powder, or Roasted Suji',
    ratio: '1:1 (Pulse cornflakes or toast suji lightly for instant crunch)'
  },
  {
    keywords: ['olive oil'],
    substitute: 'Neutral Sunflower/Groundnut Oil or Melted Butter',
    ratio: '1:1 (Butter adds extra richness to pasta sauces)'
  },
  {
    keywords: ['sriracha', 'tandoori sauce'],
    substitute: 'Red Chilli Sauce + Grated Garlic + Pinch of Sugar & Vinegar',
    ratio: '1 tbsp = 2 tsp red chilli sauce + 1/4 tsp garlic + few drops vinegar'
  },
  {
    keywords: ['brioche', 'burger bun'],
    substitute: 'Ladi Pav or Thick Butter-Toasted Bread Slices',
    ratio: '1 bun = 2 ladi pavs joined or 2 toasted bread slices'
  },
  {
    keywords: ['poha'],
    substitute: 'Breadcrumbs or 2 tbsp Boiled Mashed Rice',
    ratio: '1:1 (Acts as a dry binder so aloo tikki stays crisp)'
  },
  {
    keywords: ['cashew', 'kaju'],
    substitute: 'Melon Seeds (Magaj) or Blanched Almonds',
    ratio: '1:1 (Soak 10 mins before blending for silky makhani gravy)'
  },
  {
    keywords: ['pure ghee', 'ghee'],
    substitute: 'Unsalted Butter or Neutral Oil + 1/2 tsp Butter',
    ratio: '1:1 (Butter gives similar rich aroma in dal & halwa)'
  },
  {
    keywords: ['soy sauce'],
    substitute: 'Worcestershire Sauce or 1 tsp Caramelized Sugar + Pinch of Salt',
    ratio: '1:1 (Use slightly less salt when substituting)'
  }
];
