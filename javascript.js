// ----------------------
// Inventory & Fridge Scanning
// ----------------------
let inventory = [
  { name: "Milk", quantity: "1 carton", status: "Fresh"},
  { name: "Spinach", quantity: "1 bag", status: "Expires in 2 days"},
  { name: "Raspberries", quantity: "1 container", status: "Expires today"},
  { name: "Eggs", quantity: "12 count", status: "Fresh"},
  { name: "Cheese", quantity: "1 block", status: "Fresh"}
];  // inital inventory 

// Example of what fridge will detect during a scan
const scannedInventory = [
  { name: "Milk", quantity: "1 carton", status: "Fresh" },
  { name: "Spinach", quantity: "1 bag", status: "Expires in 2 days" },
  { name: "Eggs", quantity: "6 count", status: "Fresh" },
  { name: "Cheese", quantity: "1 block", status: "Fresh" },
  { name: "Chicken", quantity: "2 breasts", status: "Fresh" },
  { name: "Bell Peppers", quantity: "2", status: "Fresh" },
  { name: "Broccoli", quantity: "1 head", status: "Fresh" },
  { name: "Garlic", quantity: "1 bulb", status: "Fresh" }
];

// display inventory to HTML Table
function displayInventory() {
  const table = document.querySelector(".inventory-table");
  table.innerHTML = "";

  inventory.forEach((item, index) => {
    const row = document.createElement("tr");
    
    const nameCell = document.createElement("td");
    nameCell.textContent = item.name;
    
    const quantityCell = document.createElement("td");
    quantityCell.textContent = item.quanity;
    
    const statusCell = document.createElement("td");
    statusCell.textContent = item.status;

    row.append(nameCell, quantityCell, statusCell);
    table.appendChild(row);
  });
}

// Simulates the fridge scanning its contents
fucntion scnaFridge() {
  const addedItems = scannedInventory.filter(scanned => !inventory.some(item => item.name === scanned.name));
  const removeItems = iventory.filter(item => !scannedIventory.some(scanned => scanned.name === item.name));

  inventory = scannedInventory.map(item => ({ ...item }));

  displayIventory();

  //updates other applicaiton information
  generateMealPlan();
  updateDashboard();
  displayAlerts();

  let message = "Fridge scan complete!\n\n";
  message += "\n\nItems no longer detected: " + (removedItems.map(item => item.name).join(", ") || "None");
  alert(message);
};

// ------------------------
// Automatic Mealplanning
// ------------------------

// Predefined recipes
const recipes = [
    {
        name: "Chicken Stir Fry",
        ingredients: ["Chicken", "Bell Peppers", "Broccoli", "Garlic"],
        instructions: [
            "Cut chicken and vegetables into pieces.",
            "Cook chicken in a pan.",
            "Add vegetables and garlic.",
            "Cook until everything is ready."
        ]
    },
    {
        name: "Spinach and Cheese Omelet",
        ingredients: ["Eggs", "Spinach", "Cheese"],
        instructions: [
            "Whisk the eggs.",
            "Cook spinach in a pan.",
            "Add eggs and cheese.",
            "Fold the omelet and serve."
        ]
    },
    {
        name: "Berry Breakfast Bowl",
        ingredients: ["Berries", "Milk"],
        instructions: [
            "Place berries in a bowl.",
            "Add milk.",
            "Mix and serve."
        ]
    }
];

// checks which ingredients are available
function getAvailableIngredients(recipe) {
  return recipe.ingredients.filter(ingredient => inventory.some(item => item.name.toLowerCase() === ingredient.toLowerCase()));
}

// generates meal plan based on inventory
function generateMealPlan() {
  const mealPlan = recipes.map(recipes => {
    const available = getAvailableIngredients(recipe);
    const missing = recipe.ingredients.filter(ingredient => !available.includes(ingredient));
  return {
      ...recipe,
      available,
      missing
    };
  });

  displayMealPlan(mealPlan);
  generateGrocery(mealPlan);
  
  return mealPlan;
}

// displays made meal plan
function displayMealPlan(mealPlan) {
  let planSection = document.querySelector("#meal-plan");

  if (!planSection) {
    planSection = document.createElement("section");

    planSection.id = "meal-plan";
    planSection.className = "card";

    document.querySelector(".main-content").appendChild(planSection);
  }
  planSection.innerHTML = 
  <div class="card-header">
    <h3>Your Meal Plan</h3>
    <span>Automatically generated</span>
  </div>

  ${mealPlan.map((meal, index) => `
            <div class="alert-item">
                <div>
                    <strong>${meal.name}</strong>
                    <p><small>
                        ${meal.available.length} of
                        ${meal.ingredients.length} ingredients available
                    </small></p>
                </div>

                <button class="view-meal-btn" data-index="${index}">
                    View Meal
                </button>
            </div>
        `).join("")};
  planSection.querySelectorAll(".view-meal-btn").forEach(button => {
            button.addEventListener("click", () => {
                viewMeal(Number(button.dataset.index));
            });
        });
}

// displays individual meal infromation
fucntion viewMeal(index) {
  const meal = generateMealPlan()[index];
  const instructions = meal.instructions.map((step, index) => `${index+1}. ${step}`).join("\n");

  alert(
    `${meal.name}\n\n` +
    `Available ingredients:\n${meal.available.join(", ") || "None"}\n\n` +
    `Missing ingredients:\n${meal.missing.join(", ") || "None"}\n\n` +
    `Instructions:\n${instructions}`
  );
}

// ------------------------
// Automatic Grocery List
// ------------------------

let groceryList = [];

// generated grocery list from meal plan
function generateGroceryList(mealPlan) {
  const missingItem = [];

  mealPlan.forEach(meal => {
    meal.missing,forEach(ingredient => {
      if (!missingItems.includes(ingredient)) {
        missingItems.push(ingredient);
      }
    });
  });

  groceryList = missingItems;
  updateDashBoard();
}

// Displays grocery list
function displayGroceryList() {
  if(groceryList.length === 0) {
    alert("Your grocery list is empty!");
    return;
  }

  const message = groceryList.map((item, index) => `${index+1}. ${item}`).join("\n");
  alert("Grocery List\n\n" + message);
}

// ---------------------------------
// Alerts/Notifications
// ---------------------------------












