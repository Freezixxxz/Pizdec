"use client";

import { useState } from "react";
import { useStore } from "@/store/useStore";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Link from "next/link";
import { motion } from "framer-motion";

export default function LoginPage() {
  const login = useStore((state) => state.login);
  const router = useRouter();

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Имитируем проверку данных
    setTimeout(() => {
      if (name.trim().length < 2) {
        toast.error("Введите корректное имя пользователя");
        setIsSubmitting(false);
        return;
      }

      login(name);
      toast.success(`С возвращением, ${name}!`, { icon: "👋" });
      router.push("/");
    }, 800);
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass w-full max-w-md p-8 md:p-10 rounded-3xl border border-white/60 shadow-xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-linear-to-r from-violet-500 to-fuchsia-500"></div>

        <h1 className="text-3xl font-bold text-[#0F172A] mb-2 text-center">
          Вход в аккаунт
        </h1>
        <p className="text-[#64748B] text-center mb-8 text-sm">
          Введите свои данные, чтобы продолжить охоту за лутом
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
              placeholder="Ваш никнейм"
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
            {isSubmitting ? "Вход..." : "Войти"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-[#64748B]">
          Нет аккаунта?{" "}
          <Link
            href="/register"
            className="text-violet-600 font-bold hover:underline"
          >
            Создать профиль
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
