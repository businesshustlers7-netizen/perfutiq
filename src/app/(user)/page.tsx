import { motion } from "framer-motion";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import { getFeaturedProducts } from "./actions";
import { Button } from "@/components/ui/button";
import Link from "next/link";

// Framer Motion components need to be client-side if used with 'use client'
// But since we want to fetch data, we'll keep the page as a Server Component 
// and only use client components where needed, or use 'use client' and useEffect.
// However, Next.js 13+ supports async Server Components.

export default async function Home() {
  const featuredProducts = await getFeaturedProducts();

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl -ml-24 -mb-24" />

        <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center relative z-10">
          <div className="md:w-1/2 md:pr-12 text-center md:text-left mb-12 md:mb-0">
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary/10 border border-primary/20">
              <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase">Boutique Fragrances</span>
            </div>
            <h1 className="font-serif text-5xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.1] text-foreground">
              The Art of <br/><span className="text-primary italic">Scent.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg mx-auto md:mx-0 leading-relaxed">
              Experience the olfactory journey of a lifetime with our masterfully crafted, boutique fragrance collection.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <Button size="lg" className="rounded-full px-10 py-7 text-lg font-medium shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all">
                Shop Collection
              </Button>
              <Button size="lg" variant="ghost" className="rounded-full px-10 py-7 text-lg font-medium">
                Our Story
              </Button>
            </div>
          </div>
          
          <div className="md:w-1/2 relative">
            <div className="relative w-full aspect-[4/5] md:aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-transparent z-10 opacity-60" />
              <Image 
                src="https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1000&auto=format&fit=crop" 
                alt="Premium Fragrance Bottle"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                priority
              />
              <div className="absolute bottom-8 left-8 right-8 z-20 p-8 bg-background/10 backdrop-blur-md rounded-2xl border border-white/10 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                <p className="text-white/80 font-serif italic text-lg text-center">"A fragrance is a story told in scents."</p>
              </div>
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-10 -left-10 hidden lg:block p-6 bg-background rounded-2xl shadow-2xl border border-border/50 animate-bounce-slow">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary text-xl">✨</span>
                </div>
                <div>
                  <p className="font-bold text-sm">New Arrival</p>
                  <p className="text-xs text-muted-foreground">Velvet Oud Edition</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="w-full py-32 bg-surface-container-low">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-[1px] w-12 bg-primary" />
                <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase">Our Selection</span>
              </div>
              <h2 className="font-serif text-4xl md:text-6xl font-bold leading-tight">Featured Olfactory <br/><span className="italic font-light">Masterpieces</span></h2>
            </div>
            <Link href="/products">
              <Button variant="link" className="text-primary font-bold tracking-widest uppercase text-xs p-0 h-auto">
                View All Products
              </Button>
            </Link>
          </div>
          
          {featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center bg-background rounded-3xl border border-dashed border-muted-foreground/30">
              <p className="text-muted-foreground font-serif italic text-xl">
                Our latest creations are currently being curated. 
                <br />Check back shortly.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Brand Values */}
      <section className="w-full py-24 bg-background">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="text-center group">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/10 transition-colors">
                <span className="text-3xl text-primary">🌿</span>
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4">Natural Essence</h3>
              <p className="text-muted-foreground leading-relaxed">
                Sourced from the finest natural ingredients across the globe for unparalleled purity.
              </p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/10 transition-colors">
                <span className="text-3xl text-primary">⏳</span>
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4">Long Lasting</h3>
              <p className="text-muted-foreground leading-relaxed">
                Highly concentrated formulations designed to evolve on your skin for 12+ hours.
              </p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/10 transition-colors">
                <span className="text-3xl text-primary">✨</span>
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4">Signature Scent</h3>
              <p className="text-muted-foreground leading-relaxed">
                Unique olfactory silhouettes that become your personal trademark wherever you go.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
