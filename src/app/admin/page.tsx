import { createClient } from '@/utils/supabase/server'
import { ShoppingBag, ChevronRight, TrendingUp, Users, PackageOpen } from 'lucide-react'
import Link from 'next/link'

export default async function AdminDashboard() {
  const supabase = await createClient()

  // Fetch all orders to calculate metrics
  const { data: allOrders } = await supabase
    .from('orders')
    .select('id, total_amount, status, created_at, shipping_address, profiles(full_name)')
    .order('created_at', { ascending: false })

  const orders = allOrders || []

  // Metrics Calculations
  const totalRevenue = orders
    .filter(o => o.status !== 'cancelled')
    .reduce((sum, order) => sum + Number(order.total_amount), 0)

  const activeOrders = orders.filter(o => ['pending', 'processing', 'shipped'].includes(o.status)).length

  // Fetch Total Customers (Role: user)
  const { count: customersCount } = await supabase
    .from('profiles')
    .select('*', { count: 'exact', head: true })

  const totalCustomers = customersCount || 0
  const recentOrders = orders.slice(0, 5)

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-surface-container-low p-6 rounded-2xl border border-border/50 shadow-sm flex flex-col justify-between">
          <div className="flex items-center gap-3 text-muted-foreground mb-4">
            <div className="p-2 bg-primary/10 rounded-lg"><TrendingUp className="h-5 w-5 text-primary" /></div>
            <h3 className="text-sm font-medium uppercase tracking-wider">Total Revenue</h3>
          </div>
          <p className="text-4xl font-serif font-bold text-on_surface">${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
        </div>
        
        <div className="bg-surface-container-low p-6 rounded-2xl border border-border/50 shadow-sm flex flex-col justify-between">
          <div className="flex items-center gap-3 text-muted-foreground mb-4">
            <div className="p-2 bg-blue-500/10 rounded-lg"><PackageOpen className="h-5 w-5 text-blue-500" /></div>
            <h3 className="text-sm font-medium uppercase tracking-wider">Active Orders</h3>
          </div>
          <p className="text-4xl font-serif font-bold text-on_surface">{activeOrders}</p>
        </div>
        
        <div className="bg-surface-container-low p-6 rounded-2xl border border-border/50 shadow-sm flex flex-col justify-between">
          <div className="flex items-center gap-3 text-muted-foreground mb-4">
            <div className="p-2 bg-green-500/10 rounded-lg"><Users className="h-5 w-5 text-green-500" /></div>
            <h3 className="text-sm font-medium uppercase tracking-wider">Total Customers</h3>
          </div>
          <p className="text-4xl font-serif font-bold text-on_surface">{totalCustomers}</p>
        </div>
      </div>
      
      <div className="bg-surface-container-low p-8 rounded-2xl border border-border/50 shadow-sm min-h-[400px]">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-xl font-bold">Recent Activity</h2>
          <Link href="/admin/orders" className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
            View All <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        {recentOrders.length > 0 ? (
          <div className="space-y-4">
            {recentOrders.map(order => {
              // Extract customer name
              // @ts-ignore
              let customerName = Array.isArray(order.profiles) ? order.profiles[0]?.full_name : order.profiles?.full_name
              if (!customerName && order.shipping_address) {
                // @ts-ignore
                customerName = order.shipping_address.name
              }
              
              const statusColors: any = {
                'pending': 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
                'processing': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
                'shipped': 'bg-purple-500/10 text-purple-600 border-purple-500/20',
                'delivered': 'bg-green-500/10 text-green-600 border-green-500/20',
                'cancelled': 'bg-destructive/10 text-destructive border-destructive/20',
              }

              return (
                <div key={order.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-border/50 bg-background/50 hover:bg-background transition-colors gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center border border-border/50">
                      <ShoppingBag className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-bold text-on_surface">{customerName || 'Guest Customer'}</p>
                      <p className="text-xs text-muted-foreground font-mono mt-1">ID: {order.id.split('-')[0].toUpperCase()} • {new Date(order.created_at).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 sm:justify-end">
                    <p className="font-serif font-bold text-lg">${Number(order.total_amount).toFixed(2)}</p>
                    <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${statusColors[order.status] || 'bg-muted text-muted-foreground border-border'}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="p-12 text-center border border-dashed border-border/50 rounded-xl">
            <ShoppingBag className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground">No recent orders found.</p>
          </div>
        )}
      </div>
    </div>
  )
}
