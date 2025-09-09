// js/app.js
import { products } from "../data/products.js";
import { addItem, countItems, formatNaira } from "./cartManager.js";


const productGrid = document.getElementById("productGrid");
const navCartCount = document.getElementById("navCartCount");

const clothesGrid = document.getElementById("clothesGrid");
const gadgetsGrid = document.getElementById("gadgetsGrid");
const shoesGrid = document.getElementById("shoesGrid");
const accessoriesGrid = document.getElementById("accessoriesGrid");

//Generate random numbers
function pickFourRandomNumbers(arr){
  if (arr.length < 4){
    throw new Error("Array must contain at least 4 elements.");
  }
  const shuffled = arr.slice().sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 4);
}

const gadgetsId = [7, 8, 12];
const clothingsId = [1, 4, 11, 13, 14];
const shoesId = [0, 2, 6, 1, 11, 16, 18];
const accessoriesId = []

const numbers1 = pickFourRandomNumbers(gadgetsId);
const numbers2 = pickFourRandomNumbers(clothingsId);
const numbers3 = pickFourRandomNumbers(shoesId);
const numbers4 = pickFourRandomNumbers(accessoriesId);
console.log(numbers1);
console.log(numbers2);
console.log(numbers3);
console.log(numbers4);

function renderNavCount() {
  navCartCount.textContent = countItems();
}
function renderProducts() {

  clothesGrid.innerHTML = "";
  gadgetsGrid.innerHTML = "";
  shoesGrid.innerHTML = "";

  // Render product cards
  numbers2.forEach(p => {
    const clothes = document.createElement("article");
    clothes.className = "card product";
    clothes.innerHTML = `
      <div class = "image">
        <img src="${products[p].image}" alt="${products[p].name}">
      </div>
      <div class = "product-text">
        <h3>${products[p].name}</h3><br><span>${products[p].subCategory}</span>
        <p>${formatNaira(products[p].price)}</p>
        <button data-id="${products[p].id}">Add to Cart</button>
      </div>
    `;
    clothesGrid.appendChild(clothes);
  });

  numbers1.forEach(p => {
    const shoes = document.createElement("article");
    shoes.className = "card product";
    shoes.innerHTML = `
      <div class = "image">
        <img src="${products[p].image}" alt="${products[p].name}">
      </div>
      <div class = "product-text">
        <h3>${products[p].name}</h3><br><span>${products[p].subCategory}</span>
        <p>${formatNaira(products[p].price)}</p>
        <button data-id="${products[p].id}">Add to Cart</button>
      </div>
    `;
    shoesGrid.appendChild(shoes);
  });

  numbers3.forEach(p => {
    const gadgets = document.createElement("article");
    gadgets.className = "card product";
    gadgets.innerHTML = `
      <div class = "image">
        <img src="${products[p].image}" alt="${products[p].name}">
      </div>
      <div class = "product-text">
        <h3>${products[p].name}</h3><br><span>${products[p].subCategory}</span>
        <p>${formatNaira(products[p].price)}</p>
        <button data-id="${products[p].id}">Add to Cart</button>
      </div>
    `;
    gadgetsGrid.appendChild(gadgets);
  });

    numbers4.forEach(p => {
    const accessories = document.createElement("article");
    accessories.className = "card product";
    accessories.innerHTML = `
      <div class = "image">
        <img src="${products[p].image}" alt="${products[p].name}">
      </div>
      <div class = "product-text">
        <h3>${products[p].name}</h3><br><span>${products[p].subCategory}</span>
        <p>${formatNaira(products[p].price)}</p>
        <button data-id="${products[p].id}">Add to Cart</button>
      </div>
    `;
    accessoriesGrid.appendChild(accessories);
  });
}

// Handle Add to Cart
clothesGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-id]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const product = products.find(x => x.id === id);
  addItem(product, 1);
  renderNavCount();
  btn.textContent = "Added ✓";
  setTimeout(() => (btn.textContent = "Add to Cart"), 900);
});

shoesGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-id]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const product = products.find(x => x.id === id);
  addItem(product, 1);
  renderNavCount();
  btn.textContent = "Added ✓";
  setTimeout(() => (btn.textContent = "Add to Cart"), 900);
});

gadgetsGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-id]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const product = products.find(x => x.id === id);
  addItem(product, 1);
  renderNavCount();
  btn.textContent = "Added ✓";
  setTimeout(() => (btn.textContent = "Add to Cart"), 900);
});

accessoriesGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-id]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const product = products.find(x => x.id === id);
  addItem(product, 1);
  renderNavCount();
  btn.textContent = "Added ✓";
  setTimeout(() => (btn.textContent = "Add to Cart"), 900);
});


productGrid.addEventListener("click", (e) => {
  // Check if the clicked element is the button itself
  if (e.target.matches("button[data-id]")) {
    const btn = e.target;
    const id = Number(btn.dataset.id);
    const product = products.find(x => x.id === id);
    addItem(product, 1);
    renderNavCount();
    btn.textContent = "Added ✓";
    setTimeout(() => (btn.textContent = "Add to Cart"), 900);
  }
});




// Events: filter + search
//categoryFilter?.addEventListener("change", renderProducts);
//searchBox?.addEventListener("input", renderProducts);

// Initial render

renderProducts();
renderNavCount();
