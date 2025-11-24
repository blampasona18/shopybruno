// products.js
// "Base de datos" de productos de la tienda

const products = [
  { id: 'red-bull',           name: 'Red Bull 250ml',                price: 1500, category: 'energizante' },
  { id: 'monster-green',      name: 'Monster Energy Green 473ml',    price: 1900, category: 'energizante' },
  { id: 'coca-cola-lata',     name: 'Coca-Cola Lata 350ml',          price: 1200, category: 'bebida' },
  { id: 'coca-cola-zero',     name: 'Coca-Cola Zero Lata 350ml',     price: 1200, category: 'bebida' },
  { id: 'sprite-lata',        name: 'Sprite Lata 350ml',             price: 1100, category: 'bebida' },
  { id: 'fanta-naranja',      name: 'Fanta Naranja Lata 350ml',      price: 1100, category: 'bebida' },
  { id: 'agua-benedictino',   name: 'Agua Mineral Benedictino 600ml',price: 900,  category: 'agua' },
  { id: 'agua-gasificada',    name: 'Agua Gasificada 600ml',         price: 950,  category: 'agua' },

  { id: 'beer-cristal-lata',  name: 'Cerveza Cristal Lata 350cc',    price: 1800, category: 'cerveza' },
  { id: 'beer-heineken-lata', name: 'Cerveza Heineken Lata 350cc',   price: 2100, category: 'cerveza' },
  { id: 'beer-escudo-lata',   name: 'Cerveza Escudo Lata 350cc',     price: 1700, category: 'cerveza' },

  { id: 'chocolate-super8',   name: 'Super 8 Clásico',               price: 600,  category: 'chocolate' },
  { id: 'chocolate-milka',    name: 'Chocolate Milka Oreo 100g',     price: 1600, category: 'chocolate' },
  { id: 'chocolate-sahne',    name: 'Chocolate Sahne-Nuss 100g',     price: 1700, category: 'chocolate' },
  { id: 'chocolate-kinder',   name: 'Kinder Bueno',                  price: 1200, category: 'chocolate' },
  { id: 'chocolate-kitkat',   name: 'KitKat 4 Fingers',              price: 900,  category: 'chocolate' },

  { id: 'galletas-oreo',      name: 'Galletas Oreo 117g',            price: 1200, category: 'galletas' },
  { id: 'galletas-triton',    name: 'Galletas Tritón Clásicas',      price: 1100, category: 'galletas' },
  { id: 'galletas-morocha',   name: 'Galletas Morocha',              price: 1000, category: 'galletas' },

  { id: 'papas-lays-clasicas',name: 'Papas Fritas Lays Clásicas 90g',price: 1500, category: 'snack' },
  { id: 'papas-lays-campo',   name: 'Papas Lays Receta Campesina 90g',price: 1500, category: 'snack' },
  { id: 'doritos-nacho',      name: 'Doritos Nacho 90g',             price: 1600, category: 'snack' },
  { id: 'cheetos-queso',      name: 'Cheetos Queso 80g',             price: 1300, category: 'snack' },

  { id: 'mani-salado',        name: 'Maní Salado Bolsa 100g',        price: 900,  category: 'snack' },
  { id: 'mix-frutos-secos',   name: 'Mix Frutos Secos 100g',         price: 1900, category: 'snack' },

  { id: 'jugo-durazno',       name: 'Jugo Watts Durazno 1L',         price: 1600, category: 'jugo' },
  { id: 'jugo-naranja',       name: 'Jugo Watts Naranja 1L',         price: 1600, category: 'jugo' },

  { id: 'sandwich-jyq',       name: 'Sándwich Jamón Queso',          price: 2200, category: 'sandwich' },
  { id: 'sandwich-vegetariano',name:'Sándwich Vegetariano',          price: 2300, category: 'sandwich' },

  { id: 'chicles-trident',    name: 'Chicles Trident Hierbabuena',   price: 700,  category: 'otros' },
  { id: 'mentas-halls',       name: 'Mentas Halls Extra Strong',     price: 700,  category: 'otros' }
];

module.exports = { products };
