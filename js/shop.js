// 🔐 Protección de ruta
if (!localStorage.getItem("token")) {
  window.location.href = "login.html";
}

const productsContainer = document.getElementById("products");

async function loadProducts() {
  try {
    const res = await fetch("http://localhost:3000/api/products");
    const data = await res.json();

    renderProducts(data);
  } catch (error) {
    console.error("Error cargando productos:", error);
  }
}

function renderProducts(products) {
  productsContainer.innerHTML = "";

  products.forEach(p => {
    productsContainer.innerHTML += `
      <div class="product-card">
        <img src="${p.image_url || 'https://via.placeholder.com/200'}">
        <h3>${p.name}</h3>
        <p>S/. ${p.price}</p>
        <button onclick="addToCart(${p.id})">Agregar 🛒</button>
      </div>
    `;
  });
}

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find(p => p.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("🛒 Producto agregado!");
}

loadProducts();
