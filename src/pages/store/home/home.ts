import { PRODUCTS } from "../../../data/data";
import type { Product } from "../../../types/product";
import type { Categoria } from "../../../types/categoria";

const container = document.querySelector(
  "#products-container",
) as HTMLDivElement;
const searchInput = document.querySelector("#search-input") as HTMLInputElement;
const categoriesContainer = document.querySelector(
  "#categories-container",
) as HTMLUListElement;

function getUniqueCategories() {
  const categoriesMap = new Map<number, string>();

  PRODUCTS.forEach((product) => {
    product.categorias.forEach((cat: Categoria) => {
      categoriesMap.set(cat.id, cat.nombre);
    });
  });

  return Array.from(categoriesMap, ([id, nombre]) => ({ id, nombre }));
}

function renderProducts(products: Product[] = PRODUCTS) {
  container.innerHTML = products
    .map(
      (product: Product) => `
    <div class="product-card">

      <img src="/public/${product.imagen}" alt="${product.nombre}" />

      <div class="info">
        <h3>${product.nombre}</h3>
        <p>${product.descripcion}</p>
        <p><strong>Precio: $${product.precio}</strong></p>
      </div>

      <button data-id="${product.id}">
        Agregar
      </button>

    </div>
  `,
    )
    .join("");

  addEvents();
}

function renderCategories() {
  const categories = getUniqueCategories();

  categoriesContainer.innerHTML = `
    <li data-id="all">Todos</li>
    ${categories
      .map(
        (cat) => `
      <li data-id="${cat.id}">
        ${cat.nombre}
      </li>
    `,
      )
      .join("")}
  `;

  addCategoryEvents();
}

function addEvents() {
  const buttons = document.querySelectorAll("button");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      if (!id) return;

      addToCart(Number(id));
    });
  });
}

function addCategoryEvents() {
  const items = document.querySelectorAll("#categories-container li");

  items.forEach((item) => {
    item.addEventListener("click", () => {
      const id = item.getAttribute("data-id");

      if (id === "all") {
        renderProducts(PRODUCTS);
        return;
      }

      const filtered = PRODUCTS.filter((product) =>
        product.categorias.some((cat: Categoria) => cat.id === Number(id)),
      );

      renderProducts(filtered);
    });
  });
}

function addToCart(productId: number) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const cart = JSON.parse(localStorage.getItem("cart") || "[]");

  const existing = cart.find((item: any) => item.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      nombre: product.nombre,
      precio: product.precio,
      quantity: 1,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Producto agregado al carrito");
}

searchInput.addEventListener("input", () => {
  const text = searchInput.value.toLowerCase();

  const filtered = PRODUCTS.filter((product) =>
    product.nombre.toLowerCase().includes(text),
  );

  renderProducts(filtered);
});

renderProducts();
renderCategories();
