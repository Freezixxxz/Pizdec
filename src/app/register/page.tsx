"use client";

import { useState } from "react";
import { useStore } from "@/store/useStore";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Link from "next/link";
import { motion } from "framer-motion";

export default function RegisterPage() {
  const login = useStore((state) => state.login);
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Имитируем небольшую загрузку сервера для красоты
    setTimeout(() => {
      login(name); // Сохраняем имя в Zustand и ставим isLoggedIn = true
      toast.success(`Добро пожаловать, ${name}! Вам начислено 5000 ₽`, {
        icon: "🎉",
        duration: 4000,
      });
      router.push("/"); // Перекидываем на главную
    }, 1000);
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass w-full max-w-md p-8 md:p-10 rounded-3xl border border-white/60 shadow-(--shadow-card) relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-linear-to-r from-violet-500 to-pink-500"></div>

        <h1 className="text-3xl font-bold text-[#0F172A] mb-2 text-center">
          Создать аккаунт
        </h1>
        <p className="text-[#64748B] text-center mb-8 text-sm">
          Присоединяйся к LeShop и получи бонус на старте!
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-[#0F172A] mb-2">
              Никнейм
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Например: CyberNinja"
              required
              className="w-full bg-white/50 border border-white/60 text-[#0F172A] px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all placeholder:text-[#94A3B8]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#0F172A] mb-2">
              E-mail
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="твоя@почта.com"
              required
              className="w-full bg-white/50 border border-white/60 text-[#0F172A] px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all placeholder:text-[#94A3B8]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#0F172A] mb-2">
              Пароль
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full bg-white/50 border border-white/60 text-[#0F172A] px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all placeholder:text-[#94A3B8]"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-4 rounded-xl font-bold transition-all mt-4 ${
              isSubmitting
                ? "bg-violet-400 text-white"
                : "bg-violet-600 hover:bg-violet-500 text-white shadow-md active:scale-[0.98]"
            }`}
          >
            {isSubmitting ? "Регистрация..." : "Зарегистрироваться"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-[#64748B]">
          Уже есть аккаунт?{" "}
          <Link
            href="/login"
            className="text-violet-600 font-bold hover:underline"
          >
            Войти
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
