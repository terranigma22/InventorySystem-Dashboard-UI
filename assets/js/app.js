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

/* ========== TOAST ========== */
function showToast(message, type = 'info', duration = 3500) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success: 'check_circle', error: 'error', warning: 'warning', info: 'info' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="material-icons">${icons[type] || 'info'}</span>
    <span class="toast-message">${message}</span>
    <button class="toast-close" onclick="this.closest('.toast').classList.add('removing');setTimeout(()=>this.closest('.toast').remove(),250)"><span class="material-icons">close</span></button>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 250);
  }, duration);
}

/* ========== SIDEBAR ========== */
function toggleSidebar() {
  document.querySelector('.sidebar')?.classList.toggle('open');
  document.querySelector('.sidebar-overlay')?.classList.toggle('open');
  document.querySelector('.hamburger')?.classList.toggle('open');
}

/* ========== MODALS ========== */
function openModal(id) { document.getElementById(id)?.classList.add('open'); }
function closeModal(id) { document.getElementById(id)?.classList.remove('open'); }
function closeAllModals() { document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('open')); }

/* ========== COUNT-UP ========== */
function animateCountUp(el, target, duration = 800) {
  if (!el) return;
  const start = performance.now();
  const isFloat = target % 1 !== 0;
  const format = isFloat
    ? (v) => '$' + v.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    : (v) => Math.round(v).toString();

  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = target * eased;
    el.textContent = format(current);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ========== RIPPLE ========== */
function initRipple() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousedown', function (e) {
      const rect = this.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      this.style.setProperty('--ripple-x', x + '%');
      this.style.setProperty('--ripple-y', y + '%');
    });
  });
}

/* ========== STAGGER ========== */
function initStagger() {
  document.querySelectorAll('.stagger-children').forEach(parent => {
    parent.style.opacity = '1';
  });
  document.querySelectorAll('.sidebar').forEach(s => s.classList.add('loaded'));
}

/* ========== GRADIENT IMAGES ========== */
const gradientPalettes = [
  ['#0D7377', '#D4A843'],
  ['#059669', '#0D7377'],
  ['#D97706', '#DC2626'],
  ['#0D7377', '#059669'],
  ['#D4A843', '#D97706'],
  ['#6366F1', '#0D7377'],
];

function getGradientStyle(index) {
  const p = gradientPalettes[index % gradientPalettes.length];
  return `background:linear-gradient(135deg,${p[0]},${p[1]})`;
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
  { id: 1, name: 'Electrónica', count: 5, icon: 'laptop', color: '#0D7377' },
  { id: 2, name: 'Accesorios', count: 8, icon: 'mouse', color: '#059669' },
  { id: 3, name: 'Audio', count: 3, icon: 'headphones', color: '#D97706' },
  { id: 4, name: 'Oficina', count: 4, icon: 'business', color: '#DC2626' },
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
  { id: '#V-009', date: '2024-05-11', customer: 'Elena Gómez', items: 3, total: 6799.97, status: 'completado' },
  { id: '#V-010', date: '2024-05-11', customer: 'Diego Ramos', items: 2, total: 4399.98, status: 'completado' },
  { id: '#V-011', date: '2024-04-28', customer: 'Claudia Mora', items: 1, total: 1899.99, status: 'completado' },
  { id: '#V-012', date: '2024-04-25', customer: 'Fernando Ríos', items: 4, total: 15999.96, status: 'cancelado' },
];

const mockUsers = [
  { id: 1, name: 'Alexis Amaro', email: 'alexis@inventario.com', role: 'admin', active: true, initials: 'AA', color: '#0D7377' },
  { id: 2, name: 'María García', email: 'maria@inventario.com', role: 'vendedor', active: true, initials: 'MG', color: '#059669' },
  { id: 3, name: 'Juan López', email: 'juan@inventario.com', role: 'vendedor', active: true, initials: 'JL', color: '#D97706' },
  { id: 4, name: 'Ana Martínez', email: 'ana@inventario.com', role: 'admin', active: true, initials: 'AM', color: '#DC2626' },
  { id: 5, name: 'Carlos Ruiz', email: 'carlos@inventario.com', role: 'vendedor', active: false, initials: 'CR', color: '#6366F1' },
];

/* ========== PAGINATION ========== */
let currentPage = 1;
const perPage = 8;

function initPagination(totalItems, containerId = 'pagination') {
  const container = document.getElementById(containerId);
  if (!container) return;
  const totalPages = Math.ceil(totalItems / perPage) || 1;
  if (currentPage > totalPages) currentPage = totalPages;

  let html = '';
  html += `<button class="pagination-btn" onclick="goToPage(${currentPage - 1})" ${currentPage <= 1 ? 'disabled' : ''}><span class="material-icons" style="font-size:1rem">chevron_left</span></button>`;

  for (let i = 1; i <= totalPages; i++) {
    if (totalPages > 7 && i > 2 && i < totalPages - 1) {
      if (i === 3) html += `<span class="pagination-info">...</span>`;
      continue;
    }
    html += `<button class="pagination-btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
  }

  html += `<button class="pagination-btn" onclick="goToPage(${currentPage + 1})" ${currentPage >= totalPages ? 'disabled' : ''}><span class="material-icons" style="font-size:1rem">chevron_right</span></button>`;
  html += `<span class="pagination-info">${totalItems} registros</span>`;
  container.innerHTML = html;
}

function goToPage(page) {
  currentPage = page;
  const fn = getActiveRenderFn();
  if (fn) fn();
}

let activeRenderFn = null;
function getActiveRenderFn() { return activeRenderFn || (() => {}); }
function setActiveRenderFn(fn) { activeRenderFn = fn; }

/* ========== PRODUCTS PAGE ========== */
let cart = [];

function getStatusBadge(stock, minStock) {
  if (stock === 0) return '<span class="badge badge-danger">Sin stock</span>';
  if (stock <= minStock) return '<span class="badge badge-warning">Stock bajo</span>';
  return '<span class="badge badge-success">Disponible</span>';
}

function renderProducts(products) {
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  if (!products || products.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <svg viewBox="0 0 100 100" fill="none"><rect x="20" y="30" width="60" height="50" rx="6" class="muted-fill" opacity="0.3"/><rect x="30" y="40" width="16" height="16" rx="3" class="primary-fill" opacity="0.2"/><rect x="52" y="40" width="16" height="16" rx="3" class="primary-fill" opacity="0.2"/><path d="M35 65h30v4H35z" class="muted-fill" opacity="0.4"/><circle cx="50" cy="25" r="10" class="primary-fill" opacity="0.15"/></svg>
        <h3>No se encontraron productos</h3>
        <p>Intenta con otros términos de búsqueda</p>
      </div>`;
    return;
  }
  grid.innerHTML = products.map((p, i) => {
    const badge = getStatusBadge(p.stock, p.minStock);
    return `
    <div class="product-card" style="animation-delay:${(i % 8) * 0.05}s">
      <div class="product-card-image" style="${getGradientStyle(p.id)}">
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
        <button class="btn btn-sm btn-ghost" onclick="editProduct(${p.id})" data-tooltip="Editar">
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
      <div class="category-icon" style="background:linear-gradient(135deg,${c.color}22,${c.color}11);color:${c.color}">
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
  const start = (currentPage - 1) * perPage;
  const pageItems = data.slice(start, start + perPage);

  tbody.innerHTML = pageItems.map(s => {
    const statusClass = { completado: 'badge-success', pendiente: 'badge-warning', cancelado: 'badge-danger' }[s.status] || 'badge-primary';
    return `<tr>
      <td>${s.id}</td>
      <td>${s.date}</td>
      <td>${s.customer}</td>
      <td>${s.items}</td>
      <td>$${s.total.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</td>
      <td><span class="badge ${statusClass}">${s.status}</span></td>
      <td class="actions-cell">
        <button class="btn btn-sm btn-ghost" onclick="showToast('Detalle de ${s.id}','info')" data-tooltip="Ver detalle"><span class="material-icons">visibility</span></button>
        <button class="btn btn-sm btn-ghost" onclick="showToast('Factura de ${s.id}','info')" data-tooltip="Factura"><span class="material-icons">description</span></button>
      </td>
    </tr>`;
  }).join('');

  activeRenderFn = () => renderSalesHistory(sales);
  initPagination(data.length, 'pagination');
}

function filterSales() {
  const status = document.getElementById('saleStatusFilter')?.value || 'all';
  let filtered = mockSales;
  if (status !== 'all') filtered = filtered.filter(s => s.status === status);
  currentPage = 1;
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
      <td><span class="badge ${u.active ? 'badge-success' : 'badge-danger'}">${u.active ? 'Activo' : 'Inactivo'}</span></td>
      <td class="actions-cell">
        <button class="btn btn-sm btn-ghost" onclick="editUser(${u.id})" data-tooltip="Editar"><span class="material-icons">edit</span></button>
        <button class="btn btn-sm btn-ghost" onclick="toggleUserStatus(${u.id})" data-tooltip="${u.active ? 'Desactivar' : 'Activar'}"><span class="material-icons">${u.active ? 'block' : 'check_circle'}</span></button>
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
  if (u) { u.active = !u.active; renderUsers(); showToast(`Usuario ${u.active ? 'activado' : 'desactivado'}`, 'success'); }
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
  showToast('Producto guardado correctamente', 'success');
}

/* ========== CATEGORY MODAL ========== */
function openNewCategory() {
  document.querySelectorAll('#categoryModal .form-input').forEach(i => i.value = '');
  openModal('categoryModal');
}

function saveCategory() {
  closeModal('categoryModal');
  showToast('Categoría guardada correctamente', 'success');
}

/* ========== USER MODAL ========== */
function openNewUser() {
  document.querySelectorAll('#userModal .form-input').forEach(i => i.value = '');
  openModal('userModal');
}

function saveUser() {
  closeModal('userModal');
  showToast('Usuario guardado correctamente', 'success');
}

/* ========== POS / CART ========== */
function addToCart(productId) {
  if (window.location.pathname.includes('sales') || document.getElementById('posProductGrid')) {
    const p = mockProducts.find(x => x.id === productId);
    if (!p) return;
    if (p.stock === 0) { showToast('Producto sin stock', 'error'); return; }
    const existing = cart.find(c => c.id === productId);
    if (existing) {
      if (existing.qty >= p.stock) { showToast('Stock insuficiente', 'warning'); return; }
      existing.qty++;
    } else {
      cart.push({ ...p, qty: 1 });
    }
    renderCart();
    showToast(`${p.name} agregado al carrito`, 'success', 1500);
  }
}

function removeFromCart(productId) {
  const item = cart.find(c => c.id === productId);
  cart = cart.filter(c => c.id !== productId);
  renderCart();
  if (item) showToast(`${item.name} eliminado del carrito`, 'info', 1500);
}

function updateCartQty(productId, delta) {
  const item = cart.find(c => c.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(productId); return; }
  const p = mockProducts.find(x => x.id === productId);
  if (p && item.qty > p.stock) { item.qty = p.stock; showToast('Stock máximo alcanzado', 'warning'); }
  renderCart();
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const subtotalEl = document.getElementById('cartSubtotal');
  const totalEl = document.getElementById('cartTotal');
  const countEl = document.getElementById('cartCount');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `<div class="empty-state" style="padding:30px 10px">
      <svg viewBox="0 0 100 100" fill="none" style="width:60px;height:60px"><rect x="25" y="30" width="50" height="40" rx="5" class="muted-fill" opacity="0.3"/><circle cx="38" cy="76" r="5" class="muted-fill" opacity="0.4"/><circle cx="62" cy="76" r="5" class="muted-fill" opacity="0.4"/><path d="M30 38h40l-5 20H35z" class="primary-fill" opacity="0.2"/></svg>
      <h3 style="font-size:1rem">Carrito vacío</h3>
      <p>Agrega productos desde el catálogo</p></div>`;
    if (subtotalEl) subtotalEl.textContent = '$0.00';
    if (totalEl) totalEl.textContent = '$0.00';
    if (countEl) countEl.textContent = '0';
    return;
  }

  container.innerHTML = cart.map(c => `
    <div class="pos-cart-item">
      <span class="material-icons">${c.image}</span>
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
      <button class="btn btn-sm btn-ghost btn-icon" onclick="removeFromCart(${c.id})" style="color:var(--danger)" data-tooltip="Eliminar">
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
  if (cart.length === 0) { showToast('El carrito está vacío', 'warning'); return; }
  const total = document.getElementById('cartTotal')?.textContent || '$0.00';
  const items = cart.reduce((s, c) => s + c.qty, 0);
  showToast(`Venta completada — ${items} artículos por ${total}`, 'success');
  cart = [];
  renderCart();
}

function posSearch(query) {
  const q = query.toLowerCase();
  const filtered = mockProducts.filter(p =>
    p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
  );
  const grid = document.getElementById('posProductGrid');
  if (!grid) return;
  grid.innerHTML = filtered.map((p, i) => {
    const disabled = p.stock === 0;
    return `
    <div class="product-card" style="${disabled ? 'opacity:0.5' : ''};animation-delay:${(i % 8) * 0.04}s">
      <div class="product-card-image" style="${getGradientStyle(p.id)}">
        <span class="material-icons">${p.image}</span>
        ${disabled ? '<span class="badge badge-danger">Agotado</span>' : `<span class="badge badge-primary">$${p.price.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</span>`}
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

  animateCountUp(document.getElementById('statTotalProducts'), totalProducts);
  animateCountUp(document.getElementById('statLowStock'), lowStock);
  animateCountUp(document.getElementById('statTotalValue'), totalValue);
  animateCountUp(document.getElementById('statTotalSales'), totalSales);

  if (typeof Chart !== 'undefined') {
    initChart();
  } else {
    const chartEl = document.getElementById('salesChartCanvas');
    if (chartEl) chartEl.insertAdjacentHTML('afterend', '<p style="text-align:center;color:var(--text-secondary);padding:40px">Cargando gráfico...</p>');
  }
  renderDashboardSales();
}

function initChart() {
  const canvas = document.getElementById('salesChartCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
      datasets: [{
        label: 'Ventas',
        data: [6500, 8000, 4500, 9000, 12000, 7500, 5000],
        backgroundColor: isDark ? 'rgba(45,212,191,0.6)' : 'rgba(13,115,119,0.6)',
        borderColor: isDark ? '#2DD4BF' : '#0D7377',
        borderWidth: 1,
        borderRadius: 6,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: isDark ? '#18181A' : '#FFFFFF',
          titleColor: isDark ? '#F5F5F4' : '#1C1917',
          bodyColor: isDark ? '#A8A29E' : '#78716C',
          borderColor: isDark ? '#27272A' : '#E7E5E4',
          borderWidth: 1,
          padding: 12,
          cornerRadius: 8,
          displayColors: false,
          callbacks: {
            label: (ctx) => '$' + ctx.parsed.y.toLocaleString('es-MX')
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' },
          ticks: {
            color: isDark ? '#A8A29E' : '#78716C',
            callback: (v) => '$' + (v / 1000).toFixed(0) + 'k'
          }
        },
        x: {
          grid: { display: false },
          ticks: { color: isDark ? '#A8A29E' : '#78716C' }
        }
      },
      animation: {
        duration: 800,
        easing: 'easeOutQuart'
      }
    }
  });
}

function renderDashboardSales() {
  const tbody = document.getElementById('dashboardSalesBody');
  if (!tbody) return;
  const recent = mockSales.slice(0, 5);
  tbody.innerHTML = recent.map(s => {
    const statusClass = { completado: 'badge-success', pendiente: 'badge-warning', cancelado: 'badge-danger' }[s.status] || 'badge-primary';
    return `<tr>
      <td>${s.id}</td>
      <td>${s.customer}</td>
      <td>$${s.total.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</td>
      <td><span class="badge ${statusClass}">${s.status}</span></td>
    </tr>`;
  }).join('');
}

/* ========== NOTIFICATION DROPDOWN ========== */
function toggleNotifDropdown() {
  const dd = document.getElementById('notifDropdown');
  if (dd) dd.classList.toggle('open');
}

document.addEventListener('click', function (e) {
  const dd = document.getElementById('notifDropdown');
  if (dd && !e.target.closest('.notif-trigger') && !e.target.closest('#notifDropdown')) {
    dd.classList.remove('open');
  }
});

/* ========== INIT ========== */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initRipple();
  initStagger();

  document.querySelectorAll('.sidebar-overlay').forEach(el => {
    el.addEventListener('click', toggleSidebar);
  });

  document.getElementById('productSearch')?.addEventListener('input', filterProducts);
  document.getElementById('categoryFilter')?.addEventListener('change', filterProducts);
  document.getElementById('saleStatusFilter')?.addEventListener('change', filterSales);
  document.getElementById('posSearch')?.addEventListener('input', (e) => posSearch(e.target.value));

  renderProducts(mockProducts);
  renderCategories();
  renderUsers();
  initDashboard();

  /* Sales history pagination */
  const salesBody = document.getElementById('salesTableBody');
  if (salesBody) {
    activeRenderFn = () => renderSalesHistory();
    renderSalesHistory(mockSales);
  }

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
