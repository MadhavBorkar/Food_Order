const foodItems = [
  { "id": 1, "name": "Cheeseburger", "price": 5.99, "imgSrc": "https://cdn.pixabay.com/photo/2014/10/23/18/05/burger-500054_1280.jpg" },
  { "id": 2, "name": "Pizza", "price": 8.99, "imgSrc": "https://cdn.pixabay.com/photo/2017/12/09/08/18/pizza-3007395_1280.jpg" },
  { "id": 3, "name": "Tacos", "price": 3.99, "imgSrc": "https://cdn.pixabay.com/photo/2017/05/07/08/56/tacos-2299024_1280.jpg" },
    { "id": 4, "name": "Sushi", "price": 11.99, "imgSrc": "https://cdn.pixabay.com/photo/2017/05/07/08/56/sushi-2299023_1280.jpg" },
    { "id": 5, "name": "Pasta", "price": 9.99, "imgSrc": "https://cdn.pixabay.com/photo/2016/03/05/19/02/hamburger-1238246_1280.jpg" },
    { "id": 6, "name": "Fried Chicken", "price": 7.99, "imgSrc": "https://cdn.pixabay.com/photo/2016/10/25/12/28/chicken-1764475_1280.jpg" },
    { "id": 7, "name": "Grilled Cheese Sandwich", "price": 4.99, "imgSrc": "https://cdn.pixabay.com/photo/2017/06/02/18/24/sandwich-2365324_1280.jpg" },
    { "id": 8, "name": "Steak", "price": 15.99, "imgSrc": "https://cdn.pixabay.com/photo/2015/03/26/09/54/meat-690955_1280.jpg" },
    { "id": 9, "name": "Caesar Salad", "price": 6.99, "imgSrc": "https://cdn.pixabay.com/photo/2016/10/30/05/44/salad-1786326_1280.jpg" },
    { "id": 10, "name": "Fish and Chips", "price": 8.49, "imgSrc": "https://cdn.pixabay.com/photo/2017/03/23/19/57/fish-and-chips-2167905_1280.jpg" },
    { "id": 11, "name": "Ramen", "price": 9.49, "imgSrc": "https://cdn.pixabay.com/photo/2017/08/06/19/27/noodles-2593667_1280.jpg" },
    { "id": 12, "name": "Burrito", "price": 7.49, "imgSrc": "https://cdn.pixabay.com/photo/2017/05/23/22/36/burrito-2338818_1280.jpg" },
    { "id": 13, "name": "Pho", "price": 8.99, "imgSrc": "https://cdn.pixabay.com/photo/2018/06/18/16/05/pho-3483407_1280.jpg" },
    { "id": 14, "name": "Pad Thai", "price": 9.99, "imgSrc": "https://cdn.pixabay.com/photo/2017/01/20/15/06/pad-thai-1998482_1280.jpg" },
    { "id": 15, "name": "Gyro", "price": 6.49, "imgSrc": "https://cdn.pixabay.com/photo/2017/06/02/18/24/kebab-2365325_1280.jpg" },
    { "id": 16, "name": "Ice Cream", "price": 3.99, "imgSrc": "https://cdn.pixabay.com/photo/2017/01/20/15/06/ice-cream-1998484_1280.jpg" },
    { "id": 17, "name": "Smoothie", "price": 4.99, "imgSrc": "https://cdn.pixabay.com/photo/2017/08/06/19/27/smoothie-2593666_1280.jpg" },
    { "id": 18, "name": "Apple Pie", "price": 4.49, "imgSrc": "https://cdn.pixabay.com/photo/2016/11/29/12/54/apple-pie-1869583_1280.jpg" },
    { "id": 19, "name": "Chocolate Cake", "price": 5.49, "imgSrc": "https://cdn.pixabay.com/photo/2017/01/20/15/06/cake-1998481_1280.jpg" },
    { "id": 20, "name": "Pancakes", "price": 4.99, "imgSrc": "https://cdn.pixabay.com/photo/2017/05/07/08/56/pancakes-2299022_1280.jpg" },
    { "id": 21, "name": "Cupcake", "price": 2.99, "imgSrc": "https://cdn.pixabay.com/photo/2017/01/20/15/06/cupcake-1998480_1280.jpg" },
    { "id": 22, "name": "Crepes", "price": 5.99, "imgSrc": "https://cdn.pixabay.com/photo/2017/05/23/22/36/crepes-2338819_1280.jpg" },
    { "id": 23, "name": "Club Sandwich", "price": 6.99, "imgSrc": "https://cdn.pixabay.com/photo/2016/03/05/19/02/sandwich-1238247_1280.jpg" },
    { "id": 24, "name": "Falafel", "price": 5.49, "imgSrc": "https://cdn.pixabay.com/photo/2017/05/23/22/36/falafel-2338820_1280.jpg" },
    { "id": 25, "name": "Curry", "price": 9.49, "imgSrc": "https://cdn.pixabay.com/photo/2018/04/13/17/14/curry-3315432_1280.jpg" }
  ];  
  
  const menu = document.getElementById("menu");
  const searchbar = document.getElementById("searchbar");
let cart = [];

function renderMenu(items) {
  menu.innerHTML = "";
  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${item.img}"alt="${item.name}"onerror="this.onerror=null; this.src='./asset/pizza.jpg';">
      <div class="card-info">
        <p>${item.name}</p>
        <p>₹${item.price}</p>
      </div>
      <button class="add-btn">+</button>
    `;

    card.querySelector(".add-btn").addEventListener("click", () => {
      addToCart(item);
    });

    menu.appendChild(card);
  });
}

renderMenu(foodItems);

searchbar.addEventListener("input", () => {
  const value = searchbar.value.toLowerCase();
  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    const text = card.textContent.toLowerCase();
    card.style.display = text.includes(value) ? "block" : "none";
  });
});

function addToCart(item) {
  const existing = cart.find(i => i.id === item.id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  renderCart();
  updateCartCount();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  renderCart();
  updateCartCount();
}

function renderCart() {
  const cartItemsEl = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");

  cartItemsEl.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <span>${item.name} - ₹${item.price}</span>
      <div class="qty-controls">
        <button class="minus">-</button>
        <span>${item.qty}</span>
        <button class="plus">+</button>
      </div>
    `;

    div.querySelector(".minus").onclick = () => changeQty(item.id, -1);
    div.querySelector(".plus").onclick = () => changeQty(item.id, 1);

    cartItemsEl.appendChild(div);
  });

  cartTotalEl.textContent = total;
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartCount").textContent = count;
}

const cartBtn = document.getElementById("cartBtn");
const cartOverlay = document.getElementById("cartOverlay");
const closeCartBtn = document.getElementById("closeCartBtn");
const placeOrderBtn = document.getElementById("placeOrderBtn");
const paymentMethodEl = document.getElementById("paymentMethod");

cartBtn.addEventListener("click", () => {
  cartOverlay.classList.remove("hidden");
});

closeCartBtn.addEventListener("click", () => {
  cartOverlay.classList.add("hidden");
});

placeOrderBtn.addEventListener("click", () => {
  if (!cart.length) {
    alert("Your cart is empty!");
    return;
  }

  if (!paymentMethodEl.value) {
    alert("Please select a payment method!");
    return;
  }

  alert(
    `✅ Order placed successfully!\n\nItems: ${cart.length}\nTotal: ₹${document.getElementById("cartTotal").innerText}\nPayment: ${paymentMethodEl.value}`
  );

  cart = [];
  renderCart();
  updateCartCount();
  paymentMethodEl.value = "";
  cartOverlay.classList.add("hidden");
});






/* *********************************************************/
function TakeOrder() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const burgers = ["Cheese Burger", "Veg Burger", "Chicken Burger", "Double Patty Burger"];
        const order = {
          items: Array.from({ length: 3 }, () =>
            burgers[Math.floor(Math.random() * burgers.length)]
          )
        };
        resolve(order);
      } catch (err) {
        reject("Failed to take order");
      }
    }, 2500);
  });
}

function orderPrep(order) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve({ ...order, order_status: true, paid: false });
      } catch (err) {
        reject("Order preparation failed");
      }
    }, 1500);
  });
}

function payOrder(order) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve({ ...order, order_status: true, paid: true });
      } catch (err) {
        reject("Payment failed");
      }
    }, 1000);
  });
}

function thankyouFnc() {
  alert("✅ Thank you for visit here!");
}

TakeOrder()
  .then(order => {
    console.log("Order Taken:", order);
    return orderPrep(order);
  })
  .then(orderStatus => {
    console.log("Order Prepared:", orderStatus);
    return payOrder(orderStatus);
  })
  .then(paymentStatus => {
    console.log("Payment Done:", paymentStatus);
    if (paymentStatus.paid) thankyouFnc();
  })
  .catch(error => {
    console.error("❌ Order Failed:", error);
    alert("Something went wrong while placing your order!");
  });
