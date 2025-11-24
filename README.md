# ShopyBruno 🛒 + Fintoc

Mini e-commerce de snacks y bebidas con integración de pago vía **Fintoc**.  
Permite seleccionar cantidades de distintos productos, agregarlos a un carrito y pagar el monto total a través de una Checkout Session de Fintoc.

---

## Tecnologías utilizadas

- Node.js + Express
- Fintoc Node SDK (`fintoc`)
- HTML, CSS, JavaScript vanilla (frontend estático)
- Ngrok (u otro túnel HTTPS) **solo para desarrollo local**

---

## Estructura del proyecto

```text
.
├── products.js           # "Base de datos" de productos
├── server.js             # Servidor Express + endpoints API + integración Fintoc
├── package.json
├── package-lock.json
├── public/
│   ├── index.html        # Página principal de la tienda
│   ├── success.html      # Pantalla de pago exitoso
│   ├── cancel.html       # Pantalla de pago cancelado
│   ├── app.js            # Lógica de frontend (productos, carrito, checkout)
│   └── styles.css        # Estilos
└── README.md
