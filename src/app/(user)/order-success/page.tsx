'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Package, Calendar, ArrowRight } from 'lucide-react'
import Link from 'next/link'

function OrderSuccessContent() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get('id')
  
  return (
    <div className="min-h-screen bg-background flex items-center justify-center pt-20 pb-20">
      <div className="container mx-auto px-4 text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
          className="max-w-2xl mx-auto"
        >
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-primary/10">
            <CheckCircle2 className="h-12 w-12 text-primary" />
          </div>
          
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">A Story <span className="italic font-light">Begins.</span></h1>
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
            Your selection has been recorded. Our curators are now preparing your signature fragrance for its journey to you.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div className="p-8 bg-surface-container-low rounded-3xl border border-border/50 text-left">
              <div className="flex items-center gap-3 mb-4 text-primary">
                <Package className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-widest">Order Reference</span>
              </div>
              <p className="font-serif text-xl font-bold">#{orderId?.slice(-8).toUpperCase()}</p>
            </div>
            <div className="p-8 bg-surface-container-low rounded-3xl border border-border/50 text-left">
              <div className="flex items-center gap-3 mb-4 text-primary">
                <Calendar className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-widest">Expected Arrival</span>
              </div>
              <p className="font-serif text-xl font-bold">3–5 Business Days</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="/products">
              <Button size="lg" variant="outline" className="rounded-full px-10 h-16 text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-all">
                Continue Discovery
              </Button>
            </Link>
            <Link href="/">
              <Button size="lg" className="rounded-full px-10 h-16 text-xs font-bold uppercase tracking-widest group">
                Return Home
                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Decorative Background Elements */}
      <div className="fixed top-0 right-0 w-1/2 h-1/2 bg-primary/5 rounded-full blur-[120px] -mr-32 -mt-32 pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-1/2 h-1/2 bg-primary/5 rounded-full blur-[120px] -ml-32 -mb-32 pointer-events-none" />
    </div>
  )
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="font-serif italic text-2xl animate-pulse">Perfutiq.</div>
      </div>
    }>
      <OrderSuccessContent />
    </Suspense>
  )
}
