import { ShoppingBag } from 'lucide-react'
import { createClient } from '@/utils/supabase/server'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { OrderStatusSelect } from '@/components/admin/OrderStatusSelect'

export default async function AdminOrdersPage() {
  const supabase = await createClient()

  // Fetch orders with customer profiles
  const { data: orders } = await supabase
    .from('orders')
    .select('*, profiles(full_name)')
    .order('created_at', { ascending: false })

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold mb-1 text-on_surface">Orders</h1>
        <p className="text-on_surface_variant text-sm">Manage incoming orders and update their fulfillment status.</p>
      </div>

      <div className="bg-surface-container-low rounded-xl border border-outline-variant/30 overflow-hidden">
        {orders && orders.length > 0 ? (
          <Table>
            <TableHeader className="bg-surface-container">
              <TableRow className="border-outline-variant/30 hover:bg-transparent">
                <TableHead className="text-on_surface_variant">Order ID</TableHead>
                <TableHead className="text-on_surface_variant">Customer</TableHead>
                <TableHead className="text-on_surface_variant">Date</TableHead>
                <TableHead className="text-on_surface_variant">Total</TableHead>
                <TableHead className="text-on_surface_variant">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id} className="border-outline-variant/30 hover:bg-surface-container/50 transition-colors">
                  <TableCell className="font-mono text-xs text-on_surface_variant">
                    {order.id.split('-')[0].toUpperCase()}
                  </TableCell>
                  <TableCell className="font-medium text-on_surface">
                    {/* Supabase returns joined tables as an object or array of objects */}
                    {(Array.isArray(order.profiles) ? order.profiles[0]?.full_name : order.profiles?.full_name) || order.customer_name || 'Unknown Customer'}
                  </TableCell>
                  <TableCell className="text-on_surface_variant">
                    {new Date(order.created_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-on_surface font-medium">
                    ${Number(order.total_amount).toFixed(2)}
                  </TableCell>
                  <TableCell>
                    <OrderStatusSelect orderId={order.id} currentStatus={order.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="p-12 text-center">
            <ShoppingBag className="h-12 w-12 text-on_surface_variant/30 mx-auto mb-4" />
            <h3 className="font-serif text-xl font-bold text-on_surface mb-2">No orders yet</h3>
            <p className="text-on_surface_variant">When customers place orders, they will appear here.</p>
          </div>
        )}
      </div>
    </div>
  )
}
