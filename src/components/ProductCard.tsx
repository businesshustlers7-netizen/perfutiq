'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface ProductCardProps {
  product: {
    id: string
    name: string
    description: string
    price: number
    image_url: string
    scent_profile?: string
  }
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group bg-background rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-border/50"
    >
      <div className="aspect-[4/5] bg-muted/20 relative overflow-hidden">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/30 font-serif italic">
            Fragrance Silhouette
          </div>
        )}
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      <div className="p-6">
        {product.scent_profile && (
          <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-semibold mb-2">
            {product.scent_profile}
          </p>
        )}
        <h3 className="font-serif text-xl font-bold mb-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2 h-10">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto">
          <p className="text-lg font-semibold text-foreground">
            ${product.price.toFixed(2)}
          </p>
          <Link href={`/products/${product.id}`}>
            <Button variant="outline" size="sm" className="rounded-full px-6 hover:bg-primary hover:text-primary-foreground transition-all">
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
