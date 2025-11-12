// Recipe data with full details
const recipeData = [
  {
    name: "Cheesy Pasta",
    rating: 4.8,
    stars: "★★★★★",
    prepTime: "10 mins",
    cookTime: "15 mins",
    servings: "2-3",
    ingredients: [
      "250g pasta (penne or fusilli)",
      "1 cup heavy cream",
      "1 cup shredded mozzarella cheese",
      "1/2 cup parmesan cheese",
      "2 tablespoons butter",
      "3 cloves garlic, minced",
      "Salt and pepper to taste",
      "Fresh basil for garnish",
      "Italian herbs (optional)"
    ],
    instructions: [
      "Boil pasta in salted water according to package instructions. Drain and set aside.",
      "In a large pan, melt butter over medium heat and sauté minced garlic until fragrant.",
      "Add heavy cream and bring to a gentle simmer.",
      "Gradually add mozzarella and parmesan cheese, stirring constantly until melted and smooth.",
      "Add cooked pasta to the sauce and toss well to coat.",
      "Season with salt, pepper, and Italian herbs.",
      "Garnish with fresh basil and extra parmesan. Serve hot!"
    ]
  },
  {
    name: "Classic Veg Burger",
    rating: 4.7,
    stars: "★★★★★",
    prepTime: "15 mins",
    cookTime: "10 mins",
    servings: "2",
    ingredients: [
      "2 burger buns",
      "2 vegetable patties (store-bought or homemade)",
      "2 lettuce leaves",
      "2 tomato slices",
      "4 cucumber slices",
      "2 onion rings",
      "2 cheese slices",
      "2 tablespoons mayonnaise",
      "1 tablespoon ketchup",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Toast the burger buns lightly on a pan or grill.",
      "Cook the vegetable patties according to package instructions until golden brown.",
      "Place a cheese slice on top of each patty during the last minute of cooking to melt.",
      "Spread mayonnaise on the bottom bun and ketchup on the top bun.",
      "Layer lettuce, tomato, cucumber, and onion rings on the bottom bun.",
      "Place the cheesy patty on top of the vegetables.",
      "Cover with the top bun and serve immediately with fries or chips!"
    ]
  },
  {
    name: "Green Salad",
    rating: 4.5,
    stars: "★★★★☆",
    prepTime: "10 mins",
    cookTime: "0 mins",
    servings: "2",
    ingredients: [
      "2 cups mixed greens (lettuce, spinach, arugula)",
      "1 cucumber, sliced",
      "1 cup cherry tomatoes, halved",
      "1/2 red onion, thinly sliced",
      "1/4 cup olives (optional)",
      "2 tablespoons olive oil",
      "1 tablespoon lemon juice",
      "1 teaspoon honey",
      "Salt and pepper to taste",
      "Croutons for topping (optional)"
    ],
    instructions: [
      "Wash and dry all the greens thoroughly.",
      "In a large bowl, combine mixed greens, cucumber, cherry tomatoes, and onion.",
      "In a small bowl, whisk together olive oil, lemon juice, honey, salt, and pepper to make the dressing.",
      "Pour the dressing over the salad just before serving.",
      "Toss gently to coat all ingredients evenly.",
      "Top with olives and croutons if desired. Serve fresh!"
    ]
  },
  {
    name: "Homemade Pizza",
    rating: 4.9,
    stars: "★★★★★",
    prepTime: "20 mins (+ 1 hour rising time)",
    cookTime: "15 mins",
    servings: "2-3",
    ingredients: [
      "2 cups all-purpose flour",
      "1 teaspoon yeast",
      "1 teaspoon sugar",
      "1/2 cup warm water",
      "2 tablespoons olive oil",
      "1 cup pizza sauce",
      "2 cups mozzarella cheese",
      "Toppings: olives, bell peppers, onions, corn",
      "Italian herbs and oregano",
      "Salt to taste"
    ],
    instructions: [
      "Mix yeast, sugar, and warm water. Let it sit for 5 minutes until frothy.",
      "In a large bowl, combine flour and salt. Add yeast mixture and olive oil.",
      "Knead into a smooth dough. Cover and let it rise for 1 hour.",
      "Preheat oven to 220°C (425°F).",
      "Roll out the dough into a circle and place on a greased baking tray.",
      "Spread pizza sauce evenly, leaving a border for the crust.",
      "Add mozzarella cheese and your favorite toppings.",
      "Sprinkle Italian herbs and oregano on top.",
      "Bake for 12-15 minutes until cheese is bubbly and crust is golden. Slice and enjoy!"
    ]
  },
  {
    name: "Hot & Sour Soup",
    rating: 4.6,
    stars: "★★★★☆",
    prepTime: "10 mins",
    cookTime: "15 mins",
    servings: "3-4",
    ingredients: [
      "4 cups vegetable broth",
      "1 cup mushrooms, sliced",
      "1/2 cup tofu, cubed",
      "1/4 cup bamboo shoots",
      "2 tablespoons soy sauce",
      "2 tablespoons vinegar",
      "1 tablespoon chili sauce",
      "1 tablespoon cornstarch mixed with 2 tablespoons water",
      "1 egg, beaten",
      "2 green onions, chopped",
      "Salt and white pepper to taste"
    ],
    instructions: [
      "In a large pot, bring vegetable broth to a boil.",
      "Add mushrooms, tofu, and bamboo shoots. Cook for 5 minutes.",
      "Add soy sauce, vinegar, and chili sauce. Stir well.",
      "Pour in the cornstarch mixture while stirring to thicken the soup.",
      "Slowly drizzle beaten egg into the soup while stirring to create egg ribbons.",
      "Season with salt and white pepper.",
      "Garnish with chopped green onions. Serve hot!"
    ]
  },
  {
    name: "Chocolate Brownie",
    rating: 4.9,
    stars: "★★★★★",
    prepTime: "15 mins",
    cookTime: "25 mins",
    servings: "8-10 pieces",
    ingredients: [
      "1/2 cup butter, melted",
      "1 cup sugar",
      "2 eggs",
      "1 teaspoon vanilla extract",
      "1/3 cup cocoa powder",
      "1/2 cup all-purpose flour",
      "1/4 teaspoon salt",
      "1/4 teaspoon baking powder",
      "1/2 cup chocolate chips (optional)"
    ],
    instructions: [
      "Preheat oven to 175°C (350°F). Grease an 8x8 inch baking pan.",
      "In a bowl, mix melted butter and sugar until well combined.",
      "Beat in eggs one at a time, then add vanilla extract.",
      "In a separate bowl, sift together cocoa powder, flour, salt, and baking powder.",
      "Gradually fold the dry ingredients into the wet mixture.",
      "Fold in chocolate chips if using.",
      "Pour batter into the prepared pan and spread evenly.",
      "Bake for 20-25 minutes. Don't overbake - a toothpick should come out with moist crumbs.",
      "Let cool before cutting into squares. Serve with ice cream!"
    ]
  },
  {
    name: "Fluffy Pancakes",
    rating: 4.8,
    stars: "★★★★★",
    prepTime: "5 mins",
    cookTime: "15 mins",
    servings: "4 pancakes",
    ingredients: [
      "1 cup all-purpose flour",
      "2 tablespoons sugar",
      "2 teaspoons baking powder",
      "1/2 teaspoon salt",
      "1 cup milk",
      "1 egg",
      "2 tablespoons melted butter",
      "Butter for cooking",
      "Maple syrup for serving",
      "Fresh berries for topping (optional)"
    ],
    instructions: [
      "In a large bowl, whisk together flour, sugar, baking powder, and salt.",
      "In another bowl, beat egg and add milk and melted butter.",
      "Pour wet ingredients into dry ingredients and mix until just combined (don't overmix).",
      "Heat a non-stick pan over medium heat and add a little butter.",
      "Pour 1/4 cup batter for each pancake onto the pan.",
      "Cook until bubbles form on the surface, then flip and cook until golden brown.",
      "Stack pancakes on a plate.",
      "Serve hot with butter, maple syrup, and fresh berries!"
    ]
  },
  {
    name: "Fruit Smoothie",
    rating: 4.7,
    stars: "★★★★☆",
    prepTime: "5 mins",
    cookTime: "0 mins",
    servings: "2",
    ingredients: [
      "1 banana, frozen",
      "1 cup mixed berries (strawberries, blueberries)",
      "1 cup milk or yogurt",
      "1 tablespoon honey",
      "1/2 cup orange juice",
      "Ice cubes (optional)",
      "Fresh mint for garnish (optional)"
    ],
    instructions: [
      "Add frozen banana and mixed berries to a blender.",
      "Pour in milk or yogurt and orange juice.",
      "Add honey for sweetness.",
      "Add ice cubes if using fresh fruits instead of frozen.",
      "Blend on high speed until smooth and creamy.",
      "Pour into glasses and garnish with fresh mint or berries.",
      "Serve immediately for the best flavor!"
    ]
  },
  {
    name: "Veg Biryani",
    rating: 4.9,
    stars: "★★★★★",
    prepTime: "20 mins",
    cookTime: "30 mins",
    servings: "4",
    ingredients: [
      "2 cups basmati rice",
      "2 cups mixed vegetables (carrots, beans, peas, potatoes)",
      "1 large onion, sliced",
      "2 tomatoes, chopped",
      "1/2 cup yogurt",
      "3 tablespoons biryani masala",
      "1 teaspoon garam masala",
      "4 cloves garlic, minced",
      "1 inch ginger, grated",
      "Fresh mint and coriander leaves",
      "3 tablespoons ghee or oil",
      "Salt to taste",
      "Saffron soaked in warm milk (optional)"
    ],
    instructions: [
      "Wash and soak rice for 20 minutes. Boil rice until 70% cooked. Drain and set aside.",
      "Heat ghee in a large pot. Fry sliced onions until golden brown.",
      "Add ginger-garlic paste and sauté for a minute.",
      "Add chopped vegetables and cook for 5 minutes.",
      "Add tomatoes, biryani masala, garam masala, salt, and yogurt. Mix well.",
      "Cook vegetables until tender.",
      "Layer half the rice over the vegetables, then sprinkle mint and coriander leaves.",
      "Add remaining rice and pour saffron milk on top.",
      "Cover with a tight lid and cook on low heat for 15 minutes (dum cooking).",
      "Gently mix before serving. Serve hot with raita!"
    ]
  },
  {
    name: "Hakka Noodles",
    rating: 4.8,
    stars: "★★★★★",
    prepTime: "10 mins",
    cookTime: "10 mins",
    servings: "2",
    ingredients: [
      "200g noodles",
      "1 cup mixed vegetables (cabbage, carrots, bell peppers)",
      "2 tablespoons soy sauce",
      "1 tablespoon vinegar",
      "1 tablespoon chili sauce",
      "2 cloves garlic, minced",
      "1 inch ginger, grated",
      "2 green onions, chopped",
      "2 tablespoons oil",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Boil noodles according to package instructions. Drain and toss with a little oil.",
      "Heat oil in a wok or large pan over high heat.",
      "Add minced garlic and grated ginger. Stir-fry for 30 seconds.",
      "Add all vegetables and stir-fry for 2-3 minutes until slightly tender but still crunchy.",
      "Add soy sauce, vinegar, and chili sauce. Mix well.",
      "Add boiled noodles and toss everything together on high heat.",
      "Season with salt and pepper.",
      "Garnish with chopped green onions. Serve hot!"
    ]
  },
  {
    name: "Club Sandwich",
    rating: 4.6,
    stars: "★★★★☆",
    prepTime: "10 mins",
    cookTime: "5 mins",
    servings: "2",
    ingredients: [
      "6 slices of bread",
      "4 cheese slices",
      "1 large tomato, sliced",
      "1 cucumber, sliced",
      "4 lettuce leaves",
      "4 tablespoons mayonnaise",
      "2 tablespoons butter",
      "Salt and pepper to taste",
      "Potato chips for serving"
    ],
    instructions: [
      "Toast all bread slices lightly until golden.",
      "Spread butter on one side of each toast.",
      "Spread mayonnaise on the other side of each toast.",
      "For each sandwich, start with one slice: add lettuce, tomato slices, salt, and pepper.",
      "Place a cheese slice on top.",
      "Add the second toast slice, then add cucumber slices and another cheese slice.",
      "Top with the third toast slice.",
      "Secure with toothpicks and cut diagonally into triangles.",
      "Serve with potato chips and ketchup!"
    ]
  },
  {
    name: "Vanilla Ice Cream",
    rating: 4.8,
    stars: "★★★★★",
    prepTime: "10 mins (+ 6 hours freezing)",
    cookTime: "0 mins",
    servings: "4-6",
    ingredients: [
      "2 cups heavy cream",
      "1 cup whole milk",
      "3/4 cup sugar",
      "2 teaspoons vanilla extract",
      "Pinch of salt",
      "Optional toppings: chocolate syrup, nuts, sprinkles"
    ],
    instructions: [
      "In a mixing bowl, whisk together cream, milk, sugar, vanilla extract, and salt.",
      "Whisk until sugar is completely dissolved (about 3-4 minutes).",
      "Pour the mixture into a freezer-safe container.",
      "Cover and freeze for 45 minutes.",
      "Remove and stir vigorously with a fork to break up ice crystals.",
      "Repeat this process every 30 minutes for 3-4 hours until creamy.",
      "Once fully frozen and creamy, it's ready to serve!",
      "Scoop into bowls and add your favorite toppings. Enjoy!"
    ]
  }
];

// Original random recipe function
function showRandomRecipe() {
  const recipes = [
    "🍝 Try making creamy Alfredo pasta tonight!",
    "🍔 How about a healthy veggie burger?",
    "🥗 Make a colorful salad with honey dressing!",
    "🍕 Try homemade pizza with your favorite toppings!",
    "🍩 Sweet tooth? Make chocolate donuts today!"
  ];

  const randomRecipe = recipes[Math.floor(Math.random() * recipes.length)];
  document.getElementById("random-recipe").textContent = randomRecipe;
}

// Show recipe detail in modal
function showRecipeDetail(index) {
  const recipe = recipeData[index];
  const modal = document.getElementById("recipe-modal");
  
  document.getElementById("modal-title").textContent = recipe.name;
  document.getElementById("modal-stars").textContent = recipe.stars;
  document.getElementById("modal-rating-text").textContent = recipe.rating + "/5";
  document.getElementById("modal-prep-time").textContent = recipe.prepTime;
  document.getElementById("modal-cook-time").textContent = recipe.cookTime;
  document.getElementById("modal-servings").textContent = recipe.servings;
  
  // Populate ingredients
  const ingredientsList = document.getElementById("modal-ingredients");
  ingredientsList.innerHTML = "";
  recipe.ingredients.forEach(ingredient => {
    const li = document.createElement("li");
    li.textContent = ingredient;
    ingredientsList.appendChild(li);
  });
  
  // Populate instructions
  const instructionsList = document.getElementById("modal-instructions");
  instructionsList.innerHTML = "";
  recipe.instructions.forEach(instruction => {
    const li = document.createElement("li");
    li.textContent = instruction;
    instructionsList.appendChild(li);
  });
  
  modal.style.display = "block";
}

// Close recipe detail modal
function closeRecipeDetail() {
  document.getElementById("recipe-modal").style.display = "none";
}

// Close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById("recipe-modal");
  if (event.target == modal) {
    modal.style.display = "none";
  }
}