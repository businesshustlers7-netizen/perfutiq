'use client'

import { useState } from 'react'
import { updateOrderStatus } from '@/app/admin/orders/actions'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
  processing: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
  shipped: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
  delivered: 'bg-green-500/10 text-green-600 border-green-500/20',
  cancelled: 'bg-error/10 text-error border-error/20',
}

export function OrderStatusSelect({ orderId, currentStatus }: { orderId: string, currentStatus: string }) {
  const [status, setStatus] = useState(currentStatus)
  const [isUpdating, setIsUpdating] = useState(false)

  async function handleValueChange(newStatus: string) {
    setIsUpdating(true)
    setStatus(newStatus)
    
    const result = await updateOrderStatus(orderId, newStatus)
    if (result?.error) {
      // Revert on error
      setStatus(currentStatus)
      alert(result.error)
    }
    
    setIsUpdating(false)
  }

  return (
    <Select value={status} onValueChange={(val) => val && handleValueChange(val)} disabled={isUpdating}>
      <SelectTrigger className={`w-[140px] h-8 text-xs font-medium border ${STATUS_COLORS[status] || 'bg-surface-container'}`}>
        <SelectValue placeholder="Status" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="pending">Pending</SelectItem>
        <SelectItem value="processing">Processing</SelectItem>
        <SelectItem value="shipped">Shipped</SelectItem>
        <SelectItem value="delivered">Delivered</SelectItem>
        <SelectItem value="cancelled">Cancelled</SelectItem>
      </SelectContent>
    </Select>
  )
}
