const data = [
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


  const searchbar=document.getElementById("searchbar");
  const menu = document.getElementById("menu");
  data.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
  
    card.innerHTML = `
      <img src="${item.imgSrc}" alt="${item.name}"onerror="this.onerror=null; this.src='./asset/pizza.jpg';">
      <div class="card-info">
        <p>${item.name}</p>
        <p>$${item.price}</p>
      </div>
      <button class="add-btn">+</button>
    `;
  
    menu.appendChild(card);
  });
  
  searchbar.addEventListener("input", () => {
    const value = searchbar.value.toLowerCase();
    const cards = document.querySelectorAll(".card");
  
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(value) ? "block" : "none";
    });
  });
  
/* ---------------- PART 2 ---------------- */
function takeOrder() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const burgers = data.filter(item =>
          item.name.toLowerCase().includes("burger")
        );

        const randomBurgers = burgers.sort(() => 0.5 - Math.random()).slice(0, 3);

        resolve({ items: randomBurgers });
      } catch (error) {
        reject("Error while taking order");
      }
    }, 2500);
  });
}

/* ---------------- PART 3 ---------------- */
function orderPrep(order) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ ...order, order_status: true, paid: false });
    }, 1500);
  });
}

/* ---------------- PART 4 ---------------- */
function payOrder(order) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ ...order, paid: true });
    }, 1000);
  });
}

/* ---------------- PART 5 ---------------- */
function thankyouFnc(order) {
  if (order.paid) {
    alert("🎉 Thank you for your order!");
  }
}

/* ---------------- PART 6 & 7 ---------------- */
async function handleOrder() {
  try {
    const order = await takeOrder();
    const prepared = await orderPrep(order);
    const paidOrder = await payOrder(prepared);
    thankyouFnc(paidOrder);
  } catch (error) {
    console.error("Order process failed:", error);
  }
}

/* Call this when user places order */
handleOrder();
