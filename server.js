// Servidor principal de Urban & Sport Supply Co.
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Datos que el frontend solicita mediante fetch.
const menu = [
  { label: 'Inicio', href: '#inicio', icon: 'bi-house' },
  { label: 'Catálogo', href: '#catalogo', icon: 'bi-grid' },
  { label: 'Nosotros', href: '#nosotros', icon: 'bi-info-circle' },
  { label: 'Contacto', href: '#contacto', icon: 'bi-envelope' }
];
const products = [
  { id: 1, name: 'Balón Pro Match', category: 'Fútbol', price: 29.99, icon: 'bi-dribbble', description: 'Balón de entrenamiento y competición con excelente control.' },
  { id: 2, name: 'Zapatillas Velocity', category: 'Calzado', price: 74.99, icon: 'bi-lightning-charge', description: 'Calzado ligero para entrenamientos y uso diario.' },
  { id: 3, name: 'Camiseta Performance', category: 'Ropa', price: 24.99, icon: 'bi-person-standing', description: 'Tela transpirable para mantenerte cómodo al entrenar.' },
  { id: 4, name: 'Balón Basketball Elite', category: 'Baloncesto', price: 34.99, icon: 'bi-basket', description: 'Agarre firme para partidos y prácticas.' },
  { id: 5, name: 'Mancuernas Fitness', category: 'Fitness', price: 39.99, icon: 'bi-activity', description: 'Equipo resistente para fortalecer tu rutina.' },
  { id: 6, name: 'Mochila Sport', category: 'Accesorios', price: 32.50, icon: 'bi-backpack', description: 'Espacio práctico para llevar tus artículos deportivos.' }
];
app.get('/api/menu', (_req, res) => res.json(menu));
app.get('/api/products', (_req, res) => res.json(products));

// Endpoint de contacto con validación básica.
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ ok: false, message: 'Completa todos los campos.' });
  return res.status(201).json({ ok: true, message: '¡Gracias! Tu mensaje fue recibido.' });
});
app.get('*', (_req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.listen(PORT, () => console.log('Urban & Sport disponible en http://localhost:' + PORT));
