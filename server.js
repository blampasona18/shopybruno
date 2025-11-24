require('dotenv').config();

const express = require('express');
const path = require('path');
const cors = require('cors');
const { Fintoc } = require('fintoc');
const { products } = require('./products');

const app = express();

// Config
const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;
const FINTOC_SECRET_KEY = process.env.FINTOC_SECRET_KEY;

// Instancia de Fintoc
const fintoc = new Fintoc(FINTOC_SECRET_KEY);

// Productos de la tienda
const PRODUCTS = products.reduce((acc, p) => {
  acc[p.id] = { name: p.name, price: p.price, category: p.category };
  return acc;
}, {});


// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Endpoint: crear Checkout Session a partir del carrito
app.post('/api/create-checkout-session', async (req, res) => {
  try {
    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'El carrito está vacío o es inválido' });
    }

    let totalAmount = 0;
    const breakdown = [];

    for (const item of items) {
      const { productId, quantity } = item;
      const product = PRODUCTS[productId];

      if (!product) {
        return res.status(400).json({ error: `Producto inválido: ${productId}` });
      }

      const qty = Number(quantity) || 0;
      if (qty <= 0) continue;

      const subtotal = product.price * qty;
      totalAmount += subtotal;
      breakdown.push(`${product.name} x${qty} = ${subtotal} CLP`);
    }

    if (totalAmount <= 0) {
      return res.status(400).json({ error: 'El monto total debe ser mayor a 0' });
    }

    const customerEmail = 'cliente-test@example.com'; // opcional: puedes recibirlo del frontend

    const checkoutSession = await fintoc.checkoutSessions.create({
      amount: totalAmount,
      currency: 'clp',
      customer_email: customerEmail,
      success_url: `${BASE_URL}/success.html`,
      cancel_url: `${BASE_URL}/cancel.html`,
      metadata: {
        cart_breakdown: breakdown.join(' | '),
        total_amount: totalAmount
      }
    });

    return res.json({
      redirect_url: checkoutSession.redirect_url
    });
  } catch (error) {
    const fintocError = error?.response?.data || null;

    console.error(
      'Error al crear Checkout Session:',
      fintocError || error.message
    );

    return res.status(500).json({
      error: 'Error creando sesión de pago',
      fintocError
    });
  }
});

app.get('/api/products', (req, res) => {
  res.json(products);
});



app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
