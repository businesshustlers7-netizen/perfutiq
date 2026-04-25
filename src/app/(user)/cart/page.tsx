'use client'

import { useState } from 'react'
import { useCart } from '@/components/CartContext'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Trash2, Plus, Minus, ChevronRight, CheckCircle2, CreditCard, Truck } from 'lucide-react'
import Link from 'next/link'
import { placeOrder } from './actions'
import { useRouter } from 'next/navigation'

export default function CartPage() {
  const { cart, cartTotal, removeFromCart, addToCart, clearCart } = useCart()
  const [step, setStep] = useState(1) // 1: Bag, 2: Shipping, 3: Success (Success is a separate page, but we'll use step 2 for checkout)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: ''
  })
  const [errors, setErrors] = useState({
    name: false,
    email: false,
    address: false,
    city: false,
    zip: false
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handlePlaceOrder = async () => {
    setIsSubmitting(true)
    const orderData = {
      customer_name: formData.name,
      customer_email: formData.email,
      shipping_address: `${formData.address}, ${formData.city}, ${formData.zip}`,
      total_amount: cartTotal + (cartTotal > 150 ? 0 : 15),
      items: cart
    }

    const result = await placeOrder(orderData)
    
    if (result.success) {
      clearCart()
      router.push(`/order-success?id=${result.orderId}`)
    } else {
      alert(result.error || 'Something went wrong')
      setIsSubmitting(false)
    }
  }

  if (cart.length === 0 && step === 1) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center bg-background">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-md">
          <div className="w-24 h-24 bg-surface-container-low rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
            <Trash2 className="h-10 w-10 text-muted-foreground/30" />
          </div>
          <h1 className="font-serif text-4xl font-bold mb-4">Your bag is empty</h1>
          <p className="text-muted-foreground mb-10 leading-relaxed">
            Discovery awaits. Explore our collection and find a fragrance that speaks to your soul.
          </p>
          <Link href="/products">
            <Button size="lg" className="rounded-full px-10 py-7 text-xs font-bold uppercase tracking-widest">
              Browse Collection
            </Button>
          </Link>
        </motion.div>
      </div>
    )
  }

  const shipping = cartTotal > 150 ? 0 : 15
  const total = cartTotal + shipping

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-8">
        {/* Checkout Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-4">
              {step === 1 ? 'Your Bag' : 'Checkout'}
            </h1>
            <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em]">
              <span className={step === 1 ? 'text-primary' : 'text-muted-foreground'}>01 Review</span>
              <ChevronRight className="h-3 w-3 text-muted-foreground" />
              <span className={step === 2 ? 'text-primary' : 'text-muted-foreground'}>02 Shipping</span>
              <ChevronRight className="h-3 w-3 text-muted-foreground" />
              <span className="text-muted-foreground">03 Payment</span>
            </div>
          </div>
          <div className="hidden md:block">
            <p className="text-sm text-muted-foreground italic font-serif">"Elegance is the only beauty that never fades."</p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Main Content */}
          <div className="lg:w-2/3">
            <AnimatePresence mode="wait">
              {step === 1 ? (
                <motion.div 
                  key="bag"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-10"
                >
                  <div className="divide-y divide-border/50">
                    {cart.map((item) => (
                      <div key={item.id} className="py-8 first:pt-0 group flex flex-col sm:flex-row gap-8">
                        <div className="w-full sm:w-40 aspect-[3/4] bg-surface-container-low rounded-2xl overflow-hidden relative shadow-lg">
                          {item.image_url && (
                            <Image src={item.image_url} alt={item.name} fill className="object-cover transition-transform group-hover:scale-105 duration-500" />
                          )}
                        </div>
                        <div className="flex-1 flex flex-col">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="font-serif text-2xl font-bold group-hover:text-primary transition-colors">{item.name}</h3>
                              <p className="text-sm text-muted-foreground mt-1 italic">Signature Edition</p>
                            </div>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="p-2 hover:bg-destructive/10 hover:text-destructive rounded-full transition-all"
                            >
                              <Trash2 className="h-5 w-5" />
                            </button>
                          </div>
                          
                          <div className="mt-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                            <div className="flex items-center border border-border/50 rounded-full px-3 h-12 bg-surface-container-low w-fit">
                              <button onClick={() => removeFromCart(item.id)} className="p-2 hover:text-primary"><Minus className="h-4 w-4" /></button>
                              <span className="w-10 text-center font-bold">{item.quantity}</span>
                              <button onClick={() => addToCart(item)} className="p-2 hover:text-primary"><Plus className="h-4 w-4" /></button>
                            </div>
                            <p className="text-xl font-bold font-serif">${(item.price * item.quantity).toFixed(2)}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="shipping"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-10"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <Label htmlFor="name" className={`text-[10px] uppercase font-bold tracking-widest ml-1 ${errors.name ? 'text-destructive' : ''}`}>Full Name</Label>
                      <Input id="name" name="name" value={formData.name} onChange={handleInputChange} placeholder="John Doe" className={`h-14 rounded-2xl bg-surface-container-low transition-colors ${errors.name ? 'border-destructive focus-visible:ring-destructive' : 'border-border/50'}`} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className={`text-[10px] uppercase font-bold tracking-widest ml-1 ${errors.email ? 'text-destructive' : ''}`}>Email Address</Label>
                      <Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} placeholder="john@example.com" className={`h-14 rounded-2xl bg-surface-container-low transition-colors ${errors.email ? 'border-destructive focus-visible:ring-destructive' : 'border-border/50'}`} />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <Label htmlFor="address" className={`text-[10px] uppercase font-bold tracking-widest ml-1 ${errors.address ? 'text-destructive' : ''}`}>Shipping Address</Label>
                      <Input id="address" name="address" value={formData.address} onChange={handleInputChange} placeholder="123 Luxury Lane" className={`h-14 rounded-2xl bg-surface-container-low transition-colors ${errors.address ? 'border-destructive focus-visible:ring-destructive' : 'border-border/50'}`} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city" className={`text-[10px] uppercase font-bold tracking-widest ml-1 ${errors.city ? 'text-destructive' : ''}`}>City</Label>
                      <Input id="city" name="city" value={formData.city} onChange={handleInputChange} placeholder="New York" className={`h-14 rounded-2xl bg-surface-container-low transition-colors ${errors.city ? 'border-destructive focus-visible:ring-destructive' : 'border-border/50'}`} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="zip" className={`text-[10px] uppercase font-bold tracking-widest ml-1 ${errors.zip ? 'text-destructive' : ''}`}>Zip Code</Label>
                      <Input id="zip" name="zip" value={formData.zip} onChange={handleInputChange} placeholder="10001" className={`h-14 rounded-2xl bg-surface-container-low transition-colors ${errors.zip ? 'border-destructive focus-visible:ring-destructive' : 'border-border/50'}`} />
                    </div>
                  </div>

                  <div className="p-8 bg-surface-container-low rounded-3xl border border-border/50 space-y-6">
                    <h3 className="font-serif text-xl font-bold flex items-center gap-3">
                      <CreditCard className="h-5 w-5 text-primary" />
                      Payment Method
                    </h3>
                    <div className="p-6 bg-background rounded-2xl border border-primary/20 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-8 bg-muted rounded-md flex items-center justify-center font-bold text-xs">VISA</div>
                        <p className="text-sm font-medium">Pay on Delivery (Simulated)</p>
                      </div>
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    </div>
                    <p className="text-xs text-muted-foreground text-center italic">Payment will be collected upon delivery of your masterfully crafted fragrance.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:w-1/3">
            <div className="sticky top-40 bg-surface-container-low rounded-3xl p-8 border border-border/50 shadow-2xl">
              <h2 className="font-serif text-2xl font-bold mb-8">Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium">{shipping === 0 ? 'Complimentary' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Estimated Tax</span>
                  <span className="font-medium">$0.00</span>
                </div>
                <div className="pt-4 border-t border-border flex justify-between items-end">
                  <span className="font-bold text-lg">Total</span>
                  <div className="text-right">
                    <p className="text-3xl font-serif font-bold text-primary">${total.toFixed(2)}</p>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">USD</p>
                  </div>
                </div>
              </div>

              {step === 1 ? (
                <Button 
                  onClick={() => setStep(2)}
                  className="w-full h-16 rounded-full text-xs font-bold uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all group"
                >
                  Enter Shipping Info
                  <ChevronRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              ) : (
                <div className="space-y-4">
                  <Button 
                    onClick={() => {
                      // Basic validation check before allowing placeOrder
                      const newErrors = { name: false, email: false, address: false, city: false, zip: false }
                      let hasErrors = false
                      if (!formData.name.trim()) { newErrors.name = true; hasErrors = true }
                      if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) { newErrors.email = true; hasErrors = true }
                      if (!formData.address.trim()) { newErrors.address = true; hasErrors = true }
                      if (!formData.city.trim()) { newErrors.city = true; hasErrors = true }
                      if (!formData.zip.trim()) { newErrors.zip = true; hasErrors = true }
                      
                      setErrors(newErrors)
                      
                      if (!hasErrors) {
                        handlePlaceOrder()
                      }
                    }}
                    disabled={isSubmitting}
                    className="w-full h-16 rounded-full text-xs font-bold uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? 'Processing...' : 'Place Secure Order'}
                  </Button>
                  <button 
                    onClick={() => setStep(1)}
                    className="w-full text-[10px] uppercase font-bold tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Back to bag
                  </button>
                </div>
              )}

              <div className="mt-10 space-y-6">
                <div className="flex items-center gap-4 text-xs">
                  <Truck className="h-5 w-5 text-primary/60" />
                  <p>Estimated delivery: 3–5 business days</p>
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <div className="h-5 w-5 rounded-full border border-primary/60 flex items-center justify-center text-[10px] text-primary">✓</div>
                  <p>Signature white-glove packaging included</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
