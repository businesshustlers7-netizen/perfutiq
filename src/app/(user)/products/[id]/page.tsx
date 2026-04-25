'use client'

import { createClient } from "@/utils/supabase/client"
import React, { useEffect, useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { useCart } from "@/components/CartContext"
import { Button } from "@/components/ui/button"
import { ShoppingBag, ChevronLeft, ChevronRight, Star, Droplets, Wind, Sparkles } from "lucide-react"
import Link from "next/link"

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params)
  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    const supabase = createClient()
    const fetchProduct = async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()
      
      if (data) setProduct(data)
      setLoading(false)
    }
    fetchProduct()
  }, [id])

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <motion.div 
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="font-serif italic text-2xl text-primary"
      >
        Perfutiq.
      </motion.div>
    </div>
  )

  if (!product) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <h1 className="font-serif text-3xl mb-4">Fragrance not found</h1>
      <Link href="/products">
        <Button variant="outline" className="rounded-full">Back to Collection</Button>
      </Link>
    </div>
  )

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left: Product Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:w-1/2 relative"
          >
            <div className="sticky top-40">
              <div className="aspect-[4/5] bg-surface-container-low rounded-[2.5rem] overflow-hidden relative shadow-2xl">
                {product.image_url ? (
                  <Image 
                    src={product.image_url} 
                    alt={product.name} 
                    fill 
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/30 font-serif italic text-2xl">
                    Scent Silhouette
                  </div>
                )}
                
                {/* Decorative Badges */}
                <div className="absolute top-8 right-8 flex flex-col gap-3">
                  <div className="bg-background/80 backdrop-blur-md p-3 rounded-full border border-white/10 shadow-xl">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </div>
              
              {/* Thumbnails Placeholder */}
              <div className="flex gap-4 mt-8 justify-center lg:justify-start">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-20 h-24 bg-surface-container-low rounded-xl border border-border/50 opacity-50 hover:opacity-100 transition-opacity cursor-pointer" />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:w-1/2 flex flex-col"
          >
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase">{product.scent_profile || 'Exclusive'}</span>
                <div className="h-[1px] w-12 bg-border" />
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-3 w-3 fill-primary text-primary" />)}
                </div>
              </div>
              <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight">{product.name}</h1>
              <p className="text-3xl font-serif text-primary mb-8">${product.price.toFixed(2)}</p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-10">
                {product.description}
              </p>
            </div>

            {/* Olfactory Pyramid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 py-10 border-y border-border/50">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Wind className="h-4 w-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Top Notes</span>
                </div>
                <p className="text-sm font-medium">Bergamot, Lavender</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Droplets className="h-4 w-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Heart Notes</span>
                </div>
                <p className="text-sm font-medium">Rose, Jasmine, Saffron</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Sparkles className="h-4 w-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Base Notes</span>
                </div>
                <p className="text-sm font-medium">Oud, Sandalwood, Musk</p>
              </div>
            </div>

            {/* Selection & Add to Cart */}
            <div className="space-y-8 mt-auto">
              <div className="flex items-center gap-6">
                <div className="flex items-center border border-border/50 rounded-full px-4 h-14 bg-surface-container-low">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:text-primary transition-colors">
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="w-12 text-center font-bold">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="p-2 hover:text-primary transition-colors">
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
                <Button 
                  onClick={() => addToCart(product)}
                  className="flex-1 h-14 rounded-full bg-primary text-primary-foreground font-bold uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all flex items-center justify-center gap-3"
                >
                  <ShoppingBag className="h-5 w-5" />
                  Add to Bag
                </Button>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-surface-container-low rounded-2xl flex items-center gap-4 border border-border/30">
                  <div className="text-2xl">🚚</div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest">Complimentary</p>
                    <p className="text-xs text-muted-foreground">Premium Shipping</p>
                  </div>
                </div>
                <div className="p-4 bg-surface-container-low rounded-2xl flex items-center gap-4 border border-border/30">
                  <div className="text-2xl">🎁</div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest">Gift Wrapping</p>
                    <p className="text-xs text-muted-foreground">Signature Box</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Brand Ethos */}
      <section className="mt-32 pt-24 border-t border-border/50 bg-surface-container-low/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl italic mb-8">Crafted by the Masters</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            Every bottle of {product.name} is the result of eighteen months of formulation in our Grasse laboratory. We use ancient distillation techniques combined with modern molecular synthesis to create scents that are truly timeless.
          </p>
        </div>
      </section>
    </div>
  )
}
