"use client";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
// ИМПОРТИРУЕМ РЕАЛЬНЫЕ ЭКШЕНЫ:
import { loginUser, registerUser } from "../../actions/auth";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const AuthModal = ({ isOpen, onClose, onSuccess }: AuthModalProps) => {
  const [view, setView] = useState<"login" | "register">("login");
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [error, setError] = useState<string | null>(null); // Для вывода ошибок сервера

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!isOpen || !mounted) return null;

  // ОБРАБОТЧИК С РЕАЛЬНОЙ БАЗОЙ
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Собираем данные из формы (для этого инпутам ниже добавлены атрибуты name)
    const formData = new FormData(e.currentTarget);

    try {
      if (view === "login") {
        const res = await loginUser(formData);
        if (res?.error) {
          setError(res.error);
        } else {
          onSuccess(); // Авторизуем в интерфейсе
          onClose(); // Закрываем модалку
        }
      } else {
        const res = await registerUser(formData);
        if (res?.error) {
          setError(res.error);
        } else {
          // Если регистрация успешна - перекидываем на окно входа
          setView("login");
          setError("Успешно! Теперь войдите с вашим паролем.");
        }
      }
    } catch (err: any) {
      setError("Произошла ошибка связи с сервером.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const modalContent = (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-0">
      <div
        className="absolute inset-0 bg-[#0F172A]/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      ></div>

      <div className="relative w-full max-w-[420px] bg-white rounded-[2rem] p-8 shadow-2xl border border-white/20 animate-in zoom-in-95 fade-in duration-300">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full bg-[#EEF2F9] text-[#64748B] hover:bg-[#E2E8F0] hover:text-[#0F172A] transition-colors"
        >
          ✕
        </button>

        <div className="text-center mb-6 mt-2">
          <h2 className="text-3xl font-bold text-[#0F172A] mb-2">
            {view === "login" ? "С возвращением!" : "Создать аккаунт"}
          </h2>
          <p className="text-[#64748B] text-sm">
            {view === "login"
              ? "Войдите, чтобы совершать покупки"
              : "Присоединяйтесь к тысячам покупателей"}
          </p>
        </div>

        <div className="flex bg-[#EEF2F9] p-1 rounded-2xl mb-6 relative">
          <button
            type="button"
            onClick={() => {
              setView("login");
              setError(null);
            }}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all z-10 ${
              view === "login"
                ? "text-[#0F172A] shadow-sm bg-white"
                : "text-[#64748B] hover:text-[#0F172A]"
            }`}
          >
            Вход
          </button>
          <button
            type="button"
            onClick={() => {
              setView("register");
              setError(null);
            }}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all z-10 ${
              view === "register"
                ? "text-[#0F172A] shadow-sm bg-white"
                : "text-[#64748B] hover:text-[#0F172A]"
            }`}
          >
            Регистрация
          </button>
        </div>

        {/* Вывод ошибки или сообщения об успехе */}
        {error && (
          <div
            className={`mb-4 p-3 rounded-xl text-sm font-medium ${error.includes("Успешно") ? "bg-green-100 text-green-700" : "bg-red-50 text-red-500"}`}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {view === "register" && (
            <div className="animate-in slide-in-from-right-2 duration-300">
              <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                Ваше имя
              </label>
              <input
                type="text"
                name="username" // <-- ВАЖНО ДЛЯ БЭКЕНДА
                placeholder="Например: Ярослав"
                required
                className="w-full bg-[#F6F8FC] border border-[#E2E8F0] text-[#0F172A] px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:bg-white transition-all placeholder:text-[#94A3B8]"
              />
            </div>
          )}

          <div className="animate-in slide-in-from-right-2 duration-300 delay-75">
            <label className="block text-sm font-semibold text-[#0F172A] mb-2">
              Email
            </label>
            <input
              type="email"
              name="email" // <-- ВАЖНО ДЛЯ БЭКЕНДА
              placeholder="name@example.com"
              required
              className="w-full bg-[#F6F8FC] border border-[#E2E8F0] text-[#0F172A] px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:bg-white transition-all placeholder:text-[#94A3B8]"
            />
          </div>

          <div className="animate-in slide-in-from-right-2 duration-300 delay-150">
            <div className="flex justify-between items-end mb-2">
              <label className="block text-sm font-semibold text-[#0F172A]">
                Пароль
              </label>
            </div>
            <input
              type="password"
              name="password" // <-- ВАЖНО ДЛЯ БЭКЕНДА
              placeholder="••••••••"
              required
              className="w-full bg-[#F6F8FC] border border-[#E2E8F0] text-[#0F172A] px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:bg-white transition-all placeholder:text-[#94A3B8]"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full mt-4 py-4 rounded-2xl font-bold text-lg transition-all shadow-md flex items-center justify-center gap-2 ${
              isLoading
                ? "bg-indigo-400 text-white cursor-not-allowed"
                : "bg-[#4F46E5] hover:bg-[#4338ca] text-white hover:shadow-lg active:scale-[0.98]"
            }`}
          >
            {isLoading
              ? "Загрузка..."
              : view === "login"
                ? "Войти в аккаунт"
                : "Зарегистрироваться"}
          </button>
        </form>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default AuthModal;
