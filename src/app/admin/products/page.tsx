import Link from 'next/link'
import { Plus, Package } from 'lucide-react'
import { createClient } from '@/utils/supabase/server'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

export default async function AdminProductsPage() {
  const supabase = await createClient()

  // Fetch products
  const { data: products } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-serif text-3xl font-bold mb-1 text-on_surface">Inventory</h1>
          <p className="text-on_surface_variant text-sm">Manage your product catalog and stock levels.</p>
        </div>
        <Link href="/admin/products/new">
          <Button className="bg-gradient-to-br from-primary to-primary_container text-on_primary hover:opacity-90 transition-opacity flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add Product
          </Button>
        </Link>
      </div>

      <div className="bg-surface-container-low rounded-xl border border-outline-variant/30 overflow-hidden">
        {products && products.length > 0 ? (
          <Table>
            <TableHeader className="bg-surface-container">
              <TableRow className="border-outline-variant/30 hover:bg-transparent">
                <TableHead className="w-[80px] text-on_surface_variant">Image</TableHead>
                <TableHead className="text-on_surface_variant">Name</TableHead>
                <TableHead className="text-on_surface_variant">Price</TableHead>
                <TableHead className="text-on_surface_variant">Stock</TableHead>
                <TableHead className="text-on_surface_variant">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id} className="border-outline-variant/30 hover:bg-surface-container/50 transition-colors">
                  <TableCell>
                    {product.image_url ? (
                      <div className="h-10 w-10 rounded-md overflow-hidden bg-surface-container">
                        <img src={product.image_url} alt={product.name} className="h-full w-full object-cover" />
                      </div>
                    ) : (
                      <div className="h-10 w-10 rounded-md bg-surface-container flex items-center justify-center">
                        <Package className="h-5 w-5 text-on_surface_variant/50" />
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="font-medium text-on_surface">{product.name}</TableCell>
                  <TableCell className="text-on_surface_variant">${Number(product.price).toFixed(2)}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${product.stock_quantity > 10 ? 'bg-green-500/10 text-green-600' : product.stock_quantity > 0 ? 'bg-yellow-500/10 text-yellow-600' : 'bg-error/10 text-error'}`}>
                      {product.stock_quantity} in stock
                    </span>
                  </TableCell>
                  <TableCell>
                    {product.is_featured && (
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                        Featured
                      </span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="p-12 text-center">
            <Package className="h-12 w-12 text-on_surface_variant/30 mx-auto mb-4" />
            <h3 className="font-serif text-xl font-bold text-on_surface mb-2">No products found</h3>
            <p className="text-on_surface_variant mb-6">Your inventory is empty. Start by adding your first product.</p>
            <Link href="/admin/products/new">
              <Button variant="outline" className="border-primary/20 text-primary hover:bg-primary/5">
                Add Your First Product
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
