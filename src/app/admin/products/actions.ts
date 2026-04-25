'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

export async function createProduct(formData: FormData) {
  const supabase = await createClient()

  // Verify Admin Role
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'admin') {
    throw new Error('Unauthorized')
  }

  const name = formData.get('name') as string
  const description = formData.get('description') as string
  const price = parseFloat(formData.get('price') as string)
  const scent_profile = formData.get('scent_profile') as string
  const stock_quantity = parseInt(formData.get('stock_quantity') as string, 10)
  const image_url = formData.get('image_url') as string
  const is_featured = formData.get('is_featured') === 'on'

  const { error } = await supabase
    .from('products')
    .insert({
      name,
      description,
      price,
      scent_profile,
      stock_quantity,
      image_url,
      is_featured,
    })

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/admin/products')
  redirect('/admin/products')
}
