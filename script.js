
const WHATSAPP_NUMBER = "573105161296";
const SUPABASE_URL = "https://losmnujkwdwoxdqvifna.supabase.co";
const SUPABASE_KEY = "sb_publishable_tRQ0Xrt8B3dRZeKasoNgIA_eDm7-qTC";

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const products = [
  {
    id: 1,
    name: "Audífonos Bluetooth Inalámbricos",
    category: "Tecnología",
    price: 89900,
    originalPrice: 119900,
    badge: "-25%",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 2,
    name: "Smartwatch Deportivo",
    category: "Tecnología",
    price: 149900,
    originalPrice: 179900,
    badge: "Oferta",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 3,
    name: "Cargador Rápido USB-C",
    category: "Accesorios",
    price: 49900,
    originalPrice: null,
    badge: "Nuevo",
    image: "https://images.unsplash.com/photo-1587033411391-5d9e51cce126?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 4,
    name: "Soporte Magnético para Auto",
    category: "Accesorios",
    price: 39900,
    originalPrice: null,
    badge: null,
    image: "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 5,
    name: "Altavoz Bluetooth Portátil",
    category: "Tecnología",
    price: 129900,
    originalPrice: 159900,
    badge: "-19%",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 6,
    name: "Lámpara LED Inteligente",
    category: "Hogar",
    price: 69900,
    originalPrice: null,
    badge: "Nuevo",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 7,
    name: "Organizador de Escritorio",
    category: "Hogar",
    price: 34900,
    originalPrice: null,
    badge: null,
    image: "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 8,
    name: "Mini Cámara de Seguridad",
    category: "Hogar",
    price: 109900,
    originalPrice: 139900,
    badge: "-21%",
    image: "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=700&q=85"
  }
];

const productGrid = document.getElementById("productGrid");
const cartButton = document.getElementById("cartButton");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");

let cart = JSON.parse(localStorage.getItem("drappyyCart")) || [];

const currency = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0
});

function formatPrice(price) {
  return currency.format(price);
}


function renderProducts(category = "Todos") {
  const visibleProducts =
    category === "Todos"
      ? products
      : products.filter((product) => product.category === category);

  productGrid.innerHTML = visibleProducts.map((product) => {
    return `
      <article class="product-card">
        ${product.badge ? `<span class="badge">${product.badge}</span>` : ""}
        <img
          class="product-image"
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >
        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <h3 class="product-name">${product.name}</h3>
          <div class="product-bottom">
            <div>
              <span class="product-price">${formatPrice(product.price)}</span>
              ${
                product.originalPrice
                  ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>`
                  : ""
              }
            </div>
            <button
              class="add-button"
              type="button"
              data-id="${product.id}"
              aria-label="Agregar ${product.name} al carrito"
            >+</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}


function saveCart() {
  localStorage.setItem("drappyyCart", JSON.stringify(cart));
}

function addToCart(productId) {
  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart();
  renderCart();
  openCart();
}

function changeQuantity(productId, change) {
  const item = cart.find((cartItem) => cartItem.id === productId);

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter((cartItem) => cartItem.id !== productId);
  }

  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  renderCart();
}

function renderCart() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const total = cart.reduce((sum, item) => {
    const product = products.find((productItem) => productItem.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  cartCount.textContent = count;
  cartTotal.textContent = formatPrice(total);

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-cart">Tu carrito está vacío.<br>Agrega productos para comenzar.</p>';
    checkoutButton.disabled = true;
    return;
  }

  checkoutButton.disabled = false;
  cartItems.innerHTML = cart
    .map((item) => {
      const product = products.find((productItem) => productItem.id === item.id);

      if (!product) return "";

      return `
        <div class="cart-item">
          <img src="${product.image}" alt="${product.name}">
          <div>
            <p class="cart-item-name">${product.name}</p>
            <span class="cart-item-price">${formatPrice(product.price)}</span>
            <div class="quantity">
              <button type="button" data-action="decrease" data-id="${product.id}" aria-label="Disminuir cantidad">−</button>
              <span>${item.quantity}</span>
              <button type="button" data-action="increase" data-id="${product.id}" aria-label="Aumentar cantidad">+</button>
            </div>
          </div>
          <button
            class="remove-item"
            type="button"
            data-action="remove"
            data-id="${product.id}"
          >Eliminar</button>
        </div>
      `;
    })
    .join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("visible");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("visible");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function checkout() {
  if (cart.length === 0) return;

  const lines = ["Hola, quiero realizar el siguiente pedido en Drappyy:"];
  let total = 0;

  cart.forEach((item) => {
    const product = products.find((productItem) => productItem.id === item.id);

    if (product) {
      const subtotal = product.price * item.quantity;
      total += subtotal;
      lines.push(
        `• ${item.quantity} × ${product.name} — ${formatPrice(subtotal)}`
      );
    }
  });

  lines.push("");
  lines.push(`Total: ${formatPrice(total)}`);
  lines.push("");
  lines.push("Mi dirección de entrega es:");

  const message = encodeURIComponent(lines.join("\n"));
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank", "noopener");
}
async function confirmOrder() {
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const city = document.getElementById("customerCity").value.trim();
  const notes = document.getElementById("customerNotes").value.trim();

  const message = document.getElementById("checkoutMessage");
  const button = document.getElementById("confirmOrderButton");

  if (!name || !phone || !address || !city) {
    message.textContent = "Completa todos los datos obligatorios.";
    return;
  }

  if (cart.length === 0) {
    message.textContent = "Tu carrito está vacío.";
    return;
  }

  button.disabled = true;
  button.textContent = "Guardando pedido...";
  message.textContent = "";

  const items = cart.map(item => ({
    product_id: String(item.id),
    quantity: item.quantity
  }));

  const { data, error } = await db.rpc("create_drappyy_order", {
    p_name: name,
    p_phone: phone,
    p_address: address,
    p_city: city,
    p_notes: notes,
    p_items: items
  });

  if (error) {
    message.textContent = "No se pudo guardar el pedido: " + error.message;
    button.disabled = false;
    button.textContent = "Confirmar pedido";
    return;
  }

  cart = [];
  saveCart();
  renderCart();

  message.textContent = "¡Pedido registrado correctamente!";
  alert("¡Tu pedido fue registrado! Número: " + data);
}
document.getElementById("filters").addEventListener("click", (event) => {
  if (!event.target.matches(".filter")) return;

  document
    .querySelectorAll(".filter")
    .forEach((filter) => filter.classList.remove("active"));

  event.target.classList.add("active");
  renderProducts(event.target.dataset.category);
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-button");
  if (!button) return;
  addToCart(Number(button.dataset.id));
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const productId = Number(button.dataset.id);

  if (button.dataset.action === "increase") {
    changeQuantity(productId, 1);
  } else if (button.dataset.action === "decrease") {
    changeQuantity(productId, -1);
  } else if (button.dataset.action === "remove") {
    removeFromCart(productId);
  }
});

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartDrawer);
overlay.addEventListener("click", closeCartDrawer);
checkoutButton.addEventListener("click", checkout);

document.getElementById("confirmOrderButton")
  .addEventListener("click", confirmOrder);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCartDrawer();
});

document.getElementById("footerWhatsApp").href =
  `https://wa.me/${WHATSAPP_NUMBER}`;

renderProducts();
renderCart();

