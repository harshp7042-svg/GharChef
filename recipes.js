/**
 * GharChef Built-in Recipe Dataset
 * Quantities are defined for `baseServings` and dynamically scaled in app.js.
 */
const RECIPES = [
  {
    id: 'desi-aloo-tikki-burger',
    title: 'Desi Aloo Tikki Burger',
    category: 'Burgers',
    isVeg: true,
    prepTime: 25,
    difficulty: 'Easy',
    emoji: '🍔',
    tagline: 'Crispy spiced potato-pea patty with mint mayo and crunchy onion rings.',
    baseServings: 2,
    hasSpiceToggle: true,
    spiceNotes: {
      mild: 'Skip green chillies and use 1/2 tsp Kashmiri red chilli powder for gentle warmth.',
      medium: 'Balanced street-style heat with green chillies, chaat masala, and ginger.',
      spicy: 'Double the green chillies and add a dash of schezwan or extra chilli flakes to the mint mayo.'
    },
    ingredientGroups: [
      {
        groupName: 'Patty / Filling',
        items: [
          { id: 'dat-potato', name: 'Boiled & mashed potatoes', qty: 250, unit: 'g' },
          { id: 'dat-peas', name: 'Boiled green peas (mashed)', qty: 50, unit: 'g' },
          { id: 'dat-poha', name: 'Soaked poha / breadcrumbs (for binding)', qty: 3, unit: 'tbsp' },
          { id: 'dat-ginger', name: 'Grated ginger-garlic', qty: 1, unit: 'tsp' },
          { id: 'dat-chilli', name: 'Finely chopped green chilli', qty: 1, unit: 'tsp', spiceSensitive: true },
          { id: 'dat-chaat', name: 'Chaat masala + roasted jeera powder', qty: 1, unit: 'tsp' },
          { id: 'dat-oil', name: 'Oil for shallow frying', qty: 2, unit: 'tbsp' }
        ]
      },
      {
        groupName: 'Buns & Veggies',
        items: [
          { id: 'dat-buns', name: 'Soft sesame burger buns', qty: 2, unit: 'pcs' },
          { id: 'dat-onion', name: 'Red onion rings', qty: 4, unit: 'slices' },
          { id: 'dat-tomato', name: 'Firm tomato slices', qty: 4, unit: 'slices' },
          { id: 'dat-lettuce', name: 'Crisp iceberg lettuce leaves', qty: 2, unit: 'leaves' },
          { id: 'dat-butter', name: 'Butter for toasting buns', qty: 1, unit: 'tbsp' }
        ]
      },
      {
        groupName: 'Sauce & Spices',
        items: [
          { id: 'dat-mayo', name: 'Eggless mayonnaise', qty: 3, unit: 'tbsp' },
          { id: 'dat-chutney', name: 'Green mint-coriander chutney', qty: 1.5, unit: 'tbsp' },
          { id: 'dat-ketchup', name: 'Tomato ketchup', qty: 1, unit: 'tbsp' },
          { id: 'dat-salt', name: 'Salt', qty: null, unit: 'to taste' }
        ]
      }
    ],
    steps: [
      {
        title: 'Mix the Aloo Tikki Base',
        instruction: 'In a bowl, combine mashed potatoes, mashed peas, soaked poha, ginger-garlic, green chilli, chaat masala, jeera powder, and salt. Mix until smooth and non-sticky.',
        tip: 'Make sure boiled potatoes are completely cooled so the patty holds shape.'
      },
      {
        title: 'Shape & Coat Patties',
        instruction: 'Divide the mixture into equal portions and flatten into burger-sized discs (about 1.5 cm thick). Lightly dust with breadcrumbs or cornflour for extra crunch.'
      },
      {
        title: 'Pan-Fry Until Golden',
        instruction: 'Heat oil in a flat tawa or skillet over medium heat. Place the tikkis gently and cook for 3 minutes on the first side without disturbing.',
        timerSeconds: 180,
        tip: 'Don’t press down too hard while frying—let the crust set first.'
      },
      {
        title: 'Flip & Crisp the Other Side',
        instruction: 'Flip each tikki carefully and cook for another 3 minutes until deep golden brown and crisp on both sides. Transfer to a paper towel.',
        timerSeconds: 180
      },
      {
        title: 'Whisk the Mint Mayo',
        instruction: 'In a small bowl, mix mayonnaise and green mint-coriander chutney until smooth and vibrant green. Taste and adjust salt.'
      },
      {
        title: 'Butter-Toast the Buns',
        instruction: 'Slice the burger buns in half. Spread butter on the cut sides and toast on the hot tawa for 1 minute until lightly golden.',
        timerSeconds: 60
      },
      {
        title: 'Assemble & Serve Hot',
        instruction: 'Spread mint mayo on the bottom bun, layer lettuce, hot aloo tikki, tomato slices, and onion rings. Drizzle ketchup on the top bun, crown it, and serve immediately!'
      }
    ]
  },
  {
    id: 'crispy-paneer-burger',
    title: 'Crispy Paneer Burger',
    category: 'Burgers',
    isVeg: true,
    prepTime: 30,
    difficulty: 'Medium',
    emoji: '🧀',
    tagline: 'Crunchy spiced paneer slab with smoky chipotle-garlic mayo and slaw.',
    baseServings: 2,
    hasSpiceToggle: true,
    spiceNotes: {
      mild: 'Use mild paprika in the marinade and skip extra chilli flakes in the sauce.',
      medium: 'Classic tandoori-spiced crust with smoky chipotle mayo.',
      spicy: 'Add 1 tsp cayenne/red chilli powder to the slurry and jalapenos to the burger.'
    },
    ingredientGroups: [
      {
        groupName: 'Patty / Filling',
        items: [
          { id: 'cpb-paneer', name: 'Thick paneer slabs (burger-sized)', qty: 200, unit: 'g' },
          { id: 'cpb-cornflour', name: 'Cornflour + maida (for slurry)', qty: 4, unit: 'tbsp' },
          { id: 'cpb-crumbs', name: 'Panko or coarse breadcrumbs', qty: 60, unit: 'g' },
          { id: 'cpb-paprika', name: 'Red chilli / paprika powder', qty: 1, unit: 'tsp', spiceSensitive: true },
          { id: 'cpb-oregano', name: 'Mixed herbs & garlic powder', qty: 1, unit: 'tsp' },
          { id: 'cpb-oil', name: 'Oil for frying', qty: 100, unit: 'ml' }
        ]
      },
      {
        groupName: 'Buns & Veggies',
        items: [
          { id: 'cpb-buns', name: 'Brioche or sesame burger buns', qty: 2, unit: 'pcs' },
          { id: 'cpb-cabbage', name: 'Shredded cabbage & carrot', qty: 60, unit: 'g' },
          { id: 'cpb-onion', name: 'Sliced onion rings', qty: 4, unit: 'slices' },
          { id: 'cpb-cheese', name: 'Cheese slices', qty: 2, unit: 'slices' }
        ]
      },
      {
        groupName: 'Sauce & Spices',
        items: [
          { id: 'cpb-mayo', name: 'Mayonnaise', qty: 3, unit: 'tbsp' },
          { id: 'cpb-sriracha', name: 'Red chilli / tandoori sauce', qty: 1.5, unit: 'tbsp', spiceSensitive: true },
          { id: 'cpb-lemon', name: 'Lemon juice', qty: 1, unit: 'tsp' },
          { id: 'cpb-salt', name: 'Salt & black pepper', qty: null, unit: 'to taste' }
        ]
      }
    ],
    steps: [
      {
        title: 'Marinate the Paneer Slabs',
        instruction: 'Pat paneer slabs dry. Rub them evenly with half the red chilli powder, garlic powder, herbs, lemon juice, and a pinch of salt. Rest for 5 minutes.',
        timerSeconds: 300
      },
      {
        title: 'Prepare Slurry & Crumb Station',
        instruction: 'Whisk cornflour, maida, remaining spices, salt, and water into a smooth, thick flowing batter. Spread panko breadcrumbs on a wide plate.'
      },
      {
        title: 'Coat Paneer for Crunch',
        instruction: 'Dip each marinated paneer slab into the slurry, let excess drip off, then press firmly into breadcrumbs on all sides so it sticks well.',
        tip: 'Use one hand for wet batter and the other for dry crumbs to keep fingers clean.'
      },
      {
        title: 'Fry Until Golden & Crisp',
        instruction: 'Heat oil on medium-high. Fry paneer slabs for 3 minutes, turning once halfway, until deeply golden and crunchy. Drain on a wire rack.',
        timerSeconds: 180
      },
      {
        title: 'Mix Smoky Mayo & Slaw',
        instruction: 'Combine mayonnaise with tandoori/chilli sauce and black pepper. Toss shredded cabbage-carrot with 1 tbsp of this sauce for instant slaw.'
      },
      {
        title: 'Toast Buns & Assemble',
        instruction: 'Toast buttered buns for 1 minute. Layer smoky mayo, crunchy slaw, hot crispy paneer, a cheese slice, and onion rings. Serve hot!',
        timerSeconds: 60
      }
    ]
  },
  {
    id: 'classic-veg-cheese-burger',
    title: 'Classic Veg Cheese Burger',
    category: 'Burgers',
    isVeg: true,
    prepTime: 25,
    difficulty: 'Easy',
    emoji: '🍔',
    tagline: 'Juicy mixed-veggie & corn patty crowned with melted cheddar cheese.',
    baseServings: 2,
    hasSpiceToggle: true,
    spiceNotes: {
      mild: 'Keep it kid-friendly with sweet corn, herbs, and mild black pepper.',
      medium: 'Classic cafe-style burger with black pepper and tangy mustard-ketchup sauce.',
      spicy: 'Add finely chopped jalapenos and extra chilli flakes into the veggie patty mix.'
    },
    ingredientGroups: [
      {
        groupName: 'Patty / Filling',
        items: [
          { id: 'cvc-potato', name: 'Boiled mashed potatoes', qty: 180, unit: 'g' },
          { id: 'cvc-veggies', name: 'Finely chopped boiled carrot, beans & corn', qty: 100, unit: 'g' },
          { id: 'cvc-crumbs', name: 'Breadcrumbs', qty: 4, unit: 'tbsp' },
          { id: 'cvc-garlic', name: 'Finely minced garlic', qty: 1, unit: 'tsp' },
          { id: 'cvc-pepper', name: 'Crushed black pepper & oregano', qty: 1, unit: 'tsp' },
          { id: 'cvc-oil', name: 'Oil for pan-searing', qty: 2, unit: 'tbsp' }
        ]
      },
      {
        groupName: 'Buns & Veggies',
        items: [
          { id: 'cvc-buns', name: 'Burger buns', qty: 2, unit: 'pcs' },
          { id: 'cvc-cheese', name: 'Cheddar or processed cheese slices', qty: 2, unit: 'slices' },
          { id: 'cvc-lettuce', name: 'Crisp lettuce leaves', qty: 2, unit: 'leaves' },
          { id: 'cvc-tomato', name: 'Tomato slices', qty: 4, unit: 'slices' },
          { id: 'cvc-gherkin', name: 'Pickled gherkin / cucumber slices', qty: 6, unit: 'slices' }
        ]
      },
      {
        groupName: 'Sauce & Spices',
        items: [
          { id: 'cvc-mayo', name: 'Mayonnaise', qty: 2.5, unit: 'tbsp' },
          { id: 'cvc-ketchup', name: 'Tomato ketchup', qty: 1.5, unit: 'tbsp' },
          { id: 'cvc-mustard', name: 'Yellow mustard sauce', qty: 0.5, unit: 'tsp' },
          { id: 'cvc-salt', name: 'Salt', qty: null, unit: 'to taste' }
        ]
      }
    ],
    steps: [
      {
        title: 'Combine Veggie Patty Mix',
        instruction: 'Mix mashed potatoes, finely chopped boiled veggies & sweet corn, garlic, black pepper, oregano, salt, and 2 tbsp breadcrumbs until firm.'
      },
      {
        title: 'Shape & Coat Patties',
        instruction: 'Shape into round patties and coat the exterior lightly with the remaining breadcrumbs.'
      },
      {
        title: 'Sear & Melt the Cheese',
        instruction: 'Pan-sear in oil on medium heat for 3 minutes per side. In the last 30 seconds, place a cheese slice on each hot patty and cover with a lid to melt.',
        timerSeconds: 180,
        tip: 'Covering the pan traps steam and melts the cheese evenly.'
      },
      {
        title: 'Make Classic Burger Sauce',
        instruction: 'Stir together mayonnaise, ketchup, mustard, and a pinch of pepper in a bowl.'
      },
      {
        title: 'Toast Buns & Stack',
        instruction: 'Toast buns lightly in butter. Spread sauce on both halves, add lettuce, cheesy veggie patty, tomato, and gherkins. Serve warm!'
      }
    ]
  },
  {
    id: 'crispy-chicken-burger',
    title: 'Crispy Chicken Burger',
    category: 'Burgers',
    isVeg: false,
    prepTime: 35,
    difficulty: 'Medium',
    emoji: '🍗',
    tagline: 'Juicy buttermilk-spiced chicken fillet with shatteringly crisp crust.',
    baseServings: 2,
    hasSpiceToggle: true,
    spiceNotes: {
      mild: 'Use sweet paprika and garlic powder in the dredge for savory crunch.',
      medium: 'Balanced black pepper, paprika, and a touch of sriracha mayo.',
      spicy: 'Nashville-inspired heat: add 1.5 tsp cayenne pepper to the flour & extra hot sauce.'
    },
    ingredientGroups: [
      {
        groupName: 'Patty / Filling',
        items: [
          { id: 'ccb-chicken', name: 'Boneless chicken thigh fillets', qty: 250, unit: 'g' },
          { id: 'ccb-buttermilk', name: 'Buttermilk (or curd + 2 tbsp milk)', qty: 100, unit: 'ml' },
          { id: 'ccb-flour', name: 'All-purpose flour (maida)', qty: 80, unit: 'g' },
          { id: 'ccb-cornflour', name: 'Cornflour', qty: 2, unit: 'tbsp' },
          { id: 'ccb-spices', name: 'Paprika, garlic powder & pepper', qty: 2, unit: 'tsp', spiceSensitive: true },
          { id: 'ccb-oil', name: 'Oil for frying', qty: 200, unit: 'ml' }
        ]
      },
      {
        groupName: 'Buns & Veggies',
        items: [
          { id: 'ccb-buns', name: 'Soft brioche burger buns', qty: 2, unit: 'pcs' },
          { id: 'ccb-lettuce', name: 'Shredded iceberg lettuce', qty: 50, unit: 'g' },
          { id: 'ccb-pickles', name: 'Dill pickle / cucumber slices', qty: 6, unit: 'slices' },
          { id: 'ccb-cheese', name: 'Cheddar cheese slice (optional)', qty: 2, unit: 'slices' }
        ]
      },
      {
        groupName: 'Sauce & Spices',
        items: [
          { id: 'ccb-mayo', name: 'Mayonnaise', qty: 3, unit: 'tbsp' },
          { id: 'ccb-hotsauce', name: 'Sriracha or hot chilli sauce', qty: 1, unit: 'tbsp', spiceSensitive: true },
          { id: 'ccb-salt', name: 'Salt', qty: null, unit: 'to taste' }
        ]
      }
    ],
    steps: [
      {
        title: 'Buttermilk Brine the Chicken',
        instruction: 'Pound chicken thighs gently to an even 1.5 cm thickness. Submerge in buttermilk seasoned with salt and half the spices for at least 10 minutes.',
        timerSeconds: 600,
        tip: 'Thighs stay much juicier than breast fillets when fried.'
      },
      {
        title: 'Prepare Seasoned Dredge',
        instruction: 'In a wide bowl, whisk maida, cornflour, remaining paprika, garlic powder, pepper, and salt. Drizzle 1 tbsp buttermilk into the flour and rub lightly to create craggy flakes.'
      },
      {
        title: 'Dredge the Fillets',
        instruction: 'Lift chicken from buttermilk, press firmly into the seasoned flour on both sides until thoroughly coated with shaggy crumbs.'
      },
      {
        title: 'Fry Until Golden & Cooked Through',
        instruction: 'Heat oil to medium (170°C). Fry chicken for 5 minutes, flipping halfway, until deep golden brown and internal juices run clear.',
        timerSeconds: 300
      },
      {
        title: 'Toast Buns & Assemble',
        instruction: 'Mix mayo and sriracha. Toast buttered buns, spread sriracha mayo, layer lettuce, pickles, hot crispy chicken, and cheese. Bite in!'
      }
    ]
  },
  {
    id: 'street-style-egg-burger',
    title: 'Street-Style Egg Burger',
    category: 'Burgers',
    isVeg: false,
    prepTime: 15,
    difficulty: 'Easy',
    emoji: '🍳',
    tagline: 'Fluffy masala omelette folded into a butter-toasted bun with green chutney.',
    baseServings: 1,
    hasSpiceToggle: true,
    spiceNotes: {
      mild: 'Omit green chilli and use just a pinch of black pepper and chaat masala.',
      medium: 'Classic Mumbai/Delhi thela style with chopped green chilli & coriander.',
      spicy: 'Add extra green chilli, red chilli powder, and spicy garlic chutney.'
    },
    ingredientGroups: [
      {
        groupName: 'Patty / Filling',
        items: [
          { id: 'seb-eggs', name: 'Large eggs', qty: 2, unit: 'pcs' },
          { id: 'seb-onion', name: 'Finely chopped onion', qty: 2, unit: 'tbsp' },
          { id: 'seb-coriander', name: 'Chopped fresh coriander', qty: 1, unit: 'tbsp' },
          { id: 'seb-chilli', name: 'Finely chopped green chilli', qty: 0.5, unit: 'tsp', spiceSensitive: true },
          { id: 'seb-turmeric', name: 'Turmeric & chaat masala', qty: 0.5, unit: 'tsp' }
        ]
      },
      {
        groupName: 'Buns & Veggies',
        items: [
          { id: 'seb-bun', name: 'Large burger bun', qty: 1, unit: 'pc' },
          { id: 'seb-butter', name: 'Amul butter', qty: 1, unit: 'tbsp' },
          { id: 'seb-tomato', name: 'Tomato slices', qty: 2, unit: 'slices' },
          { id: 'seb-cheese', name: 'Cheese slice (optional)', qty: 1, unit: 'slice' }
        ]
      },
      {
        groupName: 'Sauce & Spices',
        items: [
          { id: 'seb-chutney', name: 'Green chutney', qty: 1, unit: 'tbsp' },
          { id: 'seb-ketchup', name: 'Tomato ketchup', qty: 1, unit: 'tbsp' },
          { id: 'seb-salt', name: 'Salt', qty: null, unit: 'to taste' }
        ]
      }
    ],
    steps: [
      {
        title: 'Whisk the Masala Egg',
        instruction: 'Beat eggs with chopped onion, coriander, green chilli, turmeric, chaat masala, and salt until frothy.'
      },
      {
        title: 'Toast the Bun in Butter',
        instruction: 'Melt half the butter on a hot tawa and toast the sliced bun cut-side down for 1 minute until golden and crisp.',
        timerSeconds: 60
      },
      {
        title: 'Cook & Fold the Omelette',
        instruction: 'Add remaining butter to the tawa. Pour in the beaten eggs, cook for 2 minutes until set underneath, then fold into a bun-sized square.',
        timerSeconds: 120
      },
      {
        title: 'Assemble & Serve',
        instruction: 'Spread green chutney and ketchup on the toasted bun halves. Slide in the hot folded masala omelette, tomato slices, and cheese slice. Serve immediately!'
      }
    ]
  },
  {
    id: 'bombay-grilled-cheese-sandwich',
    title: 'Bombay Grilled Cheese Sandwich',
    category: 'Sandwiches',
    isVeg: true,
    prepTime: 20,
    difficulty: 'Easy',
    emoji: '🥪',
    tagline: 'Iconic Mumbai street-style 3-layer sandwich with green chutney, veggies & melted cheese.',
    baseServings: 2,
    hasSpiceToggle: true,
    spiceNotes: {
      mild: 'Use mild mint-coriander chutney without extra green chillies.',
      medium: 'Classic Mumbai street taste with spicy green chutney & sandwich masala.',
      spicy: 'Double the green chutney and sprinkle extra chilli flakes with chaat masala.'
    },
    ingredientGroups: [
      {
        groupName: 'Bread & Spreads',
        items: [
          { id: 'bgs-bread', name: 'Large sandwich bread slices', qty: 6, unit: 'slices' },
          { id: 'bgs-butter', name: 'Softened salted butter', qty: 2, unit: 'tbsp' },
          { id: 'bgs-chutney', name: 'Spicy green mint-coriander chutney', qty: 4, unit: 'tbsp', spiceSensitive: true }
        ]
      },
      {
        groupName: 'Veggies & Cheese',
        items: [
          { id: 'bgs-potato', name: 'Boiled potato (thinly sliced)', qty: 1, unit: 'medium' },
          { id: 'bgs-cucumber', name: 'Cucumber (thinly sliced)', qty: 0.5, unit: 'pc' },
          { id: 'bgs-tomato', name: 'Tomato & capsicum slices', qty: 8, unit: 'slices' },
          { id: 'bgs-cheese', name: 'Grated mozzarella + cheddar cheese', qty: 80, unit: 'g' },
          { id: 'bgs-masala', name: 'Chaat / sandwich masala', qty: 1, unit: 'tsp' }
        ]
      }
    ],
    steps: [
      {
        title: 'Butter & Chutney the Bread',
        instruction: 'Spread softened butter evenly on one side of all bread slices (this prevents sogginess), then layer green chutney on top of the buttered sides.'
      },
      {
        title: 'Layer Veggies & Masala',
        instruction: 'On the bottom slice, arrange boiled potato slices and cucumber. Sprinkle chaat masala. Top with the second slice, add tomato, capsicum, and generous grated cheese.'
      },
      {
        title: 'Grill Until Golden & Crisp',
        instruction: 'Close with the third slice, butter the outside, and grill in a sandwich maker or weighted skillet for 4 minutes until crisp and cheese is bubbly.',
        timerSeconds: 240,
        tip: 'Cut into 4 neat squares and serve with extra green chutney and sev!'
      }
    ]
  },
  {
    id: 'creamy-corn-spinach-sandwich',
    title: 'Creamy Corn & Spinach Sandwich',
    category: 'Sandwiches',
    isVeg: true,
    prepTime: 18,
    difficulty: 'Easy',
    emoji: '🥬',
    tagline: 'Cafe-style warm garlic-butter sweet corn and spinach melt.',
    baseServings: 2,
    hasSpiceToggle: true,
    spiceNotes: {
      mild: 'Gentle black pepper and oregano only.',
      medium: 'Balanced black pepper, garlic, and a pinch of chilli flakes.',
      spicy: 'Add 1 tsp red chilli flakes and finely chopped green chilli to the filling.'
    },
    ingredientGroups: [
      {
        groupName: 'Creamy Filling',
        items: [
          { id: 'ccs-corn', name: 'Boiled sweet corn kernels', qty: 120, unit: 'g' },
          { id: 'ccs-spinach', name: 'Finely chopped baby spinach', qty: 80, unit: 'g' },
          { id: 'ccs-garlic', name: 'Minced garlic', qty: 1, unit: 'tsp' },
          { id: 'ccs-butter', name: 'Butter', qty: 1.5, unit: 'tbsp' },
          { id: 'ccs-mayo', name: 'Mayonnaise or cream cheese', qty: 3, unit: 'tbsp' },
          { id: 'ccs-cheese', name: 'Grated mozzarella cheese', qty: 60, unit: 'g' },
          { id: 'ccs-herbs', name: 'Oregano & black pepper', qty: 1, unit: 'tsp' }
        ]
      },
      {
        groupName: 'Bread',
        items: [
          { id: 'ccs-bread', name: 'Multigrain or white bread slices', qty: 4, unit: 'slices' },
          { id: 'ccs-salt', name: 'Salt', qty: null, unit: 'to taste' }
        ]
      }
    ],
    steps: [
      {
        title: 'Sauté Garlic, Spinach & Corn',
        instruction: 'Melt 1 tbsp butter in a pan. Sauté minced garlic for 30 seconds, add chopped spinach and sweet corn, and cook for 2 minutes until spinach wilts and moisture evaporates.',
        timerSeconds: 120
      },
      {
        title: 'Mix Creamy Filling',
        instruction: 'Turn off heat. Stir in mayonnaise, grated cheese, oregano, black pepper, and salt until creamy and cohesive.'
      },
      {
        title: 'Toast Until Golden',
        instruction: 'Spread the filling between bread slices, butter the outsides lightly, and toast on a pan for 3 minutes until golden brown and melty.',
        timerSeconds: 180
      }
    ]
  },
  {
    id: 'arrabbiata-penne-pasta',
    title: 'Desi Masala Arrabbiata Penne',
    category: 'Pasta',
    isVeg: true,
    prepTime: 25,
    difficulty: 'Easy',
    emoji: '🍝',
    tagline: 'Fiery garlic-tomato penne pasta with Indian-Italian herb kick.',
    baseServings: 2,
    hasSpiceToggle: true,
    spiceNotes: {
      mild: 'Skip chilli flakes and use sweet ripe tomatoes with basil.',
      medium: '1 tsp red chilli flakes for a pleasant spicy kick.',
      spicy: 'Double the chilli flakes and add 1 slit green chilli while sautéing garlic.'
    },
    ingredientGroups: [
      {
        groupName: 'Pasta',
        items: [
          { id: 'app-penne', name: 'Penne pasta', qty: 180, unit: 'g' },
          { id: 'app-water', name: 'Water for boiling + salt', qty: 1, unit: 'L' }
        ]
      },
      {
        groupName: 'Arrabbiata Sauce',
        items: [
          { id: 'app-tomatoes', name: 'Pureed ripe tomatoes', qty: 250, unit: 'g' },
          { id: 'app-garlic', name: 'Finely chopped garlic', qty: 1.5, unit: 'tbsp' },
          { id: 'app-oil', name: 'Olive oil', qty: 2, unit: 'tbsp' },
          { id: 'app-flakes', name: 'Red chilli flakes', qty: 1, unit: 'tsp', spiceSensitive: true },
          { id: 'app-oregano', name: 'Dried oregano / Italian herbs', qty: 1, unit: 'tsp' },
          { id: 'app-cheese', name: 'Grated parmesan or cheddar', qty: 3, unit: 'tbsp' }
        ]
      }
    ],
    steps: [
      {
        title: 'Boil Penne Al Dente',
        instruction: 'Bring salted water to a rolling boil. Add penne and cook for 9 minutes until al dente. Reserve 1/2 cup pasta water before draining.',
        timerSeconds: 540
      },
      {
        title: 'Sauté Garlic & Chilli Flakes',
        instruction: 'Heat olive oil on medium-low. Add chopped garlic and red chilli flakes; sauté for 1 minute until fragrant (don’t brown the garlic).',
        timerSeconds: 60
      },
      {
        title: 'Simmer the Tomato Sauce',
        instruction: 'Pour in pureed tomatoes, oregano, and salt. Simmer for 6 minutes until the sauce thickens and oil separates slightly.',
        timerSeconds: 360
      },
      {
        title: 'Toss Pasta & Finish',
        instruction: 'Add boiled penne and a splash of reserved pasta water. Toss for 1 minute so sauce coats every tube, top with cheese, and serve hot!'
      }
    ]
  },
  {
    id: 'creamy-white-sauce-pasta',
    title: 'Creamy White Sauce Alfredo',
    category: 'Pasta',
    isVeg: true,
    prepTime: 25,
    difficulty: 'Medium',
    emoji: '🍲',
    tagline: 'Silky garlic-butter béchamel pasta loaded with sweet corn and bell peppers.',
    baseServings: 2,
    hasSpiceToggle: true,
    spiceNotes: {
      mild: 'Classic creamy herb flavor with just a pinch of white/black pepper.',
      medium: 'Balanced black pepper, oregano, and light chilli flakes.',
      spicy: 'Finish with generous crushed red chilli flakes and cracked black pepper.'
    },
    ingredientGroups: [
      {
        groupName: 'Pasta & Veggies',
        items: [
          { id: 'cws-penne', name: 'Penne or fusilli pasta', qty: 180, unit: 'g' },
          { id: 'cws-veggies', name: 'Diced bell peppers & sweet corn', qty: 100, unit: 'g' }
        ]
      },
      {
        groupName: 'White Sauce',
        items: [
          { id: 'cws-butter', name: 'Butter', qty: 2, unit: 'tbsp' },
          { id: 'cws-flour', name: 'All-purpose flour (maida)', qty: 2, unit: 'tbsp' },
          { id: 'cws-milk', name: 'Milk (room temp)', qty: 350, unit: 'ml' },
          { id: 'cws-garlic', name: 'Minced garlic', qty: 1, unit: 'tsp' },
          { id: 'cws-cheese', name: 'Grated cheese', qty: 40, unit: 'g' },
          { id: 'cws-herbs', name: 'Oregano, pepper & chilli flakes', qty: 1.5, unit: 'tsp', spiceSensitive: true }
        ]
      }
    ],
    steps: [
      {
        title: 'Boil Pasta & Sauté Veggies',
        instruction: 'Boil pasta in salted water for 9 minutes, then drain. Meanwhile, sauté bell peppers and corn in 1 tsp butter for 2 minutes and set aside.',
        timerSeconds: 540
      },
      {
        title: 'Cook the Butter-Flour Roux',
        instruction: 'In the same pan, melt remaining butter on low heat. Add minced garlic and maida; whisk continuously for 1 minute until bubbly and pale gold (don’t brown).',
        timerSeconds: 60
      },
      {
        title: 'Whisk in Milk Smoothly',
        instruction: 'Pour milk in slowly while whisking nonstop to avoid lumps. Simmer for 3 minutes until glossy and thick enough to coat the back of a spoon.',
        timerSeconds: 180,
        tip: 'Keep heat on low-medium while whisking for a lump-free velvety sauce.'
      },
      {
        title: 'Fold in Cheese, Veggies & Pasta',
        instruction: 'Stir in grated cheese, oregano, pepper, chilli flakes, sautéed veggies, and boiled pasta. Toss gently for 1 minute and serve immediately.'
      }
    ]
  },
  {
    id: 'street-style-masala-maggi',
    title: 'Street-Style Masala Maggi',
    category: 'Maggi/Snacks',
    isVeg: true,
    prepTime: 12,
    difficulty: 'Easy',
    emoji: '🍜',
    tagline: 'Pahadi-style buttery veggie Maggi with extra tadka and slurpy masala.',
    baseServings: 1,
    hasSpiceToggle: true,
    spiceNotes: {
      mild: 'Stick to the tastemaker packet and skip green chilli & extra chilli powder.',
      medium: 'Tastemaker + 1/4 tsp Kashmiri chilli & green chilli for classic hostel/pahadi vibes.',
      spicy: 'Double green chillies, 1/2 tsp red chilli powder, and extra black pepper.'
    },
    ingredientGroups: [
      {
        groupName: 'Noodles & Base',
        items: [
          { id: 'smm-maggi', name: 'Maggi noodle cake + tastemaker', qty: 1, unit: 'pack' },
          { id: 'smm-water', name: 'Water', qty: 250, unit: 'ml' },
          { id: 'smm-butter', name: 'Butter', qty: 1, unit: 'tbsp' }
        ]
      },
      {
        groupName: 'Veggies & Tadka',
        items: [
          { id: 'smm-onion', name: 'Finely chopped onion', qty: 2, unit: 'tbsp' },
          { id: 'smm-tomato', name: 'Finely chopped tomato', qty: 2, unit: 'tbsp' },
          { id: 'smm-peas', name: 'Green peas & chopped capsicum', qty: 3, unit: 'tbsp' },
          { id: 'smm-chilli', name: 'Chopped green chilli & red chilli powder', qty: 0.5, unit: 'tsp', spiceSensitive: true },
          { id: 'smm-salt', name: 'Pinch of salt (for veggies)', qty: null, unit: 'to taste' }
        ]
      }
    ],
    steps: [
      {
        title: 'Sauté Veggies in Butter',
        instruction: 'Melt butter in a small kadai/pan. Add chopped onion and green chilli; sauté for 1 minute, then add tomatoes, capsicum, peas, and a tiny pinch of salt.',
        timerSeconds: 90
      },
      {
        title: 'Simmer Masala Water',
        instruction: 'Pour in water, add the Maggi tastemaker and extra red chilli powder (if using). Bring to a lively boil.'
      },
      {
        title: 'Cook Noodles to Perfection',
        instruction: 'Break the noodle cake into two and drop into the boiling masala. Cook uncovered for 2 minutes, stirring occasionally until saucy and glossy.',
        timerSeconds: 120,
        tip: 'Turn off heat while there’s still a little sauciness—it thickens as it cools.'
      }
    ]
  },
  {
    id: 'crispy-peri-peri-fries',
    title: 'Crispy Peri-Peri Masala Fries',
    category: 'Maggi/Snacks',
    isVeg: true,
    prepTime: 25,
    difficulty: 'Easy',
    emoji: '🍟',
    tagline: 'Golden crunchy potato fries tossed hot in zesty homemade peri-peri spice.',
    baseServings: 2,
    hasSpiceToggle: true,
    spiceNotes: {
      mild: 'Use sweet paprika, oregano, garlic powder, and a pinch of chaat masala.',
      medium: 'Classic zesty peri-peri balance with paprika, chilli powder, and amchur.',
      spicy: 'Fire it up with extra cayenne/red chilli powder and cracked black pepper.'
    },
    ingredientGroups: [
      {
        groupName: 'Fries',
        items: [
          { id: 'ppf-potato', name: 'Large potatoes (cut into batons)', qty: 300, unit: 'g' },
          { id: 'ppf-cornflour', name: 'Cornflour (for extra crispiness)', qty: 1.5, unit: 'tbsp' },
          { id: 'ppf-oil', name: 'Oil for frying', qty: 250, unit: 'ml' }
        ]
      },
      {
        groupName: 'Peri-Peri Seasoning',
        items: [
          { id: 'ppf-chilli', name: 'Paprika + red chilli powder', qty: 1.5, unit: 'tsp', spiceSensitive: true },
          { id: 'ppf-garlic', name: 'Garlic powder & oregano', qty: 1, unit: 'tsp' },
          { id: 'ppf-amchur', name: 'Amchur / chaat masala', qty: 0.5, unit: 'tsp' },
          { id: 'ppf-salt', name: 'Salt', qty: null, unit: 'to taste' }
        ]
      }
    ],
    steps: [
      {
        title: 'Soak & Dry Potato Batons',
        instruction: 'Soak cut potato fries in cold water for 5 minutes to remove excess starch. Drain and pat completely dry with a clean kitchen towel.',
        timerSeconds: 300
      },
      {
        title: 'Lightly Dust with Cornflour',
        instruction: 'Toss dry potato batons with cornflour so each fry has a thin, dry coating.'
      },
      {
        title: 'Fry Until Crisp & Golden',
        instruction: 'Fry in hot oil on medium-high heat for 5 minutes until golden and crisp. Drain onto paper towels.',
        timerSeconds: 300
      },
      {
        title: 'Toss Hot in Peri-Peri Mix',
        instruction: 'While fries are piping hot, transfer to a mixing bowl, sprinkle the peri-peri spice mix and salt, and toss vigorously. Serve immediately!'
      }
    ]
  },
  {
    id: 'cafe-style-cold-coffee',
    title: 'Cafe-Style Cold Coffee',
    category: 'Beverages',
    isVeg: true,
    prepTime: 5,
    difficulty: 'Easy',
    emoji: '🧋',
    tagline: 'Thick, frothy blended iced coffee with chocolate swirl.',
    baseServings: 1,
    hasSpiceToggle: false,
    ingredientGroups: [
      {
        groupName: 'Coffee Blend',
        items: [
          { id: 'ccc-coffee', name: 'Instant coffee powder', qty: 2, unit: 'tsp' },
          { id: 'ccc-sugar', name: 'Sugar (or jaggery/honey)', qty: 2, unit: 'tsp' },
          { id: 'ccc-water', name: 'Warm water (to dissolve coffee)', qty: 2, unit: 'tbsp' },
          { id: 'ccc-milk', name: 'Chilled full-cream milk', qty: 220, unit: 'ml' },
          { id: 'ccc-ice', name: 'Ice cubes', qty: 5, unit: 'pcs' },
          { id: 'ccc-choco', name: 'Chocolate syrup / cocoa dust (for garnish)', qty: 1, unit: 'tbsp' }
        ]
      }
    ],
    steps: [
      {
        title: 'Dissolve Coffee & Sugar',
        instruction: 'In a jar or blender, mix instant coffee, sugar, and warm water until completely dissolved.'
      },
      {
        title: 'Blend Until Thick & Frothy',
        instruction: 'Add chilled milk and ice cubes. Blend on high for 30 seconds until super frothy with a thick foam head.',
        timerSeconds: 30
      },
      {
        title: 'Swirl & Serve Chilled',
        instruction: 'Drizzle chocolate syrup inside a tall glass, pour in the frothy cold coffee, dust with cocoa, and sip immediately!'
      }
    ]
  },
  {
    id: 'adrak-elaichi-masala-chai',
    title: 'Adrak Elaichi Masala Chai',
    category: 'Beverages',
    isVeg: true,
    prepTime: 10,
    difficulty: 'Easy',
    emoji: '☕',
    tagline: 'Soul-warming Indian spiced tea brewed with fresh crushed ginger & cardamom.',
    baseServings: 2,
    hasSpiceToggle: false,
    ingredientGroups: [
      {
        groupName: 'Brew Base',
        items: [
          { id: 'aem-water', name: 'Water', qty: 150, unit: 'ml' },
          { id: 'aem-milk', name: 'Full-cream milk', qty: 200, unit: 'ml' },
          { id: 'aem-tea', name: 'CTC Assam tea leaves', qty: 2, unit: 'tsp' },
          { id: 'aem-sugar', name: 'Sugar', qty: 2.5, unit: 'tsp' }
        ]
      },
      {
        groupName: 'Aromatics',
        items: [
          { id: 'aem-ginger', name: 'Freshly crushed ginger (adrak)', qty: 1, unit: 'inch' },
          { id: 'aem-elaichi', name: 'Green cardamom pods (crushed)', qty: 2, unit: 'pcs' }
        ]
      }
    ],
    steps: [
      {
        title: 'Boil Water with Crushed Aromatics',
        instruction: 'Crush ginger and cardamom pods in a mortar-pestle. Add to water in a saucepan and boil for 2 minutes so the flavors infuse.',
        timerSeconds: 120
      },
      {
        title: 'Add Tea Leaves & Sugar',
        instruction: 'Add CTC tea leaves and sugar. Simmer for 1 minute until the liquor turns deep amber.',
        timerSeconds: 60
      },
      {
        title: 'Pour Milk & Simmer to Rich Color',
        instruction: 'Pour in milk and bring to a gentle rolling boil. Simmer for 2 minutes, stirring/ladling to aerate, until rich caramel-brown.',
        timerSeconds: 120,
        tip: 'Strain into kulhads or mugs and pair with hot pakoras or a grilled sandwich!'
      }
    ]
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
  { id: 'spinach', label: 'Spinach', keywords: ['spinach'] }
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
  }
];
