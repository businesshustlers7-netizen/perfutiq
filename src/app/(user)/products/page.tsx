'use client'

import { useState, useEffect } from 'react'
import { getProducts } from '../actions'
import ProductCard from '@/components/ProductCard'
import { Input } from '@/components/ui/input'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'
import { motion, AnimatePresence } from 'framer-motion'

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([])
  const [filteredProducts, setFilteredProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  
  // Filter States
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sortBy, setSortBy] = useState('newest')

  useEffect(() => {
    async function loadProducts() {
      const data = await getProducts()
      setProducts(data)
      setFilteredProducts(data)
      setLoading(false)
    }
    loadProducts()
  }, [])

  useEffect(() => {
    let result = [...products]

    // Search Filter
    if (search) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      )
    }

    // Category Filter
    if (category !== 'all') {
      result = result.filter(p => p.scent_profile?.toLowerCase().includes(category.toLowerCase()))
    }

    // Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    }

    setFilteredProducts(result)
  }, [search, category, sortBy, products])

  const categories = ['All', 'Woody', 'Floral', 'Spicy', 'Fresh', 'Citrus', 'Oriental']

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="pt-32 pb-20 bg-surface-container-low">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <nav className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-primary mb-6">
              <a href="/" className="hover:opacity-70 transition-opacity">Home</a>
              <span className="text-muted-foreground">/</span>
              <span>Collection</span>
            </nav>
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">The Entire <span className="italic font-light">Library</span></h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Explore our complete collection of handcrafted fragrances, meticulously curated to provide a unique olfactory experience for every personality.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-[64px] z-30 bg-background/80 backdrop-blur-xl border-b border-border/50 py-6">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-6 justify-between">
            {/* Search */}
            <div className="w-full lg:max-w-md relative">
              <Input 
                placeholder="Search fragrances..." 
                className="pl-10 h-12 rounded-full border-border/50 bg-surface-container-low focus:bg-background transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">🔍</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">
              {/* Category Filter */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground hidden sm:block">Profile</span>
                <Select value={category} onValueChange={(val) => val && setCategory(val)}>
                  <SelectTrigger className="w-[140px] h-11 rounded-full border-border/50 bg-surface-container-low">
                    <SelectValue placeholder="Scent Profile" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(c => (
                      <SelectItem key={c} value={c.toLowerCase()}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Sort By */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground hidden sm:block">Sort</span>
                <Select value={sortBy} onValueChange={(val) => val && setSortBy(val)}>
                  <SelectTrigger className="w-[160px] h-11 rounded-full border-border/50 bg-surface-container-low">
                    <SelectValue placeholder="Sort By" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest Arrivals</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[4/5] bg-muted rounded-2xl mb-6" />
                  <div className="h-4 bg-muted rounded w-1/4 mb-4" />
                  <div className="h-6 bg-muted rounded w-3/4 mb-2" />
                  <div className="h-4 bg-muted rounded w-full mb-6" />
                  <div className="flex justify-between items-center">
                    <div className="h-6 bg-muted rounded w-1/4" />
                    <div className="h-10 bg-muted rounded-full w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="py-40 text-center">
              <div className="w-20 h-20 bg-muted/30 rounded-full flex items-center justify-center mx-auto mb-8">
                <span className="text-4xl opacity-50">🔍</span>
              </div>
              <h3 className="font-serif text-3xl font-bold mb-4">No results found</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                We couldn't find any fragrances matching your current filters. Try adjusting your search or selecting a different profile.
              </p>
              <button 
                onClick={() => {setSearch(''); setCategory('all'); setSortBy('newest');}}
                className="mt-8 text-primary font-bold uppercase tracking-widest text-xs border-b border-primary pb-1"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Footer Decoration */}
      <section className="py-24 border-t border-border/50">
        <div className="container mx-auto px-4 text-center">
          <p className="font-serif italic text-2xl text-muted-foreground/60">
            "Your signature scent is your silent introduction."
          </p>
        </div>
      </section>
    </div>
  )
}
