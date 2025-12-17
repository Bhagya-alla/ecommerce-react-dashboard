
import { useEffect, useRef } from 'react'
import { products } from '@/data/products'
import { Chart, LineController, LineElement, PointElement, LinearScale, Title, CategoryScale, BarController, BarElement } from 'chart.js'
Chart.register(LineController, LineElement, PointElement, LinearScale, Title, CategoryScale, BarController, BarElement)

const orders = [
  { id: 'ORD-1001', sku: 'SKU-100', qty: 2, amount: 59.98, date: '2025-12-08' },
  { id: 'ORD-1002', sku: 'SKU-103', qty: 1, amount: 29.99, date: '2025-12-09' },
  { id: 'ORD-1003', sku: 'SKU-101', qty: 3, amount: 149.97, date: '2025-12-09' },
]

export default function AdminDashboard() {
  const lineRef = useRef<HTMLCanvasElement>(null)
  const barRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (!lineRef.current || !barRef.current) return
    const line = new Chart(lineRef.current, { type: 'line', data: { labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], datasets: [{ label: 'Revenue', data: [120,190,160,220,250,300,280], borderColor: '#7c3aed', tension: 0.3 }] }, options: { responsive: true, plugins: { title: { display: true, text: 'Weekly Revenue' } } } })
    const bar = new Chart(barRef.current, { type: 'bar', data: { labels: products.slice(0,5).map(p => p.name), datasets: [{ label: 'Units Sold', data: [30,18,24,12,20], backgroundColor: '#1f2937' }] }, options: { responsive: true, plugins: { title: { display: true, text: 'Top Products' } } } })
    return () => { line.destroy(); bar.destroy() }
  }, [])

  const kpi = { revenue: 489.95, ordersCount: orders.length, conversion: 3.7 }
  return (
    <section>
      <header className="pageHeader"><h1>Admin Dashboard</h1></header>
      <div className="kpis">
        <div className="kpi"><span>Revenue</span><strong>${kpi.revenue.toFixed(2)}</strong></div>
        <div className="kpi"><span>Orders</span><strong>{kpi.ordersCount}</strong></div>
        <div className="kpi"><span>Conversion</span><strong>{kpi.conversion}%</strong></div>
      </div>
      <div className="charts">
        <canvas ref={lineRef} aria-label="Revenue chart" />
        <canvas ref={barRef} aria-label="Top products chart" />
      </div>
      <h2>Recent Orders</h2>
      <table className="table">
        <thead><tr><th>ID</th><th>SKU</th><th>Qty</th><th>Amount</th><th>Date</th></tr></thead>
        <tbody>
          {orders.map(o => (<tr key={o.id}><td>{o.id}</td><td>{o.sku}</td><td>{o.qty}</td><td>${o.amount.toFixed(2)}</td><td>{o.date}</td></tr>))}
        </tbody>
      </table>
    </section>
  )
}
