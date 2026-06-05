/* ========== THEME ========== */
function initTheme() {
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved || (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);
  updateThemeIcon(theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeIcon(next);
}

function updateThemeIcon(theme) {
  document.querySelectorAll('.theme-toggle-icon').forEach(el => {
    el.textContent = theme === 'dark' ? 'light_mode' : 'dark_mode';
  });
}

/* ========== SIDEBAR ========== */
function toggleSidebar() {
  document.querySelector('.sidebar')?.classList.toggle('open');
  document.querySelector('.sidebar-overlay')?.classList.toggle('open');
}

/* ========== MODALS ========== */
function openModal(id) {
  document.getElementById(id)?.classList.add('open');
}

function closeModal(id) {
  document.getElementById(id)?.classList.remove('open');
}

function closeAllModals() {
  document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('open'));
}

/* ========== MOCK DATA ========== */
const mockProducts = [
  { id: 1, name: 'Laptop Pro 15"', category: 'Electrónica', price: 24999.99, stock: 12, minStock: 5, image: 'laptop', sku: 'LAP-001' },
  { id: 2, name: 'Teclado Mecánico RGB', category: 'Accesorios', price: 1899.99, stock: 45, minStock: 10, image: 'keyboard', sku: 'TEC-001' },
  { id: 3, name: 'Monitor 27" 4K', category: 'Electrónica', price: 8499.99, stock: 8, minStock: 5, image: 'monitor', sku: 'MON-001' },
  { id: 4, name: 'Mouse Inalámbrico', category: 'Accesorios', price: 699.99, stock: 60, minStock: 15, image: 'mouse', sku: 'MOU-001' },
  { id: 5, name: 'Auriculares Bluetooth', category: 'Audio', price: 2499.99, stock: 25, minStock: 8, image: 'headphones', sku: 'AUR-001' },
  { id: 6, name: 'Webcam HD 1080p', category: 'Accesorios', price: 1599.99, stock: 18, minStock: 5, image: 'videocam', sku: 'WEB-001' },
  { id: 7, name: 'Tablet 10" 128GB', category: 'Electrónica', price: 7299.99, stock: 3, minStock: 5, image: 'tablet', sku: 'TAB-001' },
  { id: 8, name: 'Hub USB-C 7 puertos', category: 'Accesorios', price: 899.99, stock: 32, minStock: 10, image: 'usb', sku: 'HUB-001' },
  { id: 9, name: 'Impresora Láser', category: 'Oficina', price: 5499.99, stock: 7, minStock: 3, image: 'print', sku: 'IMP-001' },
  { id: 10, name: 'Silla Ergonómica', category: 'Oficina', price: 12999.99, stock: 0, minStock: 3, image: 'chair', sku: 'SIL-001' },
  { id: 11, name: 'Cámara Web 4K', category: 'Accesorios', price: 3499.99, stock: 14, minStock: 5, image: 'videocam', sku: 'WEB-002' },
  { id: 12, name: 'Disco SSD 1TB', category: 'Electrónica', price: 2199.99, stock: 22, minStock: 8, image: 'storage', sku: 'SSD-001' },
];

const mockCategories = [
  { id: 1, name: 'Electrónica', count: 5, icon: 'laptop', color: '#1a73e8', bg: 'var(--primary-light)' },
  { id: 2, name: 'Accesorios', count: 8, icon: 'mouse', color: '#0f9d58', bg: 'var(--success-light)' },
  { id: 3, name: 'Audio', count: 3, icon: 'headphones', color: '#f4b400', bg: 'var(--warning-light)' },
  { id: 4, name: 'Oficina', count: 4, icon: 'business', color: '#db4437', bg: 'var(--danger-light)' },
];

const mockSales = [
  { id: '#V-001', date: '2024-05-15', customer: 'María García', items: 3, total: 4599.98, status: 'completado' },
  { id: '#V-002', date: '2024-05-15', customer: 'Juan López', items: 1, total: 24999.99, status: 'completado' },
  { id: '#V-003', date: '2024-05-14', customer: 'Ana Martínez', items: 2, total: 3199.98, status: 'pendiente' },
  { id: '#V-004', date: '2024-05-14', customer: 'Carlos Ruiz', items: 5, total: 12499.95, status: 'completado' },
  { id: '#V-005', date: '2024-05-13', customer: 'Laura Sánchez', items: 1, total: 5499.99, status: 'cancelado' },
  { id: '#V-006', date: '2024-05-13', customer: 'Pedro Hernández', items: 2, total: 3799.98, status: 'completado' },
  { id: '#V-007', date: '2024-05-12', customer: 'Sofía Torres', items: 4, total: 8799.96, status: 'completado' },
  { id: '#V-008', date: '2024-05-12', customer: 'Roberto Díaz', items: 1, total: 7299.99, status: 'pendiente' },
];

const mockUsers = [
  { id: 1, name: 'Alexis Amaro', email: 'alexis@inventario.com', role: 'admin', active: true, initials: 'AA', color: '#1a73e8' },
  { id: 2, name: 'María García', email: 'maria@inventario.com', role: 'vendedor', active: true, initials: 'MG', color: '#0f9d58' },
  { id: 3, name: 'Juan López', email: 'juan@inventario.com', role: 'vendedor', active: true, initials: 'JL', color: '#f4b400' },
  { id: 4, name: 'Ana Martínez', email: 'ana@inventario.com', role: 'admin', active: true, initials: 'AM', color: '#db4437' },
  { id: 5, name: 'Carlos Ruiz', email: 'carlos@inventario.com', role: 'vendedor', active: false, initials: 'CR', color: '#4285f4' },
];

/* ========== PRODUCTS PAGE ========== */
let cart = [];

function renderProducts(products) {
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  if (!products || products.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <span class="material-icons">inventory_2</span>
        <h3>No se encontraron productos</h3>
        <p>Intenta con otros términos de búsqueda</p>
      </div>`;
    return;
  }
  grid.innerHTML = products.map(p => {
    const lowStock = p.stock <= p.minStock && p.stock > 0;
    const outOfStock = p.stock === 0;
    let badge = '';
    if (outOfStock) badge = '<span class="badge badge-danger">Sin stock</span>';
    else if (lowStock) badge = '<span class="badge badge-warning">Stock bajo</span>';
    else badge = '<span class="badge badge-success">Disponible</span>';

    return `
    <div class="product-card">
      <div class="product-card-image">
        <span class="material-icons">${p.image}</span>
        ${badge}
      </div>
      <div class="product-card-body">
        <h4>${p.name}</h4>
        <div class="product-category">${p.category}</div>
        <div class="product-price">$${p.price.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</div>
        <div class="product-stock">Stock: ${p.stock} uds.</div>
      </div>
      <div class="product-card-footer">
        <button class="btn btn-sm btn-primary" onclick="addToCart(${p.id})">
          <span class="material-icons">add_shopping_cart</span> Vender
        </button>
        <button class="btn btn-sm btn-ghost" onclick="editProduct(${p.id})">
          <span class="material-icons">edit</span>
        </button>
      </div>
    </div>`;
  }).join('');
}

function filterProducts() {
  const search = (document.getElementById('productSearch')?.value || '').toLowerCase();
  const category = document.getElementById('categoryFilter')?.value || 'all';
  let filtered = mockProducts;
  if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search) || p.sku.toLowerCase().includes(search));
  if (category !== 'all') filtered = filtered.filter(p => p.category === category);
  renderProducts(filtered);
}

/* ========== CATEGORIES PAGE ========== */
function renderCategories() {
  const grid = document.getElementById('categoryGrid');
  if (!grid) return;
  grid.innerHTML = mockCategories.map(c => `
    <div class="category-card">
      <div class="category-icon" style="background:${c.bg};color:${c.color}">
        <span class="material-icons">${c.icon}</span>
      </div>
      <h4>${c.name}</h4>
      <div class="category-count">${c.count} productos</div>
    </div>
  `).join('');
}

/* ========== SALES HISTORY ========== */
function renderSalesHistory(sales) {
  const tbody = document.getElementById('salesTableBody');
  if (!tbody) return;
  const data = sales || mockSales;
  tbody.innerHTML = data.map(s => {
    const statusClass = {
      'completado': 'badge-success',
      'pendiente': 'badge-warning',
      'cancelado': 'badge-danger'
    }[s.status] || 'badge-primary';
    return `<tr>
      <td>${s.id}</td>
      <td>${s.date}</td>
      <td>${s.customer}</td>
      <td>${s.items}</td>
      <td>$${s.total.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</td>
      <td><span class="badge ${statusClass}">${s.status}</span></td>
      <td class="actions-cell">
        <button class="btn btn-sm btn-ghost" onclick="alert('Ver detalle de ${s.id}')"><span class="material-icons">visibility</span></button>
        <button class="btn btn-sm btn-ghost" onclick="alert('Factura de ${s.id}')"><span class="material-icons">description</span></button>
      </td>
    </tr>`;
  }).join('');
}

function filterSales() {
  const status = document.getElementById('saleStatusFilter')?.value || 'all';
  let filtered = mockSales;
  if (status !== 'all') filtered = filtered.filter(s => s.status === status);
  renderSalesHistory(filtered);
}

/* ========== USERS PAGE ========== */
function renderUsers() {
  const tbody = document.getElementById('usersTableBody');
  if (!tbody) return;
  tbody.innerHTML = mockUsers.map(u => `
    <tr>
      <td>
        <div class="user-cell">
          <div class="user-avatar" style="background:${u.color}">${u.initials}</div>
          <div>
            <div style="font-weight:600">${u.name}</div>
            <div style="font-size:0.8rem;color:var(--text-secondary)">${u.email}</div>
          </div>
        </div>
      </td>
      <td><span class="badge ${u.role === 'admin' ? 'badge-primary' : 'badge-success'}">${u.role}</span></td>
      <td>
        <span class="badge ${u.active ? 'badge-success' : 'badge-danger'}">${u.active ? 'Activo' : 'Inactivo'}</span>
      </td>
      <td class="actions-cell">
        <button class="btn btn-sm btn-ghost" onclick="editUser(${u.id})"><span class="material-icons">edit</span></button>
        <button class="btn btn-sm btn-ghost" onclick="toggleUserStatus(${u.id})"><span class="material-icons">${u.active ? 'block' : 'check_circle'}</span></button>
      </td>
    </tr>
  `).join('');
}

function editUser(id) {
  const u = mockUsers.find(x => x.id === id);
  if (!u) return;
  document.getElementById('userFormName').value = u.name;
  document.getElementById('userFormEmail').value = u.email;
  document.getElementById('userFormRole').value = u.role;
  openModal('userModal');
}

function toggleUserStatus(id) {
  const u = mockUsers.find(x => x.id === id);
  if (u) { u.active = !u.active; renderUsers(); }
}

/* ========== PRODUCT MODAL ========== */
function editProduct(id) {
  const p = mockProducts.find(x => x.id === id);
  if (!p) return;
  document.getElementById('productFormName').value = p.name;
  document.getElementById('productFormCategory').value = p.category;
  document.getElementById('productFormPrice').value = p.price;
  document.getElementById('productFormStock').value = p.stock;
  document.getElementById('productFormSku').value = p.sku;
  openModal('productModal');
}

function openNewProduct() {
  document.querySelectorAll('#productModal .form-input').forEach(i => i.value = '');
  openModal('productModal');
}

function saveProduct() {
  closeModal('productModal');
  alert('Producto guardado correctamente');
}

/* ========== CATEGORY MODAL ========== */
function openNewCategory() {
  document.querySelectorAll('#categoryModal .form-input').forEach(i => i.value = '');
  openModal('categoryModal');
}

function saveCategory() {
  closeModal('categoryModal');
  alert('Categoría guardada correctamente');
}

/* ========== USER MODAL ========== */
function openNewUser() {
  document.querySelectorAll('#userModal .form-input').forEach(i => i.value = '');
  openModal('userModal');
}

function saveUser() {
  closeModal('userModal');
  alert('Usuario guardado correctamente');
}

/* ========== POS / CART ========== */
function addToCart(productId) {
  if (window.location.pathname.includes('sales')) {
    const p = mockProducts.find(x => x.id === productId);
    if (!p) return;
    if (p.stock === 0) { alert('Producto sin stock'); return; }
    const existing = cart.find(c => c.id === productId);
    if (existing) {
      if (existing.qty >= p.stock) { alert('Stock insuficiente'); return; }
      existing.qty++;
    } else {
      cart.push({ ...p, qty: 1 });
    }
    renderCart();
  }
}

function removeFromCart(productId) {
  cart = cart.filter(c => c.id !== productId);
  renderCart();
}

function updateCartQty(productId, delta) {
  const item = cart.find(c => c.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(productId); return; }
  const p = mockProducts.find(x => x.id === productId);
  if (p && item.qty > p.stock) { item.qty = p.stock; alert('Stock máximo alcanzado'); }
  renderCart();
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const subtotalEl = document.getElementById('cartSubtotal');
  const totalEl = document.getElementById('cartTotal');
  const countEl = document.getElementById('cartCount');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = '<div class="empty-state" style="padding:30px 10px"><span class="material-icons" style="font-size:2.5rem">shopping_cart</span><h3>Carrito vacío</h3><p>Agrega productos desde el catálogo</p></div>';
    if (subtotalEl) subtotalEl.textContent = '$0.00';
    if (totalEl) totalEl.textContent = '$0.00';
    if (countEl) countEl.textContent = '0';
    return;
  }

  container.innerHTML = cart.map(c => `
    <div class="pos-cart-item">
      <span class="material-icons" style="font-size:1.8rem;color:var(--text-muted)">${c.image}</span>
      <div class="pos-cart-item-info">
        <h5>${c.name}</h5>
        <div class="item-price">$${c.price.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</div>
      </div>
      <div class="pos-cart-item-qty">
        <button onclick="updateCartQty(${c.id}, -1)">−</button>
        <span>${c.qty}</span>
        <button onclick="updateCartQty(${c.id}, 1)">+</button>
      </div>
      <div class="item-total">$${(c.price * c.qty).toLocaleString('es-MX', { minimumFractionDigits: 2 })}</div>
      <button class="btn btn-sm btn-ghost btn-icon" onclick="removeFromCart(${c.id})" style="color:var(--danger)">
        <span class="material-icons">delete</span>
      </button>
    </div>
  `).join('');

  const subtotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const total = subtotal;
  const count = cart.reduce((s, c) => s + c.qty, 0);
  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;
  if (totalEl) totalEl.textContent = `$${total.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;
  if (countEl) countEl.textContent = count;
}

function checkout() {
  if (cart.length === 0) { alert('El carrito está vacío'); return; }
  alert(`Venta completada\nTotal: ${document.getElementById('cartTotal')?.textContent || '$0.00'}\nArtículos: ${cart.length}`);
  cart = [];
  renderCart();
}

function posSearch(query) {
  const q = query.toLowerCase();
  const filtered = mockProducts.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q)
  );
  const grid = document.getElementById('posProductGrid');
  if (!grid) return;
  grid.innerHTML = filtered.map(p => {
    const disabled = p.stock === 0;
    return `
    <div class="product-card" style="${disabled ? 'opacity:0.5' : ''}">
      <div class="product-card-image">
        <span class="material-icons">${p.image}</span>
        ${disabled ? '<span class="badge badge-danger">Agotado</span>' : `<span class="badge badge-success">$${p.price.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</span>`}
      </div>
      <div class="product-card-body">
        <h4>${p.name}</h4>
        <div class="product-stock">Stock: ${p.stock}</div>
      </div>
      <div class="product-card-footer">
        <button class="btn btn-sm btn-primary btn-block" onclick="addToCart(${p.id})" ${disabled ? 'disabled style="opacity:0.5"' : ''}>
          <span class="material-icons">add</span> Agregar
        </button>
      </div>
    </div>`;
  }).join('');
}

/* ========== DASHBOARD ========== */
function initDashboard() {
  const totalProducts = mockProducts.length;
  const lowStock = mockProducts.filter(p => p.stock <= p.minStock).length;
  const totalValue = mockProducts.reduce((s, p) => s + p.price * p.stock, 0);
  const totalSales = mockSales.filter(s => s.status === 'completado').length;

  document.getElementById('statTotalProducts').textContent = totalProducts;
  document.getElementById('statLowStock').textContent = lowStock;
  document.getElementById('statTotalValue').textContent = `$${totalValue.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;
  document.getElementById('statTotalSales').textContent = totalSales;

  renderSalesChart();
  renderDashboardSales();
}

function renderSalesChart() {
  const container = document.getElementById('salesChart');
  if (!container) return;
  const data = [
    { label: 'Lun', value: 65 },
    { label: 'Mar', value: 80 },
    { label: 'Mié', value: 45 },
    { label: 'Jue', value: 90 },
    { label: 'Vie', value: 120 },
    { label: 'Sáb', value: 75 },
    { label: 'Dom', value: 50 },
  ];
  const max = Math.max(...data.map(d => d.value));
  container.innerHTML = `<div class="chart-bars">${data.map(d => `
    <div class="chart-bar-wrapper">
      <div class="chart-bar" style="height:${(d.value / max) * 100}%"></div>
      <span class="chart-bar-label">${d.label}</span>
    </div>
  `).join('')}</div>`;
}

function renderDashboardSales() {
  const tbody = document.getElementById('dashboardSalesBody');
  if (!tbody) return;
  const recent = mockSales.slice(0, 5);
  tbody.innerHTML = recent.map(s => {
    const statusClass = {
      'completado': 'badge-success',
      'pendiente': 'badge-warning',
      'cancelado': 'badge-danger'
    }[s.status] || 'badge-primary';
    return `<tr>
      <td>${s.id}</td>
      <td>${s.customer}</td>
      <td>$${s.total.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</td>
      <td><span class="badge ${statusClass}">${s.status}</span></td>
    </tr>`;
  }).join('');
}

/* ========== INIT ========== */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();

  document.querySelectorAll('.sidebar-overlay').forEach(el => {
    el.addEventListener('click', toggleSidebar);
  });

  document.getElementById('productSearch')?.addEventListener('input', filterProducts);
  document.getElementById('categoryFilter')?.addEventListener('change', filterProducts);
  document.getElementById('saleStatusFilter')?.addEventListener('change', filterSales);

  document.getElementById('posSearch')?.addEventListener('input', (e) => posSearch(e.target.value));

  renderProducts(mockProducts);
  renderCategories();
  renderSalesHistory();
  renderUsers();
  initDashboard();

  const posGrid = document.getElementById('posProductGrid');
  if (posGrid) posSearch('');

  /* Toggle cart on mobile */
  const cartHeader = document.querySelector('.pos-cart-header');
  if (cartHeader && window.innerWidth <= 768) {
    cartHeader.addEventListener('click', () => {
      const items = document.querySelector('.pos-cart-items');
      const footer = document.querySelector('.pos-cart-footer');
      if (items) items.style.display = items.style.display === 'none' ? '' : 'none';
      if (footer) footer.style.display = footer.style.display === 'none' ? '' : 'none';
    });
  }
});
