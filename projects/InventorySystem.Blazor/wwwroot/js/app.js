// Theme
function toggleTheme() {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
}

function getTheme() {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// Toast (fallback for quick demos)
function showToast(message, type) {
    const container = document.querySelector('.toast-container') || (() => {
        const c = document.createElement('div'); c.className = 'toast-container'; document.body.appendChild(c); return c;
    })();
    const icons = { success: 'check_circle', error: 'error', warning: 'warning', info: 'info' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span class="material-icons">${icons[type]||'info'}</span><span class="toast-message">${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => { toast.classList.add('removing'); setTimeout(() => toast.remove(), 250); }, 3000);
}

// Chart global for Blazor interop
window.chartInstances = {};

window.initDashboardChart = function(canvasId, isDark) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (window.chartInstances[canvasId]) window.chartInstances[canvasId].destroy();
    window.chartInstances[canvasId] = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'],
            datasets: [{
                label: 'Ventas', data: [6500,8000,4500,9000,12000,7500,5000],
                backgroundColor: isDark ? 'rgba(45,212,191,0.6)' : 'rgba(13,115,119,0.6)',
                borderColor: isDark ? '#2DD4BF' : '#0D7377',
                borderWidth: 1, borderRadius: 6, borderSkipped: false,
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: true,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, grid: { color: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }, ticks: { color: isDark ? '#A8A29E' : '#78716C' } },
                x: { grid: { display: false }, ticks: { color: isDark ? '#A8A29E' : '#78716C' } }
            }
        }
    });
};
