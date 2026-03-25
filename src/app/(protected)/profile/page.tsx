'use client'

import { useQuery } from '@tanstack/react-query'
import { User, AlertCircle, Mail, BadgeCheck } from 'lucide-react' 
import Navbar from '../dashboard/navbar'
import Footer from '../dashboard/footer' 

import { getCurrentUser } from '../../../lib/queries/authQueries'

export default function ProfilePage() {
  const {
    data: user,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['me'],
    queryFn: getCurrentUser,
  })

  return (
    <div className="min-h-screen bg-gray-50/50 font-sans text-gray-900 flex flex-col">
      {/* Panggil Navbar */}
      <Navbar/>

      <main className="flex-grow max-w-3xl mx-auto w-full px-6 py-12 md:py-20 flex flex-col items-center">
        
        {/* Header Profile */}
        <div className="w-full flex flex-col items-center mb-10">
          <h1 className="text-4xl font-black uppercase tracking-tighter text-gray-900">Your Profile</h1>
          <div className="h-1.5 bg-[#0088b4] w-12 rounded-full mt-3"></div>
        </div>

        {/* HANDLING STATES */}
        {isLoading ? (
          // 1. LOADING STATE (SKELETON)
          <div className="w-full bg-white p-10 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col items-center animate-pulse">
            <div className="w-24 h-24 bg-gray-200 rounded-full mb-6"></div>
            <div className="w-48 h-6 bg-gray-200 rounded-full mb-3"></div>
            <div className="w-32 h-4 bg-gray-200 rounded-full"></div>
          </div>
        ) : isError ? (
          // 2. ERROR STATE
          <div className="w-full flex flex-col items-center justify-center p-12 bg-red-50 rounded-[2rem] border border-red-100 text-center">
            <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
            <h3 className="text-xl font-bold text-red-900 mb-2">Failed to load profile</h3>
            <p className="text-red-600 max-w-md">
              {(error as Error).message || "Something went wrong while fetching your data."}
            </p>
          </div>
        ) : (
          // 3. SUCCESS STATE (PROFILE CARD)
          <div className="w-full bg-white p-8 md:p-12 rounded-[2rem] shadow-xl shadow-gray-200/40 border border-gray-100 relative overflow-hidden">
            
            {/* Dekorasi Background Aesthetic */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#0088b4]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8">
              
              {/* Avatar Box */}
              <div className="w-32 h-32 bg-gradient-to-br from-gray-50 to-gray-100 rounded-full flex items-center justify-center border-4 border-white shadow-lg shrink-0">
                <User className="w-12 h-12 text-gray-300" />
              </div>

              {/* User Info */}
              <div className="flex-col flex items-center md:items-start text-center md:text-left flex-grow pt-2 w-full">
                <div className="mb-4">
                  <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                    <h2 className="text-2xl font-black text-gray-900">{user?.name}</h2>
                    <BadgeCheck className="w-5 h-5 text-[#0088b4]" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#0088b4]">Megabyte Member</p>
                </div>

                <div className="w-full h-px bg-gray-100 my-2"></div>

                {/* Email Info Box */}
                <div className="flex flex-col w-full gap-3 mt-4">
                  <div className="flex items-center gap-4 bg-gray-50 px-5 py-4 rounded-2xl border border-gray-100">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                      <Mail className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="text-left overflow-hidden">
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-0.5">Email Address</p>
                      <p className="text-sm font-bold text-gray-900 truncate">{user?.email}</p>
                    </div>
                  </div>
                </div>
                
                {/* Optional: Edit Button */}
                <button className="mt-8 px-8 py-3 bg-gray-900 text-white text-[10px] font-black rounded-xl uppercase tracking-widest hover:bg-[#0088b4] transition-all shadow-md active:scale-95 w-full md:w-auto">
                  Edit Profile
                </button>

              </div>
            </div>
          </div>
        )}
      </main>

      {/* Panggil Footer */}
      <Footer />
    </div>
  )
}