# HolograficShop

Tienda simple con frontend estático y backend Express + PostgreSQL.

## 🚀 Cómo ejecutar localmente

### 1) Configurar la base de datos (PostgreSQL)
1. Crea una base de datos llamada `holographicshop`.
2. Ejecuta las tablas usando `backend/init.sql` (puedes usar `psql` o tu GUI favorita).

### 2) Variables de entorno (backend)
Crea un archivo `backend/.env` con tu configuración (no subir al repo):

```env
DATABASE_URL=postgresql://USER:PASS@localhost:5432/holographicshop
JWT_SECRET=algún-secreto-largo
```

### 3) Instalar dependencias y correr backend
```bash
cd backend
npm install
npm run dev
```

### 4) Abrir el frontend
Abre `frontend/login.html` en el navegador (o usa un servidor estático si prefieres).

## 🧩 Funcionalidades básicas
- Registro / Login con JWT
- Carga de productos desde BD
- Carrito de compras (localStorage)
- Finalizar compra (crea orden en BD)

## 🧠 Próximos pasos recomendados
- **Proteger rutas** con middleware JWT
- Crear UI de administración para cargar productos
- Agregar validaciones y manejo de errores en frontend
