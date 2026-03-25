'use client'

import { useQuery } from '@tanstack/react-query'
import Cookies from 'js-cookie'
import { useRouter } from 'next/navigation'
import { User, ChevronDown, LogOut } from 'lucide-react'
import Link from 'next/link'

import { getCurrentUser } from '../../../lib/queries/authQueries' // Sesuaikan path-nya
import { useAuthStore } from '../../../store/useAuthStore' // Sesuaikan path-nya

export default function Navbar() {
  const router = useRouter()
  const clearToken = useAuthStore((state) => state.clearToken)

  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ['me'],
    queryFn: getCurrentUser,
  })

  const handleLogout = () => {
    Cookies.remove('access_token')
    clearToken()
    router.push('/login')
  }

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/dashboard">
          <h1 className="text-2xl font-black italic tracking-tighter text-[#0088b4] cursor-pointer">
            Megabyte
          </h1>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-10">
          {/* <Link href="/products" className="text-sm font-bold uppercase tracking-widest text-[#0088b4]">Products</Link> */}
          <Link href="/dashboard" className="text-sm font-semibold uppercase tracking-widest hover:text-[#0088b4] transition">Home</Link>
          <Link href="/profile" className="text-sm font-semibold uppercase tracking-widest hover:text-[#0088b4] transition">Profile</Link>
        </nav>

        {/* User Profile & Dropdown */}
        <div className="group relative flex items-center gap-2 cursor-pointer py-2">
          <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center border border-gray-200">
            <User className="w-5 h-5 text-gray-600" />
          </div>
          <span className="text-sm font-bold hidden sm:inline-block text-gray-700">
            {userLoading ? '...' : user?.name}
          </span>
          <ChevronDown className="w-4 h-4 text-gray-400" />

          {/* Dropdown Menu */}
          <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute right-0 top-full w-44 bg-white shadow-xl rounded-xl border border-gray-100 transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 overflow-hidden">
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition font-semibold"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}