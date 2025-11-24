// app.js

// Catálogo recibido desde el backend
let productsList = [];

// Cantidades seleccionadas en los +/-
const selectedQuantities = {};

// Carrito (productos realmente agregados)
const cart = {}; // productId -> quantity

// Info básica de producto para cálculo de totales
const PRODUCT_INFO = {}; // productId -> { name, price }

// -------- Inicialización --------

document.addEventListener('DOMContentLoaded', initStore);

async function initStore() {
  try {
    const res = await fetch('/api/products');
    productsList = await res.json();

    const container = document.getElementById('products-container');
    container.innerHTML = '';

    productsList.forEach((p) => {
      // Inicializar estructuras
      selectedQuantities[p.id] = 0;
      PRODUCT_INFO[p.id] = { name: p.name, price: p.price };

      // Crear card
      const article = document.createElement('article');
      article.className = 'product-card';
      article.dataset.productId = p.id;

      const priceFormatted = p.price.toLocaleString('es-CL');

      article.innerHTML = `
        <h2>${p.name}</h2>
        <p>Precio: $${priceFormatted} CLP</p>

        <div class="quantity-controls">
          <button type="button" onclick="changeQuantity('${p.id}', -1)">−</button>
          <span id="qty-${p.id}">0</span>
          <button type="button" onclick="changeQuantity('${p.id}', 1)">+</button>
        </div>

        <button class="primary-button" type="button" onclick="addToCart('${p.id}')">
          Agregar al carrito
        </button>
      `;

      container.appendChild(article);
    });

    updateCartCount();
  } catch (err) {
    console.error('Error cargando productos:', err);
    const container = document.getElementById('products-container');
    container.innerHTML = '<p>No se pudieron cargar los productos.</p>';
  }
}

// -------- Lógica de cantidades y carrito --------

// Cambia la cantidad seleccionada de un producto
function changeQuantity(productId, delta) {
  if (!(productId in selectedQuantities)) return;

  const current = selectedQuantities[productId] || 0;
  const updated = Math.max(0, current + delta);
  selectedQuantities[productId] = updated;

  const span = document.getElementById(`qty-${productId}`);
  if (span) {
    span.textContent = updated;
  }
}

// Agrega al carrito la cantidad seleccionada
function addToCart(productId) {
  const qtyToAdd = selectedQuantities[productId] || 0;

  if (qtyToAdd <= 0) {
    alert('Selecciona al menos 1 unidad antes de agregar al carrito');
    return;
  }

  cart[productId] = (cart[productId] || 0) + qtyToAdd;

  // Resetea el selector
  selectedQuantities[productId] = 0;
  const span = document.getElementById(`qty-${productId}`);
  if (span) {
    span.textContent = 0;
  }

  updateCartCount();
}

// Actualiza el número total en el icono del carrito
function updateCartCount() {
  const countSpan = document.getElementById('cart-count');
  const totalUnits = Object.values(cart).reduce((acc, qty) => acc + qty, 0);
  countSpan.textContent = totalUnits;
}

// Abre/cierra el modal del carrito
function toggleCart() {
  const modal = document.getElementById('cart-modal');
  modal.classList.toggle('hidden');
  if (!modal.classList.contains('hidden')) {
    renderCart();
  }
}

// Renderiza los ítems del carrito dentro del modal
function renderCart() {
  const container = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');

  const entries = Object.entries(cart).filter(([_, qty]) => qty > 0);

  if (entries.length === 0) {
    container.innerHTML = '<p>Tu carrito está vacío.</p>';
    totalEl.textContent = 'Total: $0 CLP';
    return;
  }

  let html = '<ul>';
  let total = 0;

  for (const [productId, quantity] of entries) {
    const info = PRODUCT_INFO[productId];
    if (!info) continue;

    const subtotal = info.price * quantity;
    total += subtotal;
    html += `
      <li class="cart-item">
        <span>${info.name}</span>
        <span>x${quantity}</span>
        <span>$${subtotal.toLocaleString('es-CL')} CLP</span>
      </li>
    `;
  }

  html += '</ul>';
  container.innerHTML = html;
  totalEl.textContent = `Total: $${total.toLocaleString('es-CL')} CLP`;
}

// Vaciar carrito (función que ya tenías)
function clearCart() {
  for (const key of Object.keys(cart)) {
    cart[key] = 0;
  }
  updateCartCount();
  renderCart();
}

// Envía el carrito al backend y redirige a Fintoc
async function proceedToCheckout() {
  const entries = Object.entries(cart).filter(([_, qty]) => qty > 0);

  if (entries.length === 0) {
    alert('Tu carrito está vacío');
    return;
  }

  const items = entries.map(([productId, quantity]) => ({
    productId,
    quantity
  }));

  try {
    const response = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ items })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Respuesta error backend:', data);
      alert('Error creando la sesión de pago: ' + (data.error || 'desconocido'));
      return;
    }

    if (data.redirect_url) {
      window.location.href = data.redirect_url;
    } else {
      alert('No se recibió redirect_url desde el servidor');
    }
  } catch (error) {
    console.error(error);
    alert('Error de red al crear el pago');
  }
}

// Exponer funciones en el scope global (para los onclick del HTML generado)
window.changeQuantity = changeQuantity;
window.addToCart = addToCart;
window.toggleCart = toggleCart;
window.clearCart = clearCart;
window.proceedToCheckout = proceedToCheckout;
