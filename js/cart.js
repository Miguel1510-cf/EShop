if (!localStorage.getItem('token')) {
  window.location.href = 'login.html';
}

const cartContainer = document.getElementById('cartContainer');
const totalLabel = document.getElementById('total');
const checkoutBtn = document.querySelector('.checkout-btn');

checkoutBtn?.addEventListener('click', async () => {
  await checkout();
});

async function loadCart() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];

  if (cart.length === 0) {
    cartContainer.innerHTML = '<h3>Tu carrito está vacío ✨</h3>';
    totalLabel.innerText = '';
    return;
  }

  const res = await fetch('http://localhost:3000/api/products');
  const products = await res.json();

  let total = 0;

  cartContainer.innerHTML = '';

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return;

    total += product.price * item.qty;

    cartContainer.innerHTML += `
      <div class="product-card">
        <h3>${product.name}</h3>
        <p>S/. ${product.price} x ${item.qty}</p>
        <button class="remove-btn" data-id="${product.id}">Eliminar</button>
      </div>
    `;
  });

  totalLabel.innerText = 'Total: S/. ' + total.toFixed(2);

  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = Number(e.target.dataset.id);
      removeFromCart(id);
    });
  });
}

function removeFromCart(id) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart = cart.filter(p => p.id !== id);
  localStorage.setItem('cart', JSON.stringify(cart));
  loadCart();
}

function clearCart() {
  localStorage.removeItem('cart');
  loadCart();
}

async function checkout() {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const cart = JSON.parse(localStorage.getItem('cart')) || [];

  if (!cart.length) {
    alert('Tu carrito está vacío');
    return;
  }

  const resProducts = await fetch('http://localhost:3000/api/products');
  const products = await resProducts.json();

  const items = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    return { id: item.id, qty: item.qty, price: product?.price || 0 };
  });

  const total = items.reduce((sum, it) => sum + it.qty * it.price, 0);

  const res = await fetch('http://localhost:3000/api/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: token ? `Bearer ${token}` : '',
    },
    body: JSON.stringify({ user_id: user.id, items, total }),
  });

  if (!res.ok) {
    alert('Error al procesar la orden');
    return;
  }

  const data = await res.json();
  alert(`Orden creada ✅ (ID: ${data.orderId})`);
  clearCart();
}

loadCart();
