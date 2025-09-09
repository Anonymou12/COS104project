import { products } from "../data/products.js";
import { addItem, countItems, formatNaira } from "./cartManager.js";

const productGrid = document.getElementById("productGrid");
const navCartCount = document.getElementById("navCartCount");
const mainCategoryFilter = document.getElementById("mainCategoryFilter");
const subCategoryFilter = document.getElementById("subCategoryFilter");
const subCategoryLabel = document.querySelector("label[for='subCategoryFilter']");
const searchBox = document.getElementById("searchBox");
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();

const subCategoriesMap = {
   Gadgets: ["Phones", "Laptops"],
   Clothes: ["Shirts", "Trousers", "Jackets"],
   Shoes: ["Sneakers", "Sandals", "Boots"],
   Accessories: ["Wireless Headphone", "Earbuds"]
};

function renderNavCount() {
   navCartCount.textContent = countItems();
}

function renderProducts() {
   productGrid.innerHTML = "";

   const selectedMainCategory = mainCategoryFilter.value;
   const selectedSubCategory = subCategoryFilter.value;
   const searchTerm = searchBox.value.toLowerCase();

   const filteredProducts = products.filter(p => {
    // Ensure product object and its properties exist to prevent errors
    if (!p || !p.name || !p.category || !p.subCategory) {
        return false;
    }

     const mainCategoryMatch = selectedMainCategory === "All" || p.category === selectedMainCategory;
     const subCategoryMatch = !selectedSubCategory || p.subCategory === selectedSubCategory;

     const searchMatch = p.name.toLowerCase().includes(searchTerm) || p.category.toLowerCase().includes(searchTerm) ||p.subCategory.toLowerCase().includes(searchTerm);

     return mainCategoryMatch && subCategoryMatch && searchMatch;
   });

   if (filteredProducts.length === 0) {
     productGrid.innerHTML = `<p class="muted">No products found.</p>`;
     return;
   }

   filteredProducts.forEach(p => {
     const card = document.createElement("article");
     card.className = "card product";
     card.innerHTML = `
        <div class="image">
          <img src="${p.image}" alt="${p.name}">
        </div>
        <div class="product-text">
          <h3>${p.name}</h3><br><span>${p.subCategory}</span>
          <p>${formatNaira(p.price)}</p>
          <button data-id="${p.id}">Add to Cart</button>
        </div>
     `;
     productGrid.appendChild(card);
   });
}

mainCategoryFilter?.addEventListener("change", () => {
   const selectedMainCategory = mainCategoryFilter.value;
   subCategoryFilter.innerHTML = ""; // Clear previous options
   subCategoryFilter.value = ""; // Reset value

   if (subCategoriesMap[selectedMainCategory]) {
     subCategoryLabel.classList.remove("hidden");
     const options = subCategoriesMap[selectedMainCategory];
     
     // Add an "All" option for the sub-category
     const allOption = document.createElement("option");
     allOption.value = ""; // Use an empty string for "All"
     allOption.textContent = "All";
     subCategoryFilter.appendChild(allOption);
     
     options.forEach(optionText => {
        const option = document.createElement("option");
        option.value = optionText;
        option.textContent = optionText;
        subCategoryFilter.appendChild(option);
     });
   } 
   else {
     subCategoryLabel.classList.add("hidden");
   }
   
   renderProducts();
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

subCategoryFilter?.addEventListener("change", renderProducts);
searchBox?.addEventListener("input", renderProducts);

renderProducts();
renderNavCount();