// ── CHART DEFAULTS ──────────────────────────────────────
const CHART_DEFAULTS = {
  responsive: true,
  maintainAspectRatio: false,
  animation: { duration: 600, easing: 'easeOutQuart' },
  plugins: {
    legend: {
      labels: {
        color: '#64748b',
        font: { size: 12, family: 'DM Sans' },
        padding: 16,
        usePointStyle: true,
      }
    },
    tooltip: {
      backgroundColor: '#1e293b',
      titleColor: '#f1f5f9',
      bodyColor: '#94a3b8',
      padding: 12,
      cornerRadius: 8,
      titleFont: { size: 13, weight: '600', family: 'DM Sans' },
      bodyFont: { size: 12, family: 'DM Sans' },
    }
  },
  scales: {
    x: {
      grid: { color: '#f1f5f9', drawBorder: false },
      ticks: { color: '#94a3b8', font: { size: 11, family: 'DM Sans' } },
      border: { display: false },
    },
    y: {
      grid: { color: '#f1f5f9', drawBorder: false },
      ticks: { color: '#94a3b8', font: { size: 11, family: 'DM Sans' } },
      border: { display: false },
    }
  }
};

// Set chart global defaults
if (typeof Chart !== 'undefined') {
  Chart.defaults.font.family = 'DM Sans';
  Chart.defaults.color = '#64748b';
}

// ── HELPERS ──────────────────────────────────────────────
function riskBadge(risk) {
  const map = { Low: 'low', Medium: 'medium', High: 'high', Critical: 'critical' };
  return `<span class="risk-badge ${map[risk] || 'low'}">${risk}</span>`;
}

function riskFromValue(v) {
  if (v > 1500) return 'Critical';
  if (v > 800) return 'High';
  if (v > 400) return 'Medium';
  return 'Low';
}

function fmtNum(n, dec = 0) {
  if (n == null || isNaN(n)) return '—';
  return Number(n).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

function fmtMoney(n) {
  if (!n) return '—';
  return '$' + Number(n).toLocaleString('en-US');
}

function animateCount(id, target, dec = 0) {
  const el = document.getElementById(id);
  if (!el) return;
  const duration = 1000;
  const start = performance.now();
  function step(now) {
    const pct = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - pct, 3);
    el.textContent = (target * ease).toFixed(dec);
    if (pct < 1) requestAnimationFrame(step);
    else el.textContent = fmtNum(target, dec);
  }
  requestAnimationFrame(step);
}

function riskColor(risk) {
  return { Low: '#22c55e', Medium: '#eab308', High: '#f97316', Critical: '#ef4444' }[risk] || '#94a3b8';
}

function valueColor(v) {
  if (v > 1500) return '#ef4444';
  if (v > 800) return '#f97316';
  if (v > 400) return '#eab308';
  return '#22c55e';
}

// ── FILTER HELPERS ───────────────────────────────────────
function debounce(fn, delay = 250) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}
