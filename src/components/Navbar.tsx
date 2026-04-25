'use client'

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Menu, Search, User, X } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import { logout } from "@/app/auth/actions";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useCart } from "./CartContext";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [user, setUser] = useState<any>(null)
  const { cartCount, cartTotal, cart, removeFromCart } = useCart()
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const supabase = createClient()
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    getUser()
  }, [])

  return (
    <>
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-12">
          <Link href="/" className="flex items-center space-x-2 group">
            <span className="font-serif text-3xl font-bold tracking-tight group-hover:text-primary transition-colors">Perfutiq.</span>
          </Link>
          <nav className="hidden lg:flex gap-8">
            {['Products', 'Collections', 'Story', 'Boutiques'].map((item) => (
              <Link 
                key={item}
                href={item === 'Products' ? '/products' : '#'} 
                className="text-xs font-bold uppercase tracking-[0.2em] transition-all hover:text-primary relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all group-hover:w-full" />
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-6">
          <button className="text-muted-foreground hover:text-foreground transition-all hover:scale-110">
            <Search className="h-5 w-5" />
          </button>
          
          <button 
            onClick={() => setIsCartOpen(true)}
            className="text-muted-foreground hover:text-foreground transition-all hover:scale-110 relative"
          >
            <ShoppingCart className="h-5 w-5" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center shadow-lg"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          
          <div className="hidden sm:block">
            {user ? (
              <form action={logout}>
                <Button variant="ghost" size="sm" type="submit" className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground hover:text-foreground">
                  Logout
                </Button>
              </form>
            ) : (
              <Link href="/login" className="text-muted-foreground hover:text-foreground transition-all hover:scale-110">
                <User className="h-5 w-5" />
              </Link>
            )}
          </div>

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-muted-foreground hover:text-foreground transition-colors"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

    </header>

      {/* Cart Sidebar Overlay */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-background z-[110] shadow-2xl flex flex-col"
            >
              <div className="p-8 border-b border-border/50 flex items-center justify-between">
                <h2 className="font-serif text-2xl font-bold">Shopping Bag</h2>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-muted rounded-full transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8">
                {cart.length > 0 ? (
                  <div className="space-y-8">
                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-6 group">
                        <div className="w-24 h-32 bg-muted rounded-lg overflow-hidden relative flex-shrink-0">
                          {item.image_url && (
                            <Image src={item.image_url} alt={item.name} fill className="object-cover" />
                          )}
                        </div>
                        <div className="flex-1 flex flex-col py-2">
                          <h3 className="font-serif text-lg font-bold mb-1">{item.name}</h3>
                          <p className="text-sm text-muted-foreground mb-4">Quantity: {item.quantity}</p>
                          <div className="mt-auto flex items-center justify-between">
                            <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="text-xs text-destructive font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <div className="w-20 h-20 bg-muted/30 rounded-full flex items-center justify-center mb-6">
                      <ShoppingCart className="h-8 w-8 text-muted-foreground/50" />
                    </div>
                    <h3 className="font-serif text-xl font-bold mb-2">Your bag is empty</h3>
                    <p className="text-sm text-muted-foreground mb-8">Discovery awaits in our collection.</p>
                    <Link href="/products" onClick={() => setIsCartOpen(false)}>
                      <Button className="rounded-full px-8 py-6 uppercase tracking-widest text-xs font-bold">
                        Browse Fragrances
                      </Button>
                    </Link>
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-8 border-t border-border/50 space-y-6">
                  <div className="flex items-center justify-between text-lg">
                    <span className="font-medium">Subtotal</span>
                    <span className="font-bold font-serif text-2xl">${cartTotal.toFixed(2)}</span>
                  </div>
                  <Link href="/cart" onClick={() => setIsCartOpen(false)}>
                    <Button className="w-full h-16 rounded-full text-sm font-bold uppercase tracking-[0.2em]">
                      Proceed to Checkout
                    </Button>
                  </Link>
                  <p className="text-center text-[10px] text-muted-foreground uppercase tracking-widest">
                    Free shipping on orders over $150
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
