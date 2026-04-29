const container = document.querySelector("#cart-container") as HTMLDivElement;
const totalElement = document.querySelector("#total") as HTMLHeadingElement;
const clearBtn = document.querySelector("#clear-cart") as HTMLButtonElement;
const checkoutBtn = document.querySelector("#checkout") as HTMLButtonElement;

function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}

function saveCart(cart: any[]) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCart() {
  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = "<p>El carrito está vacío</p>";
    totalElement.textContent = "Total: $0";
    return;
  }

  container.innerHTML = cart.map((item: any) => `
    <div class="cart-card">
      <h3>${item.nombre}</h3>
      <p>Precio: $${item.precio}</p>
      <p>Cantidad: ${item.quantity}</p>

      <button class="btn-delete" data-id="${item.id}">
        Eliminar
      </button>
    </div>
  `).join("");

  calculateTotal(cart);
  addDeleteEvents();
}

function calculateTotal(cart: any[]) {
  const total = cart.reduce((acc, item) => acc + (item.precio * item.quantity), 0);
  totalElement.textContent = `Total: $${total}`;
}

function addDeleteEvents() {
  const buttons = document.querySelectorAll(".btn-delete");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      if (!id) return;

      removeFromCart(Number(id));
    });
  });
}

function removeFromCart(productId: number) {
  let cart = getCart();

  cart = cart.filter((item: any) => item.id !== productId);

  saveCart(cart);
  renderCart();
}

clearBtn.addEventListener("click", () => {
  localStorage.removeItem("cart");
  renderCart();
});

checkoutBtn.addEventListener("click", () => {
  alert("Compra realizada con éxito");
  localStorage.removeItem("cart");
  renderCart();
});

renderCart();