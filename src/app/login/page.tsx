'use client'

import { useState } from 'react'
import Link from 'next/link'
import { login } from '@/app/auth/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(formData: FormData) {
    setIsLoading(true)
    setError(null)
    const result = await login(formData)
    if (result?.error) {
      setError(result.error)
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md p-8 bg-surface-container-low rounded-xl shadow-2xl relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
        
        <div className="text-center mb-8">
          <h1 className="font-serif text-3xl text-on_surface mb-2">Welcome Back</h1>
          <p className="text-on_surface_variant text-sm">Sign in to your Perfutiq account</p>
        </div>

        <form action={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-on_surface tracking-wide">Email</Label>
            <Input 
              id="email" 
              name="email" 
              type="email" 
              required 
              className="bg-transparent border-b border-outline-variant/30 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary transition-colors text-on_surface" 
              placeholder="name@example.com"
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Label htmlFor="password" className="text-on_surface tracking-wide">Password</Label>
              <Link href="#" className="text-xs text-primary hover:text-primary_container transition-colors">Forgot password?</Link>
            </div>
            <Input 
              id="password" 
              name="password" 
              type="password" 
              required 
              className="bg-transparent border-b border-outline-variant/30 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary transition-colors text-on_surface" 
            />
          </div>

          {error && (
            <div className="text-error text-sm text-center bg-error/10 p-3 rounded-md border border-error/20">
              {error}
            </div>
          )}

          <Button 
            type="submit" 
            className="w-full bg-gradient-to-br from-primary to-primary_container hover:opacity-90 text-on_primary rounded-sm transition-opacity"
            disabled={isLoading}
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </Button>
        </form>

        <div className="mt-8 text-center text-sm text-on_surface_variant">
          Don't have an account?{' '}
          <Link href="/signup" className="text-primary hover:text-primary_container font-medium transition-colors">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  )
}
