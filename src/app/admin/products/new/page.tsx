'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { createProduct } from '@/app/admin/products/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'

export default function NewProductPage() {
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(formData: FormData) {
    setIsLoading(true)
    setError(null)
    const result = await createProduct(formData)
    if (result?.error) {
      setError(result.error)
      setIsLoading(false)
    }
    // Redirect is handled by the server action on success
  }

  return (
    <div className="max-w-3xl mx-auto pb-12">
      <div className="mb-8">
        <Link href="/admin/products" className="inline-flex items-center text-sm font-medium text-on_surface_variant hover:text-primary transition-colors mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Inventory
        </Link>
        <h1 className="font-serif text-3xl font-bold text-on_surface">Add New Product</h1>
      </div>

      <div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/30 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-30" />
        
        <form action={handleSubmit} className="space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-on_surface">Product Name</Label>
                <Input 
                  id="name" 
                  name="name" 
                  required 
                  placeholder="e.g. Midnight Oud Reserve"
                  className="bg-transparent border-b border-outline-variant/30 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary transition-colors text-on_surface" 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="scent_profile" className="text-on_surface">Scent Profile</Label>
                <Input 
                  id="scent_profile" 
                  name="scent_profile" 
                  placeholder="e.g. Woody, Amber, Spice"
                  className="bg-transparent border-b border-outline-variant/30 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary transition-colors text-on_surface" 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price" className="text-on_surface">Price ($)</Label>
                  <Input 
                    id="price" 
                    name="price" 
                    type="number" 
                    step="0.01" 
                    min="0"
                    required 
                    placeholder="0.00"
                    className="bg-transparent border-b border-outline-variant/30 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary transition-colors text-on_surface" 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="stock_quantity" className="text-on_surface">Stock Quantity</Label>
                  <Input 
                    id="stock_quantity" 
                    name="stock_quantity" 
                    type="number" 
                    min="0"
                    required 
                    defaultValue="0"
                    className="bg-transparent border-b border-outline-variant/30 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary transition-colors text-on_surface" 
                  />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="description" className="text-on_surface">Description</Label>
                <Textarea 
                  id="description" 
                  name="description" 
                  rows={5}
                  placeholder="Describe the fragrance notes and inspiration..."
                  className="bg-surface-container border-outline-variant/30 focus-visible:ring-1 focus-visible:ring-primary transition-colors text-on_surface resize-none" 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image_url" className="text-on_surface">Image URL</Label>
                <Input 
                  id="image_url" 
                  name="image_url" 
                  type="url"
                  placeholder="https://example.com/image.jpg"
                  className="bg-transparent border-b border-outline-variant/30 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary transition-colors text-on_surface text-sm" 
                />
                <p className="text-xs text-on_surface_variant mt-1">Provide a direct link to the product image.</p>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <Checkbox id="is_featured" name="is_featured" />
                <Label htmlFor="is_featured" className="text-on_surface font-normal cursor-pointer">
                  Feature this product on the home page
                </Label>
              </div>
            </div>
          </div>

          {error && (
            <div className="text-error text-sm bg-error/10 p-4 rounded-md border border-error/20">
              {error}
            </div>
          )}

          <div className="flex justify-end pt-4 border-t border-outline-variant/20">
            <Button 
              type="submit" 
              disabled={isLoading}
              className="bg-gradient-to-br from-primary to-primary_container text-on_primary hover:opacity-90 transition-opacity w-full md:w-auto px-8"
            >
              {isLoading ? 'Creating Product...' : 'Create Product'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
