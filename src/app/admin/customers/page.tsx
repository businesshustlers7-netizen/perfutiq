import { Users } from 'lucide-react'
import { createClient } from '@/utils/supabase/server'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

export default async function AdminCustomersPage() {
  const supabase = await createClient()

  // Fetch profiles (customers and admins)
  const { data: customers } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold mb-1 text-on_surface">Customers</h1>
        <p className="text-on_surface_variant text-sm">View all registered users on the Perfutiq platform.</p>
      </div>

      <div className="bg-surface-container-low rounded-xl border border-outline-variant/30 overflow-hidden">
        {customers && customers.length > 0 ? (
          <Table>
            <TableHeader className="bg-surface-container">
              <TableRow className="border-outline-variant/30 hover:bg-transparent">
                <TableHead className="text-on_surface_variant">User ID</TableHead>
                <TableHead className="text-on_surface_variant">Full Name</TableHead>
                <TableHead className="text-on_surface_variant">Role</TableHead>
                <TableHead className="text-on_surface_variant">Joined</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customers.map((customer) => (
                <TableRow key={customer.id} className="border-outline-variant/30 hover:bg-surface-container/50 transition-colors">
                  <TableCell className="font-mono text-xs text-on_surface_variant">
                    {customer.id.split('-')[0]}
                  </TableCell>
                  <TableCell className="font-medium text-on_surface">
                    {customer.full_name || 'Unnamed User'}
                  </TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      customer.role === 'admin' 
                        ? 'bg-primary/10 text-primary' 
                        : 'bg-surface-container text-on_surface_variant'
                    }`}>
                      {customer.role === 'admin' ? 'Administrator' : 'Customer'}
                    </span>
                  </TableCell>
                  <TableCell className="text-on_surface_variant text-sm">
                    {new Date(customer.created_at).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="p-12 text-center">
            <Users className="h-12 w-12 text-on_surface_variant/30 mx-auto mb-4" />
            <h3 className="font-serif text-xl font-bold text-on_surface mb-2">No customers found</h3>
            <p className="text-on_surface_variant">Users will appear here when they register an account.</p>
          </div>
        )}
      </div>
    </div>
  )
}
