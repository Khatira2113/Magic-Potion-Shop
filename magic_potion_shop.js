// 🧪 The Magic Potion Shop - Console Adventure Game
// Author: [Your Name]
// Date: [Today's Date]

// -----------------------------
// 1️⃣ Start the Game
// -----------------------------
let playerName = prompt("Welcome, apprentice! What is your name?");
let playerAge = Number(prompt("How old are you?"));
let favoriteElement = prompt("Which element do you prefer? (fire, water, earth, air)");

alert(`Welcome ${playerName}! At ${playerAge}, you are ready to master the powers of ${favoriteElement}!`);

// -----------------------------
// 2️⃣ Stock Setup
// -----------------------------
let potions = ["Healing Potion", "Mana Elixir", "Invisibility Draft", "Fire Resistance"];
let potionStock = {
  "Healing Potion": { quantity: 5, price: 10 },
  "Mana Elixir": { quantity: 3, price: 15 },
  "Invisibility Draft": { quantity: 2, price: 25 },
  "Fire Resistance": { quantity: 4, price: 20 }
};

let gold = 0; // Player's earned gold

// -----------------------------
// 3️⃣ Customer Orders
// -----------------------------
for (let i = 0; i < 3; i++) {
  let customerArrives = prompt("A customer walks in! Take their order? (yes/no)").toLowerCase();

  if (customerArrives === "yes") {
    // Show potion menu using map()
    let menu = potions.map(p => `${p} - Price: ${potionStock[p].price} gold | Stock: ${potionStock[p].quantity}`).join("\n");
    alert(`Potion Menu:\n${menu}`);

    let order = prompt("Which potion would you like?").trim();
    order = order.charAt(0).toUpperCase() + order.slice(1).toLowerCase(); // Normalize input

    if (potionStock[order] && potionStock[order].quantity > 0) {
      potionStock[order].quantity--;
      gold += potionStock[order].price;
      alert(`Order complete! You earned ${potionStock[order].price} gold.`);
    } else {
      alert("Sorry, that potion is out of stock!");
    }
  } else {
    alert("The customer left without buying.");
  }
}

// -----------------------------
// 4️⃣ Brewing Potions
// -----------------------------
function brewPotion(potionName, amount) {
  potionName = potionName.charAt(0).toUpperCase() + potionName.slice(1).toLowerCase();
  if (potionStock[potionName]) {
    potionStock[potionName].quantity += amount;
    alert(`You brewed ${amount} of ${potionName}!`);
  } else {
    alert("That potion doesn't exist in our shop!");
  }
}

let brewCount = 0;
let maxBrews = 3;

while (brewCount < maxBrews) {
  let brewChoice = prompt("Would you like to brew a potion? (yes/no)").toLowerCase();
  if (brewChoice === "yes") {
    let brewName = prompt("Enter the name of the potion:");
    let brewAmount = Number(prompt("How many would you like to brew?"));
    brewPotion(brewName, brewAmount);
    brewCount++;
  } else {
    break;
  }
}

// -----------------------------
// 5️⃣ End of Day Report
// -----------------------------
let potionSummary = potions.map(p => `${p}: ${potionStock[p].quantity} left`).join("\n");

alert(`Great job, ${playerName}!
You earned ${gold} gold today.
Potions left in stock:
${potionSummary}
You brewed ${brewCount} times and served 3 customers.`);

// -----------------------------
// 🎁 Bonus Feature: Magic Book
// -----------------------------
let magicBook = {
  "Fireball": function() { alert("🔥 You cast Fireball! A burst of flames appears!"); },
  "Heal": function() { alert("✨ You cast Heal! Wounds are magically restored."); },
  "Invisibility": function() { alert("🌀 You vanish into thin air!"); }
};

let magicChoice = prompt("Would you like to cast a spell from the Magic Book? (yes/no)").toLowerCase();
if (magicChoice === "yes") {
  let spellList = Object.keys(magicBook).join(", ");
  let chosenSpell = prompt(`Choose a spell: ${spellList}`);
  if (magicBook[chosenSpell]) {
    magicBook[chosenSpell]();
  } else {
    alert("That spell is not in the book!");
  }
}

alert("🪄 The day ends... Master Zara is proud of your work!");
