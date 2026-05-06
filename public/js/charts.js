/* charts.js — Chart.js wrappers */
const Charts = {
  instances: {},

  colors: {
    income: '#22C55E', expense: '#EF4444', primary: '#3B82F6',
    palette: ['#3B82F6','#22C55E','#EF4444','#F59E0B','#8B5CF6','#EC4899','#06B6D4','#84CC16','#F97316','#6366F1']
  },

  destroy(key) {
    if (this.instances[key]) { this.instances[key].destroy(); delete this.instances[key]; }
  },

  getChartOptions() {
    const isDark = document.documentElement.dataset.theme !== 'light';
    const textColor = isDark ? '#94A3B8' : '#475569';
    const gridColor = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { 
          labels: { color: textColor, padding: 15, font: { size: 11 } } 
        },
        tooltip: { 
          callbacks: { label: (c) => ` ₹${c.parsed.toLocaleString('en-IN')}` },
          backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
          titleColor: isDark ? '#F8FAFC' : '#0F172A',
          bodyColor: isDark ? '#94A3B8' : '#475569',
          borderColor: isDark ? '#334155' : '#E2E8F0',
          borderWidth: 1
        }
      },
      scales: {
        x: { grid: { color: gridColor }, ticks: { color: textColor } },
        y: { grid: { color: gridColor }, ticks: { color: textColor, callback: (v) => '₹' + v.toLocaleString('en-IN') } }
      }
    };
  },

  pie(canvasId, labels, data) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx || !data || data.length === 0) return;
    const isDark = document.documentElement.dataset.theme !== 'light';
    const textColor = isDark ? '#94A3B8' : '#475569';
    this.instances[canvasId] = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{ data, backgroundColor: this.colors.palette, borderWidth: 0, hoverOffset: 8 }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { position: 'bottom', labels: { color: textColor, padding: 12, font: { size: 11 } } },
          tooltip: { 
            callbacks: { label: (c) => ` ₹${c.parsed.toLocaleString('en-IN')}` },
            backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
            titleColor: isDark ? '#F8FAFC' : '#0F172A',
            bodyColor: isDark ? '#94A3B8' : '#475569',
            borderColor: isDark ? '#334155' : '#E2E8F0',
            borderWidth: 1
          }
        }
      }
    });
  },

  bar(canvasId, labels, incomeData, expenseData) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    this.instances[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Income', data: incomeData, backgroundColor: 'rgba(34, 197, 94, 0.8)', borderRadius: 6, borderSkipped: false },
          { label: 'Expenses', data: expenseData, backgroundColor: 'rgba(239, 68, 68, 0.8)', borderRadius: 6, borderSkipped: false }
        ]
      },
      options: this.getChartOptions()
    });
  },

  line(canvasId, labels, data) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    this.instances[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Expenses',
          data,
          borderColor: '#EF4444',
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          borderWidth: 2.5,
          pointBackgroundColor: '#EF4444',
          pointRadius: 4,
          fill: true,
          tension: 0.4
        }]
      },
      options: this.getChartOptions()
    });
  },

  buildFromSummary(summary) {
    try {
      const { categoryBreakdown = [], monthlyTrend = [] } = summary;

      // Pie chart for category breakdown
      if (categoryBreakdown && categoryBreakdown.length) {
        this.pie('pie-chart', categoryBreakdown.map(c => c._id), categoryBreakdown.map(c => c.total));
        this.pie('analytics-pie-chart', categoryBreakdown.map(c => c._id), categoryBreakdown.map(c => c.total));
      }

      // Build monthly bar & line data
      const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      const map = {};
      monthlyTrend.forEach(d => {
        if (!d || !d._id) return;
        const key = `${d._id.year}-${d._id.month}`;
        if (!map[key]) map[key] = { label: monthNames[d._id.month - 1] || 'Unknown', income: 0, expense: 0 };
        if (d._id.type === 'income') map[key].income = d.total;
        else map[key].expense = d.total;
      });
      const entries = Object.values(map);
      
      if (entries.length) {
        this.bar('bar-chart', entries.map(e => e.label), entries.map(e => e.income), entries.map(e => e.expense));
        this.bar('analytics-bar-chart', entries.map(e => e.label), entries.map(e => e.income), entries.map(e => e.expense));
        this.line('analytics-line-chart', entries.map(e => e.label), entries.map(e => e.expense));
      }
    } catch (e) {
      console.error('Chart build error:', e);
    }
  }
};