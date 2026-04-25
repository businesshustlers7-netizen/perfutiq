'use server'

import { createClient } from '@/utils/supabase/server'

export async function getProducts() {
  const supabase = await createClient()
  
  const { data: products, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching products:', error)
    return []
  }

  return products
}

export async function getFeaturedProducts() {
  const supabase = await createClient()
  
  const { data: products, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_featured', true)
    .limit(3)

  if (error) {
    console.error('Error fetching featured products:', error)
    return []
  }

  return products
}
