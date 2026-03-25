'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import Cookies from 'js-cookie'
import { Lock, Mail, Loader2 } from 'lucide-react'
import Link from 'next/link'

import { useAuthStore } from '../../../store/useAuthStore'
import { loginUser } from '../../../lib/queries/authQueries'
import { LoginFormData, loginSchema } from '../../../lib/schemas'

export default function LoginPage() {
  const router = useRouter()
  const setToken = useAuthStore((state) => state.setToken)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const mutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      // Simpan token ke cookie
      Cookies.set('access_token', data.token)

      // Simpan ke Zustand
      setToken(data.token)

      // Redirect ke dashboard
      router.push('/dashboard')
    },
  })

  const onSubmit = (data: LoginFormData) => {
    mutation.mutate(data)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 font-sans">
      <div className="w-full max-w-md">
        
        {/* Logo / Brand Name */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold italic text-[#0088b4]">Megabyte</h1>
          <p className="text-gray-500 mt-2 text-sm uppercase tracking-widest font-medium">
            Welcome Back! Please Login
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            
            {/* Email Input */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                <input
  type="email"
  placeholder="name@company.com"
  {...register('email')}
  // Tambahkan text-gray-900 agar tulisan saat mengetik berwarna hitam pekat
  className={`w-full border pl-10 pr-3 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0088b4] transition text-gray-900 ${
    errors.email ? 'border-red-500' : 'border-gray-300'
  }`}
/>
              </div>
              {errors.email && (
                <p className="text-red-500 text-xs mt-1 font-medium italic">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                <input
  type="password"
  placeholder="••••••••"
  {...register('password')}
  // Tambahkan text-gray-900 agar titik-titik password berwarna hitam pekat
  className={`w-full border pl-10 pr-3 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0088b4] transition text-gray-900 ${
    errors.password ? 'border-red-500' : 'border-gray-300'
  }`}
/>
              </div>
              {errors.password && (
                <p className="text-red-500 text-xs mt-1 font-medium italic">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* API Error Message */}
            {mutation.isError && (
              <div className="bg-red-50 border-l-4 border-red-500 p-3">
                <p className="text-red-700 text-xs font-medium">
                  Invalid email or password. Please try again.
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={mutation.isPending}
              className="w-full bg-[#0088b4] hover:bg-[#007196] text-white font-bold py-3 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 uppercase text-sm tracking-wider disabled:opacity-70"
            >
              {mutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Logging in...
                </>
              ) : (
                'Login to Account'
              )}
            </button>
          </form>

          {/* Additional Links */}
          <div className="mt-6 pt-6 border-t text-center space-y-2">
            <p className="text-gray-500 text-xs">
              Don't have an account?{' '}
              <Link 
                href="/register" 
                className="text-[#0088b4] font-bold cursor-pointer hover:underline"
              >
                Sign Up
              </Link>
            </p>
            <p className="text-gray-400 text-[10px] uppercase tracking-tighter">
              Secure 256-bit SSL encrypted payment
            </p>
          </div>
        </div>

        {/* Footer info */}
        <p className="text-center text-gray-400 text-xs mt-8">
          © 2026 Megabyte Tech Store. All rights reserved.
        </p>
      </div>
    </div>
  )
}