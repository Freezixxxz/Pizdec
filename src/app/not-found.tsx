"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass max-w-2xl w-full p-12 md:p-16 rounded-3xl text-center border border-white/60 shadow-card relative overflow-hidden"
      >
        {/* Фоновое свечение для красоты */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-violet-500/20 rounded-full blur-[80px] -z-10 pointer-events-none"></div>

        <h1 className="text-7xl md:text-9xl font-extrabold text-[#0F172A] mb-4 tracking-tighter opacity-20">
          404
        </h1>

        <div className="absolute top-12 left-1/2 -translate-x-1/2 text-5xl md:text-6xl animate-bounce">
          👾
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-[#0F172A] mt-8 mb-4">
          Вы забрели в туман войны
        </h2>

        <p className="text-[#64748B] text-lg mb-10 max-w-md mx-auto leading-relaxed">
          Похоже, эта страница была удалена, либо такого лута никогда не
          существовало в нашей базе.
        </p>

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-violet-600 hover:bg-violet-500 active:bg-violet-700 text-white font-bold rounded-2xl transition-all shadow-[0_0_20px_rgba(139,92,246,0.5)] hover:shadow-[0_0_30px_rgba(139,92,246,0.7)] hover:-translate-y-1"
        >
          Вернуться на базу
        </Link>
      </motion.div>
    </div>
  );
}
