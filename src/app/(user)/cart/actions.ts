'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function placeOrder(orderData: {
  customer_name: string
  customer_email: string
  shipping_address: string
  total_amount: number
  items: any[]
}) {
  const supabase = await createClient()

  // 0. Verify availability
  const productIds = orderData.items.map(item => item.id)
  const { data: products, error: productsError } = await supabase
    .from('products')
    .select('id, stock_quantity, name')
    .in('id', productIds)

  if (productsError) {
    console.error('Products verification error:', productsError)
    return { error: 'Failed to verify product availability.' }
  }

  for (const item of orderData.items) {
    const product = products.find(p => p.id === item.id)
    if (!product) {
      return { error: `Product ${item.name} not found.` }
    }
    if (product.stock_quantity < item.quantity) {
      return { error: `Insufficient stock for ${product.name}. Only ${product.stock_quantity} left.` }
    }
  }

  // 1. Create the order
  const orderId = crypto.randomUUID()
  const { data: { user } } = await supabase.auth.getUser()

  const { error: orderError } = await supabase
    .from('orders')
    .insert({
      id: orderId,
      user_id: user?.id || null,
      shipping_address: {
        name: orderData.customer_name,
        email: orderData.customer_email,
        address: orderData.shipping_address
      },
      total_amount: orderData.total_amount,
      status: 'pending'
    })

  if (orderError) {
    console.error('Order creation error:', orderError)
    return { error: 'Failed to create order. Please try again.' }
  }

  // 2. Create order items
  const orderItems = orderData.items.map(item => ({
    order_id: orderId,
    product_id: item.id,
    quantity: item.quantity,
    price_at_time: item.price
  }))

  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems)

  if (itemsError) {
    console.error('Order items error:', itemsError)
    // Note: In a production app, you might want to rollback the order here
    return { error: 'Failed to record order details.' }
  }

  // 3. Update stock quantities
  for (const item of orderData.items) {
    const product = products.find(p => p.id === item.id)
    if (product) {
      await supabase
        .from('products')
        .update({ stock_quantity: product.stock_quantity - item.quantity })
        .eq('id', item.id)
    }
  }

  revalidatePath('/admin/orders')
  revalidatePath('/products')
  return { success: true, orderId: orderId }
}
