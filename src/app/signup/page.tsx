'use client'

import { useState } from 'react'
import Link from 'next/link'
import { signup } from '@/app/auth/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function SignupPage() {
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(formData: FormData) {
    setIsLoading(true)
    setError(null)
    setSuccess(null)
    
    const result = await signup(formData)
    
    if (result?.error) {
      setError(result.error)
    } else if (result?.success) {
      setSuccess(result.success)
    }
    
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md p-8 bg-surface-container-low rounded-xl shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
        
        <div className="text-center mb-8">
          <h1 className="font-serif text-3xl text-on_surface mb-2">Join Perfutiq</h1>
          <p className="text-on_surface_variant text-sm">Create your personal olfactory profile</p>
        </div>

        {success ? (
          <div className="text-center space-y-6">
            <div className="text-primary text-5xl mb-4">✨</div>
            <p className="text-on_surface text-lg">{success}</p>
            <p className="text-on_surface_variant text-sm">You can close this window and click the link in your email to verify your account.</p>
          </div>
        ) : (
          <form action={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-on_surface tracking-wide">Full Name</Label>
              <Input 
                id="fullName" 
                name="fullName" 
                type="text" 
                required 
                className="bg-transparent border-b border-outline-variant/30 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary transition-colors text-on_surface" 
                placeholder="Jean-Baptiste Grenouille"
              />
            </div>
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
              <Label htmlFor="password" className="text-on_surface tracking-wide">Password</Label>
              <Input 
                id="password" 
                name="password" 
                type="password" 
                required 
                minLength={6}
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
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>
        )}

        <div className="mt-8 text-center text-sm text-on_surface_variant">
          Already have an account?{' '}
          <Link href="/login" className="text-primary hover:text-primary_container font-medium transition-colors">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  )
}
