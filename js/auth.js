const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const msg = document.getElementById('msg');

const API_BASE = 'http://localhost:3000/api/auth';

if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    await handleAuth('login');
  });
}

if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    await handleAuth('register');
  });
}

async function handleAuth(type) {
  msg.innerText = '';
  const btn = document.querySelector('button[type="submit"]');
  if (btn) btn.innerText = 'Procesando...';

  const email = document.getElementById('email')?.value.trim();
  const password = document.getElementById('password')?.value.trim();
  const name = document.getElementById('name')?.value.trim();

  if (!email || !password || (type === 'register' && !name)) {
    showError('Completa todos los campos');
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/${type}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    if (!res.ok) {
      showError(data.message || data.error || 'Error en credenciales');
      return;
    }

    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));

    msg.style.color = '#00ffe7';
    msg.innerText = type === 'login' ? 'Acceso concedido 🚀' : 'Cuenta creada 🎉';

    setTimeout(() => {
      window.location.href = 'shop.html';
    }, 800);
  } catch (error) {
    showError('Error de conexión con el servidor');
  }
}

function showError(text) {
  msg.style.color = '#ff4f9a';
  msg.innerText = text;
  const btn = document.querySelector('button[type="submit"]');
  if (btn) btn.innerText = loginForm ? 'INICIAR SESIÓN' : 'CREAR CUENTA';
}
