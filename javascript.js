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
    quantityCell.textContent = item.quantity;
    
    const statusCell = document.createElement("td");
    statusCell.textContent = item.status;

    row.append(nameCell, quantityCell, statusCell);
    table.appendChild(row);
  });
}

// Simulates the fridge scanning its contents
function scanFridge() {
  const addedItems = scannedInventory.filter(scanned => !inventory.some(item => item.name === scanned.name));
  message += "New items detected: " + (addedItems.map(item => item.name).join(", ") || "None");
  const removedItems = inventory.filter(item => !scannedInventory.some(scanned => scanned.name === item.name));

  inventory = scannedInventory.map(item => ({ ...item }));

  displayInventory();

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
function buildMealPlan() {
  return recipes.map(recipe => {
    const available = getAvailableIngredients(recipe);
    const missing = recipe.ingredients.filter(ingredient => !available.includes(ingredient));
    return { ...recipe, available, missing };
  });
}

function generateMealPlan() {
  const mealPlan = buildMealPlan();
  displayMealPlan(mealPlan);
  generateGroceryList(mealPlan);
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
  planSection.innerHTML = `
  <div class="card-header">
    <h3>Your Meal Plan</h3>
    <span>Automatically generated</span>
  </div>

  {mealPlan.map((meal, index) => `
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
        ).join("")}
  planSection.querySelectorAll(".view-meal-btn").forEach(button => {
            button.addEventListener("click", () => {
                viewMeal(Number(button.dataset.index));
            });
        });
}

// displays individual meal infromation
function viewMeal(index) {
  const meal = buildMealPlan()[index];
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
  const missingItems = [];

  mealPlan.forEach(meal => {
    meal.missing.forEach(ingredient => {
      if (!missingItems.includes(ingredient)) {
        missingItems.push(ingredient);
      }
    });
  });

  groceryList = missingItems;
  updateDashboard();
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

function updateDashboard() {
  const cards = document.querySelectorAll(".kpi-grid .card");
  cards[0].querySelector("strong").textContent = `${groceryList.length} ${groceryList.length === 1 ? "Item" : "Items"}`;
  <h3>Alerts &amp; Notifications</h3>
  <a href="ActivityLog.html" class="pill-btn">See All &rarr;</a>

  const expiringItems = inventory.filter(item => item.status.toLowerCase().includes("expires"));
  cards[1].querySelector("strong").textContent = `${expiringItems.length} Expiring Soon`;
}

// update will alert based on current inventory
function displayAlerts() {
  const alertSection = document.querySelectorAll(".main-content > .card")[0];
  const expiringItems = inventory.filter(item => item.status.toLowerCase().includes("expires"));

  alertSection.innerHTML = `
    <div class="card-header">
      <h3>Alerts & Notifications</h3>
    </div>

    ${expiringItems.length > 0
      ? expiringItems.map(item=> `
      <div class="alert-item">
          <div>
              <strong>${item.name} ${item.status}.</strong>
              <p><small>Consider using it in an upcoming meal!</small></p>
          </div>
      </div> `).join("")
      : "<p>No food expiration alerts right now.</p>"
    }
    <div class="alert-item">
            <div>
                <strong>Your meal plan has been updated.</strong>
                <p><small>Recipes are based on your current inventory.</small></p>
            </div>
        </div>
    `;
}

// -------------------------
// Phone sync & privacy
// -------------------------

// simulate sending updates to mobile app
function syncWithPhone() {
  alert(
    "Synchronization complete!\n\n" +
    "Your phone has received:\n" +
    "- Updated refrigerator inventory\n" +
    "- Your generated meal plan\n" +
    "- Your automatic grocery list\n" +
    "- Food expiration reminders"
  );
}

// privacy zone setting
function privacy() {
  const checkbox = document.querySelector(".privacy-toggle input");

  if (checkbox.checked) {
    alert("Privacy Zone enabled. Camera tracking is disabled.");
  } else {
    alert("Privacy Zone disabled. Camera tracking is enabled.");
  }
}

// ---------------
// quick actions
// ---------------

// simulate automatic fridge scanning
function startFridgeScan() {
  scanFridge();
}

// open a cooking guide
function startCookingGuide() {
  const mealPlan = generateMealPlan();
  viewMeal(0);
}

// simulate grocery ordering
function orderGroceries() {
  displayGroceryList();

  if (groceryList.length > 0) {
    alert("Your grocery list is ready for checkout!");
  }
}

// Internal fridge light control
function adjustLights() {
  const brightness = prompt("Enert refrigerator light brightness (0-100):");

  if(brightness === null) return;

  const level = Number(brightness);

  if (!Number.isInteger(level) || level < 0 || level > 100) {
    alert("Enter a number between 0 and 100.");
    return;
  }
  alert(`Refridgerator brightness set to ${level}%.`);
}

// drink dispenser
function dispenseDrink() {
  alert("Your drink is being dispensed!");
}


// -----------------------------
// connecting ervything to HTML
// -----------------------------

// display inital information
document.addEventListener("DOMContentLoaded", function () {
  displayInventory();
  generateMealPlan();
  displayAlerts();
  updateDashboard();

  // syn with phone button
  document.querySelector(".greeting-bar button").addEventListener("click", syncWithPhone);

  // grocery list card
  document.querySelector(".kpi-grid .card").addEventListener("click", displayGroceryList);

  // view recipe button
  document.querySelector(".recipe-btn").addEventListener("click", function () {
    viewMeal(0);
  });

  // privacy checkbox
  document.querySelector(".privacy-toggle input").addEventListener("change", privacy);

  //quick action buttons
  const actionButtons = document.querySelectorAll(".action-btn");

  // Button 1: Dispense Drink
    actionButtons[0].addEventListener("click", dispenseDrink);

  // Button 2: Adjust Lights
  actionButtons[1].addEventListener("click", adjustLights);

  // Button 3: Scan Barcode -> Scan Fridge
  actionButtons[2].textContent = "Scan Fridge";
  actionButtons[2].addEventListener("click", startFridgeScan);

  // Button 4: Update Quantity -> View Inventory
  actionButtons[3].textContent = "View Inventory";
  actionButtons[3].addEventListener("click", function () {
      alert("Current Refrigerator Inventory:\n\n" + inventory.map(item => `${item.name}: ${item.quantity} (${item.status})`).join("\n"));
  });

  // Button 5: Start Cooking Guide
  actionButtons[4].addEventListener("click", startCookingGuide);

  // Button 6: Order Groceries
  actionButtons[5].addEventListener("click", orderGroceries);

});
