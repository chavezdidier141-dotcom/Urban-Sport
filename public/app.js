// Aplicación Vue 3 para catálogo, búsqueda, pedido y contacto.
const { createApp } = Vue;
createApp({
  data() {
    return { menu: [], products: [], search: '', activeCategory: 'Todos', cartCount: 0,
      selectedProduct: null, contact: { name: '', email: '', message: '' }, contactFeedback: '',
      sending: false, toastMessage: '', chart: null };
  },
  computed: {
    // Categorías calculadas a partir de los productos recibidos desde Express.
    categories() { return ['Todos', ...new Set(this.products.map(product => product.category))]; },
    // El catálogo se actualiza automáticamente al cambiar el filtro o la búsqueda.
    filteredProducts() {
      const term = this.search.toLowerCase();
      return this.products.filter(product =>
        product.name.toLowerCase().includes(term) &&
        (this.activeCategory === 'Todos' || product.category === this.activeCategory));
    }
  },
  async mounted() {
    await this.loadData();
    this.$nextTick(() => this.renderChart());
  },
  methods: {
    // Se consume la API REST para cargar navegación y catálogo.
    async loadData() {
      try {
        const [menuResponse, productsResponse] = await Promise.all([fetch('/api/menu'), fetch('/api/products')]);
        if (!menuResponse.ok || !productsResponse.ok) throw new Error('No fue posible cargar la tienda.');
        this.menu = await menuResponse.json();
        this.products = await productsResponse.json();
      } catch (error) { console.error(error); }
    },
    openDetails(product) {
      this.selectedProduct = product;
      bootstrap.Modal.getOrCreateInstance(document.getElementById('productModal')).show();
    },
    addToCart(product) {
      this.cartCount += 1;
      this.toastMessage = product.name + ' agregado al pedido.';
      bootstrap.Toast.getOrCreateInstance(document.getElementById('cartToast')).show();
    },
    addSelected() {
      if (!this.selectedProduct) return;
      this.addToCart(this.selectedProduct);
      bootstrap.Modal.getInstance(document.getElementById('productModal'))?.hide();
    },
    showCart() {
      this.toastMessage = this.cartCount ? 'Tienes ' + this.cartCount + ' artículo(s) en tu pedido.' : 'Tu pedido todavía está vacío.';
      bootstrap.Toast.getOrCreateInstance(document.getElementById('cartToast')).show();
    },
    // El formulario usa POST y evita que la página se recargue.
    async sendContact() {
      this.sending = true; this.contactFeedback = '';
      try {
        const response = await fetch('/api/contact', { method: 'POST',
          headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(this.contact) });
        const result = await response.json();
        this.contactFeedback = result.message;
        if (response.ok) this.contact = { name: '', email: '', message: '' };
      } catch (_error) { this.contactFeedback = 'No se pudo enviar el mensaje. Intenta nuevamente.'; }
      finally { this.sending = false; }
    },
    // Chart.js muestra la cantidad de productos por categoría.
    renderChart() {
      const canvas = document.getElementById('categoryChart');
      if (!canvas || !window.Chart || !this.products.length) return;
      const labels = [...new Set(this.products.map(product => product.category))];
      const values = labels.map(label => this.products.filter(product => product.category === label).length);
      this.chart?.destroy();
      this.chart = new Chart(canvas, { type: 'bar',
        data: { labels, datasets: [{ label: 'Productos', data: values, backgroundColor: '#c5f34b', borderRadius: 7 }] },
        options: { responsive: true, maintainAspectRatio: false,
          plugins: { legend: { labels: { color: '#e9edf0' } } },
          scales: { x: { ticks: { color: '#b9c0c7' }, grid: { color: '#29313a' } },
            y: { beginAtZero: true, ticks: { stepSize: 1, color: '#b9c0c7' }, grid: { color: '#29313a' } } } } });
    }
  }
}).mount('#app');
