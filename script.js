
const foods = [
  {
    id: 1,
    name: "Chicken Biryani",
    description: "Fragrant rice with tasty spices",
    price: 180,
    emoji: "🍛"
  },
  {
    id: 2,
    name: "Cheese Burger",
    description: "Juicy burger with melted cheese",
    price: 120,
    emoji: "🍔"
  },
  {
    id: 3,
    name: "Veg Pizza",
    description: "Cheesy pizza with fresh toppings",
    price: 250,
    emoji: "🍕"
  },
  {
    id: 4,
    name: "Grilled Sandwich",
    description: "Toasted sandwich with vegetables",
    price: 100,
    emoji: "🥪"
  },
  {
    id: 5,
    name: "Fried Rice",
    description: "Flavorful rice with vegetables",
    price: 150,
    emoji: "🍚"
  },
  {
    id: 6,
    name: "Noodles",
    description: "Hot noodles with vegetables",
    price: 130,
    emoji: "🍜"
  }
];

let cart = [];

const grid = document.getElementById("food-grid");

// Display food items
grid.innerHTML = foods.map(food => `
  <article class="food-card">
    <div class="food-picture">${food.emoji}</div>

    <div class="food-info">
      <h3>${food.name}</h3>
      <p>${food.description}</p>

      <div class="food-bottom">
        <span class="price">₹${food.price}</span>

        <button class="add-button"
          onclick="addToCart(${food.id})">
          + Add
        </button>
      </div>
    </div>
  </article>
`).join("");

// Add food to cart
function addToCart(id) {
  const item = cart.find(food => food.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({
      ...foods.find(food => food.id === id),
      qty: 1
    });
  }

  updateCart();
}

// Update cart
function updateCart() {
  const count = cart.reduce(
    (sum, item) => sum + item.qty, 0
  );

  document.getElementById("cart-count").textContent = count;

  document.getElementById("cart-items").innerHTML =
    cart.length
      ? cart.map(item => `
        <div class="cart-row">
          <span>${item.emoji} ${item.name} × ${item.qty}</span>
          <span>
            ₹${item.price * item.qty}
            <button onclick="removeItem(${item.id})">
              Remove
            </button>
          </span>
        </div>
      `).join("")
      : "<p>Your cart is empty.</p>";

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  );

  document.getElementById("cart-total").textContent =
    "₹" + total;
}

// Remove food item
function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// Open cart
function showCart() {
  updateCart();
  document.getElementById("cart-modal")
    .classList.add("open");
}

// Close cart
function hideCart() {
  document.getElementById("cart-modal")
    .classList.remove("open");
}

// Close when clicking outside
function closeCart(event) {
  if (event.target.id === "cart-modal") {
    hideCart();
  }
}

// Demo checkout
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  alert("Demo order placed successfully!");

  cart = [];
  updateCart();
  hideCart();
}

// Initial cart update
updateCart();

