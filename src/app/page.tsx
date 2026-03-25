"use client";

import Link from "next/link";
import { ArrowRight, ShoppingBag, ShieldCheck, Zap, Star } from "lucide-react";
import { motion, Variants } from "framer-motion"; 

export default function LandingPage() {
  // 1. Menambahkan tipe data : Variants agar TypeScript tidak error
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  // 2. Menambahkan tipe data : Variants di sini juga
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring", 
        stiffness: 100,
        damping: 20,
      },
    },
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 overflow-hidden">
      <motion.main
        className="relative flex min-h-screen flex-col items-center justify-center px-6"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Background Decor */}
        <motion.div
          className="absolute top-0 -z-10 h-full w-full bg-white"
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="absolute bottom-auto left-auto right-0 top-0 h-[500px] w-[500px] -translate-x-[30%] translate-y-[20%] rounded-full bg-[#0088b4]/10 blur-[80px]"></div>
          <div className="absolute bottom-0 left-0 right-auto top-auto h-[400px] w-[400px] translate-x-[20%] -translate-y-[20%] rounded-full bg-purple-500/5 blur-[80px]"></div>
        </motion.div>

        <div className="text-center space-y-8 max-w-4xl relative z-10">
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-[#0088b4] text-xs font-bold uppercase tracking-widest shadow-inner"
            variants={itemVariants}
            animate={{
              y: [0, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Zap className="w-3.5 h-3.5" />
            New Season Gear is Here
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1, repeat: Infinity, delay: 1 }}
              className="ml-1 text-xs"
            >
              🔥
            </motion.span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] text-gray-900"
            variants={itemVariants}
          >
            UPGRADE YOUR <br />
            <span className="text-[#0088b4] italic relative inline-block">
              EXPERIENCE.
              <motion.span
                className="absolute bottom-2 left-0 h-2 bg-[#0088b4]/20 w-full rounded-full"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 1, duration: 0.8 }}
              />
            </span>
          </motion.h1>

          <motion.p
            className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto font-medium"
            variants={itemVariants}
          >
            Welcome to{" "}
            <span className="font-bold text-gray-800">Megabyte.</span> The
            ultimate destination for premium gaming gears and high-performance
            tech. <span className="text-[#0088b4]">Login to start.</span>
          </motion.p>

          {/* Action Button */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            variants={itemVariants}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-[#0088b4] blur-2xl opacity-30 rounded-2xl"></div>
              <Link
                href="/login"
                className="group relative flex items-center gap-3 bg-[#0088b4] text-white px-12 py-5 rounded-2xl font-bold text-xl transition-all shadow-xl hover:shadow-[#0088b4]/30"
              >
                Start Shopping Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-20 border-t border-gray-100 mt-16"
            variants={itemVariants}
          >
            {[
              { icon: ShieldCheck, text: "Secure Access" },
              { icon: ShoppingBag, text: "Premium Gear" },
              { icon: Star, text: "Top Rated Store" },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-3.5 text-gray-400 justify-center md:justify-start"
                whileHover={{ y: -3, color: "#0088b4" }}
              >
                <item.icon className="w-5.5 h-5.5" />
                <span className="text-xs font-bold uppercase tracking-widest">
                  {item.text}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.footer
          className="absolute bottom-8 text-gray-400 text-[10px] uppercase tracking-[0.2em] font-bold"
          variants={itemVariants}
        >
          © 2026 Megabyte Tech Store • Built for Gamers
        </motion.footer>
      </motion.main>
    </div>
  );
}