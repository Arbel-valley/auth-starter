'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { User, Mail, Lock, ShieldCheck, Loader2, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

import { registerSchema, RegisterFormData } from '../../../lib/schemas'
import { registerUser } from '../../../lib/queries/authQueries'

export default function RegisterPage() {
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  const mutation = useMutation({
    mutationFn: registerUser,
    onSuccess: () => {
      router.push('/login')
    },
  })

  const onSubmit = (data: RegisterFormData) => {
    mutation.mutate(data)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold italic text-[#0088b4]">Megabyte</h1>
          <p className="text-gray-500 mt-2 text-sm uppercase tracking-widest font-medium">
            Create your shopping account
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="John Doe"
                  {...register('name')}
                  className={`w-full border pl-10 pr-3 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0088b4] transition ${
                    errors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
              </div>
              {errors.name && (
                <p className="text-red-500 text-xs mt-1 italic">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  placeholder="example@mail.com"
                  {...register('email')}
                  className={`w-full border pl-10 pr-3 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0088b4] transition ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-xs mt-1 italic">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                <input
                  type="password"
                  placeholder="••••••••"
                  {...register('password')}
                  className={`w-full border pl-10 pr-3 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0088b4] transition ${
                    errors.password ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
              </div>
              {errors.password && (
                <p className="text-red-500 text-xs mt-1 italic">{errors.password.message}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Confirm Password</label>
              <div className="relative">
                <ShieldCheck className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                <input
                  type="password"
                  placeholder="••••••••"
                  {...register('confirmPassword')}
                  className={`w-full border pl-10 pr-3 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0088b4] transition ${
                    errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1 italic">{errors.confirmPassword.message}</p>
              )}
            </div>

            {/* Error API */}
            {mutation.isError && (
              <div className="bg-red-50 border-l-4 border-red-500 p-3 text-red-700 text-xs font-medium">
                Registration failed. Email might already be taken.
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={mutation.isPending}
              className="w-full bg-[#0088b4] hover:bg-[#007196] text-white font-bold py-3 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 uppercase text-sm tracking-wider disabled:opacity-70 mt-4"
            >
              {mutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          {/* Back to Login */}
          <div className="mt-6 pt-6 border-t text-center">
            <Link 
              href="/login" 
              className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-[#0088b4] transition font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Already have an account?<p className='text-[#0088b4] font-bold cursor-pointer hover:underline'>Login</p>
            </Link>
          </div>
        </div>

        <p className="text-center text-gray-400 text-[10px] mt-8 uppercase tracking-widest">
          Safe & Secure Registration
        </p>
      </div>
    </div>
  )
}