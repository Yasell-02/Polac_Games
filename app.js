const cards = [...document.querySelectorAll(".product-card")];
const categoryButtons = [...document.querySelectorAll(".category-card")];
const searchInput = document.getElementById("productSearch");
const sortSelect = document.getElementById("sortSelect");
const resultLabel = document.getElementById("resultLabel");
const emptyState = document.getElementById("emptyState");
const productGrid = document.getElementById("productGrid");
let activeCategory = "all";
let cart = 0;

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  let visible = cards.filter(card => {
    const categoryMatch = activeCategory === "all" || card.dataset.category === activeCategory;
    const searchMatch = card.dataset.name.toLocaleLowerCase("es").includes(query);
    return categoryMatch && searchMatch;
  });
  if (sortSelect.value === "low") visible.sort((a,b) => Number(a.dataset.price)-Number(b.dataset.price));
  if (sortSelect.value === "high") visible.sort((a,b) => Number(b.dataset.price)-Number(a.dataset.price));
  cards.forEach(card => card.hidden = !visible.includes(card));
  visible.forEach(card => productGrid.appendChild(card));
  resultLabel.textContent = `Mostrando ${visible.length} producto${visible.length === 1 ? "" : "s"}`;
  emptyState.hidden = visible.length !== 0;
}
categoryButtons.forEach(button => button.addEventListener("click", () => {
  activeCategory = button.dataset.filter;
  categoryButtons.forEach(item => item.classList.toggle("selected", item === button));
  renderProducts();
}));
searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);
document.querySelectorAll(".add-button").forEach(button => button.addEventListener("click", () => {
  cart += 1;
  document.getElementById("cartCount").textContent = cart;
  button.textContent = "✓";
  setTimeout(() => button.textContent = "+", 700);
}));
document.getElementById("searchToggle").addEventListener("click", () => {
  document.getElementById("searchBox").scrollIntoView({behavior:"smooth",block:"center"});
  searchInput.focus({preventScroll:true});
});
document.getElementById("menuToggle").addEventListener("click", () => {
  document.querySelector(".desktop-nav").classList.toggle("open");
});
document.querySelectorAll(".desktop-nav a").forEach(link => link.addEventListener("click", () => {
  document.querySelector(".desktop-nav").classList.remove("open");
}));
renderProducts();
