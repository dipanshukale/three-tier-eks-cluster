import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, Box, ChevronDown, ClipboardCheck, Factory, LayoutDashboard, LogOut, Milk, ShoppingCart, Users } from 'lucide-react'

const menu = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'Milk collection', icon: Milk },
  { name: 'Suppliers', icon: Users },
  { name: 'Quality', icon: ClipboardCheck },
  { name: 'Production', icon: Factory },
  { name: 'Inventory', icon: Box },
  { name: 'Orders', icon: ShoppingCart },
]

type Dashboard = {
  milkCollectedLitres: number
  collections: number
  activeInventoryLots: number
  inventoryQuantity: number
  pendingOrders: number
  customers: number
  suppliers: number
}

export function PortalPage() {
  const [active, setActive] = useState('Overview')
  const [range, setRange] = useState('7 days')
  const [dashboard, setDashboard] = useState<Dashboard | null>(null)
  const [collections, setCollections] = useState<any[]>([])
  const [suppliers, setSuppliers] = useState<any[]>([])
  const [inventory, setInventory] = useState<any[]>([])
  const [orders, setOrders] = useState<any[]>([])
  const [user, setUser] = useState<any>(null)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const baseUrl = import.meta.env.VITE_API_URL ?? '/api/v1'
  const token = localStorage.getItem('dairyflow_token')

  const api = useCallback(async (path: string, options: RequestInit = {}) => {
    const response = await fetch(`${baseUrl}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}`, ...options.headers },
    })
    const body = await response.json()
    if (!response.ok) throw new Error(body.error?.message ?? 'Unable to load data.')
    return body.data
  }, [baseUrl, token])
  const setErrorMessage = useCallback((reason: unknown) => {
    setError(reason instanceof Error ? reason.message : 'Unable to load data.')
  }, [])

  useEffect(() => {
    void Promise.all([
      api('/auth/me'),
      api('/operations/dashboard'),
    ]).then(([me, data]) => { setUser(me); setDashboard(data) }).catch((reason) => {
      setError(reason instanceof Error ? reason.message : 'Unable to load portal.')
      if (reason instanceof Error && reason.message.includes('token')) {
        localStorage.removeItem('dairyflow_token')
        navigate('/login')
      }
    })
  }, [api, navigate])

  useEffect(() => {
    if (active === 'Milk collection') void api('/operations/milk').then(setCollections).catch(setErrorMessage)
    if (active === 'Suppliers') void api('/operations/suppliers').then(setSuppliers).catch(setErrorMessage)
    if (active === 'Inventory') void api('/operations/inventory').then(setInventory).catch(setErrorMessage)
    if (active === 'Orders') void api('/operations/orders').then(setOrders).catch(setErrorMessage)
  }, [active, api, setErrorMessage])

  const logout = () => {
    localStorage.removeItem('dairyflow_token')
    navigate('/login')
  }

  return (
    <section className="portal-page">
      <aside className="portal-sidebar">
        <div className="portal-brand"><span>DF</span><strong>DairyFlow</strong></div>
        <nav>
          {menu.map((item) => (
            <button className={active === item.name ? 'active' : ''} onClick={() => setActive(item.name)} key={item.name}>
              <item.icon size={17} /> {item.name}
            </button>
          ))}
        </nav>
        <button className="portal-logout" onClick={logout}><LogOut size={16} /> Sign out</button>
        <div className="portal-user"><span>{user?.name?.slice(0, 2).toUpperCase() ?? 'DF'}</span><div><strong>{user?.name ?? 'DairyFlow user'}</strong><small>{user?.role?.replaceAll('_', ' ') ?? 'Account'}</small></div></div>
      </aside>
      <div className="portal-main">
        <header className="portal-header">
          <div><p>Operational view</p><h1>{active}</h1></div>
          <div className="portal-tools">
            <button className="range-button" onClick={() => setRange(range === '7 days' ? 'Today' : '7 days')}>{range}<ChevronDown size={14} /></button>
            <button className="notification-button" aria-label="Notifications"><Bell size={18} /><i /></button>
          </div>
        </header>
        {error && <div className="portal-error">{error}</div>}
        {active === 'Overview' && dashboard && (
          <>
            <div className="kpi-grid">
              <div><span>Milk collected</span><strong>{dashboard.milkCollectedLitres.toLocaleString()} L</strong><small>{dashboard.collections} collections</small></div>
              <div><span>Active inventory lots</span><strong>{dashboard.activeInventoryLots}</strong><small>{dashboard.inventoryQuantity.toLocaleString()} units</small></div>
              <div><span>Pending orders</span><strong>{dashboard.pendingOrders}</strong><small>{dashboard.customers} customers</small></div>
              <div><span>Active suppliers</span><strong>{dashboard.suppliers}</strong><small>Verified network</small></div>
            </div>
            <div className="portal-grid">
              <div className="operations-chart">
                <div className="panel-title"><div><p>Production throughput</p><strong>Recent activity</strong></div><span>Live</span></div>
                <div className="live-placeholder"><div className="live-ring" /><strong>{dashboard.collections}</strong><span>milk collections in 7 days</span></div>
              </div>
              <div className="batch-list">
                <div className="panel-title"><div><p>Operations summary</p><strong>Current state</strong></div></div>
                <div className="batch-row"><div><strong>Milk</strong><span>Collection pipeline</span></div><div><span>{dashboard.collections} records</span></div></div>
                <div className="batch-row"><div><strong>Inventory</strong><span>Available lots</span></div><div><span>{dashboard.activeInventoryLots} lots</span></div></div>
                <div className="batch-row"><div><strong>Orders</strong><span>Awaiting completion</span></div><div><span>{dashboard.pendingOrders} pending</span></div></div>
              </div>
            </div>
          </>
        )}
        {active === 'Milk collection' && (
          <DataTable title="Milk collections" columns={['Code', 'Supplier', 'Quantity', 'Fat', 'SNF', 'Status']} rows={collections.map((item) => [
            item.collectionCode, item.supplier?.name ?? '—', `${item.quantityLitres} L`, `${item.fatPercentage}%`, `${item.snfPercentage}%`, item.status,
          ])} />
        )}
        {active === 'Suppliers' && (
          <DataTable title="Supplier directory" columns={['Registration', 'Name', 'Phone', 'Status']} rows={suppliers.map((item) => [
            item.registrationNumber, item.name, item.phone, item.status,
          ])} />
        )}
        {active === 'Inventory' && (
          <DataTable title="Inventory lots" columns={['Batch', 'Product', 'Quantity', 'Location', 'Expiry', 'Status']} rows={inventory.map((item) => [
            item.batchCode, item.product?.name ?? '—', `${item.quantity} ${item.unit}`, item.warehouseLocation, new Date(item.expiryDate).toLocaleDateString(), item.status,
          ])} />
        )}
        {active === 'Orders' && (
          <DataTable title="Customer orders" columns={['Order', 'Status', 'Subtotal', 'Total', 'Payment']} rows={orders.map((item) => [
            item.orderNumber, item.status, `₹${item.subtotal}`, `₹${item.total}`, item.payment?.status,
          ])} />
        )}
        {['Quality', 'Production'].includes(active) && (
          <div className="module-placeholder"><div className="module-icon"><ClipboardCheck size={28} /></div><h2>{active} workspace</h2><p>Use the collection and inventory records for quality and production operations. This workspace is connected to the same authenticated DairyFlow API.</p><button className="button button-dark" onClick={() => setActive('Overview')}>Return to overview</button></div>
        )}
      </div>
    </section>
  )
}

function DataTable({ title, columns, rows }: { title: string; columns: string[]; rows: any[][] }) {
  return (
    <div className="data-table-panel">
      <div className="panel-title"><div><p>Operational records</p><strong>{title}</strong></div><span>{rows.length} records</span></div>
      {rows.length ? (
        <div className="table-scroll"><table><thead><tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr></thead><tbody>{rows.map((row, index) => <tr key={index}>{row.map((value, cell) => <td key={cell}>{value}</td>)}</tr>)}</tbody></table></div>
      ) : <div className="empty-state">No records have been created yet.</div>}
    </div>
  )
}
