// ═══════════════════════════════════════════════════════════════════════════
//  StockVision AI — Frontend Logic
// ═══════════════════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {

    // ── DOM refs ────────────────────────────────────────────────────────
    const $ = id => document.getElementById(id);
    const tickerInput    = $('ticker-input');
    const searchBtn      = $('search-btn');
    const loadingOverlay = $('loading-overlay');
    const toast          = $('error-toast');
    const toastMsg       = $('toast-message');

    const el = {
        symbol:  $('stock-symbol'),
        price:   $('stock-price'),
        change:  $('stock-change'),
        name:    $('stock-name'),
        high:    $('stock-high'),
        low:     $('stock-low'),
        volume:  $('stock-volume'),
        cap:     $('stock-cap'),
    };

    let currentTicker = 'TSLA';

    // ── Helpers ─────────────────────────────────────────────────────────
    function fmt(n) {
        if (n == null || isNaN(n)) return '—';
        if (n >= 1e12) return (n / 1e12).toFixed(2) + 'T';
        if (n >= 1e9)  return (n / 1e9).toFixed(2)  + 'B';
        if (n >= 1e6)  return (n / 1e6).toFixed(2)  + 'M';
        if (n >= 1e3)  return (n / 1e3).toFixed(1)  + 'K';
        return n.toLocaleString();
    }

    function showToast(msg) {
        toastMsg.textContent = msg;
        toast.classList.add('visible');
        setTimeout(() => toast.classList.remove('visible'), 4000);
    }

    // ── Fetch & Render ──────────────────────────────────────────────────
    async function fetchStock(ticker) {
        loadingOverlay.style.display = 'flex';
        currentTicker = ticker;

        try {
            const res = await fetch(`/api/stock/${encodeURIComponent(ticker)}`);
            const data = await res.json();

            if (data.error) {
                showToast(data.error);
                return;
            }

            updateCards(data.info, ticker);
            drawChart(data);
        } catch (err) {
            console.error(err);
            showToast('Network error — could not reach the server.');
        } finally {
            loadingOverlay.style.display = 'none';
        }
    }

    // ── Update metric cards ─────────────────────────────────────────────
    function updateCards(info, ticker) {
        const cur = info.currency === 'USD' ? '$' : info.currency + ' ';

        el.symbol.textContent = ticker.toUpperCase();
        el.name.textContent   = info.name || ticker;

        const price = Number(info.price);
        el.price.textContent = isNaN(price) ? '—' : cur + price.toFixed(2);

        const change = Number(info.change);
        if (!isNaN(change)) {
            el.change.textContent = (change >= 0 ? '+' : '') + change.toFixed(2) + '%';
            el.change.className  = 'metric-change ' + (change >= 0 ? 'change-up' : 'change-down');
        } else {
            el.change.textContent = '';
        }

        const high = Number(info.high);
        el.high.textContent = isNaN(high) ? '—' : cur + high.toFixed(2);

        const low = Number(info.low);
        el.low.textContent = isNaN(low) ? '—' : cur + low.toFixed(2);

        el.volume.textContent = info.volume ? fmt(info.volume) : '—';
        el.cap.textContent    = info.marketCap ? fmt(info.marketCap) : '—';
    }

    // ── Draw Plotly chart ───────────────────────────────────────────────
    function drawChart(data) {
        const traces = [];

        // Historical close
        traces.push({
            x: data.historical.dates,
            y: data.historical.prices,
            name: 'Close',
            type: 'scatter',
            mode: 'lines',
            line: { color: '#6366f1', width: 2.5, shape: 'spline' },
            fill: 'tozeroy',
            fillcolor: 'rgba(99, 102, 241, 0.08)',
        });

        // MA 50
        if (data.moving_averages) {
            traces.push({
                x: data.moving_averages.dates,
                y: data.moving_averages.ma50,
                name: 'MA 50',
                type: 'scatter',
                mode: 'lines',
                line: { color: '#22d3ee', width: 1.5 },
                connectgaps: true,
            });
            traces.push({
                x: data.moving_averages.dates,
                y: data.moving_averages.ma200,
                name: 'MA 200',
                type: 'scatter',
                mode: 'lines',
                line: { color: '#f59e0b', width: 1.5 },
                connectgaps: true,
            });
        }

        // Prediction
        traces.push({
            x: data.prediction.dates,
            y: data.prediction.prices,
            name: 'Prediction',
            type: 'scatter',
            mode: 'lines',
            line: { color: '#10b981', width: 2.5, dash: 'dot' },
        });

        const layout = {
            paper_bgcolor: 'rgba(0,0,0,0)',
            plot_bgcolor:  'rgba(0,0,0,0)',
            font: { color: '#475569', family: 'Inter, sans-serif', size: 12 },
            margin: { t: 30, r: 30, l: 55, b: 40 },
            xaxis: {
                gridcolor: 'rgba(255,255,255,0.04)',
                zeroline: false,
                showline: false,
                tickfont: { size: 11 },
            },
            yaxis: {
                gridcolor: 'rgba(255,255,255,0.04)',
                zeroline: false,
                showline: false,
                tickprefix: '$',
                tickfont: { size: 11 },
            },
            legend: {
                x: 0, y: 1.12,
                orientation: 'h',
                font: { size: 11, color: '#64748b' },
            },
            hovermode: 'x unified',
            hoverlabel: {
                bgcolor: '#1e1b4b',
                bordercolor: 'rgba(255,255,255,0.1)',
                font: { color: '#e2e8f0', family: 'Inter', size: 12 },
            },
        };

        Plotly.newPlot('prediction-chart', traces, layout, {
            responsive: true,
            displayModeBar: false,
        });
    }

    // ── Event listeners ─────────────────────────────────────────────────
    searchBtn.addEventListener('click', () => {
        const t = tickerInput.value.trim().toUpperCase();
        if (t) fetchStock(t);
    });

    tickerInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') searchBtn.click();
    });

    // ── Initial load ────────────────────────────────────────────────────
    tickerInput.value = 'TSLA';
    fetchStock('TSLA');
});
