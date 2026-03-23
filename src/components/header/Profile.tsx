"use client";
import { UserCircle, LogOut, Settings, User } from "lucide-react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useState } from "react";
import AuthModal from "./AuthModal";

// Тип для имитации пользователя
interface FakeUser {
  name: string;
  email: string;
}

const Profile = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  // ИЗМЕНЕНО: По умолчанию пользователя нет (null)
  const [user, setUser] = useState<FakeUser | null>(null);

  // Глушилка входа (вызывается из модалки)
  const handleFakeLogin = () => {
    setUser({
      name: "Ярослав",
      email: "yaroslav@example.com",
    });
    setIsModalOpen(false); // Закрываем модалку после "входа"
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="relative font-sans">
      {user ? (
        // Если пользователь "войден" -> показываем выпадающее меню
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] transition-all hover:border-[#CBD5E1] dark:hover:border-[#475569] hover:shadow-sm outline-none group">
              <div className="w-10 h-10 rounded-xl bg-[#EEF2F9] dark:bg-[#0F172A] flex items-center justify-center border border-[#E2E8F0] dark:border-[#334155] text-[#4F46E5] dark:text-indigo-400 group-hover:scale-105 transition-transform">
                <User className="w-5 h-5" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-sm font-semibold text-[#0F172A] dark:text-white leading-tight">
                  {user.name}
                </span>
                <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                  Клиент
                </span>
              </div>
            </button>
          </DropdownMenu.Trigger>

          <DropdownMenu.Portal>
            <DropdownMenu.Content
              className="z-[9999] min-w-[240px] bg-white dark:bg-[#1E293B] rounded-2xl p-2 shadow-2xl border border-[#E2E8F0] dark:border-[#334155] animate-in fade-in-0 zoom-in-95 duration-200"
              sideOffset={8}
              align="end"
            >
              <div className="px-3 py-2.5 mb-1 border-b border-[#E2E8F0] dark:border-[#334155]">
                <p className="text-sm font-semibold text-[#0F172A] dark:text-white">
                  {user.name}
                </p>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8] truncate">
                  {user.email}
                </p>
              </div>

              <DropdownMenu.Item className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-[#0F172A] dark:text-white outline-none cursor-pointer hover:bg-[#F6F8FC] dark:hover:bg-[#0F172A] transition-colors">
                <Settings className="w-4 h-4 text-[#64748B]" />
                Настройки профиля
              </DropdownMenu.Item>

              <DropdownMenu.Separator className="h-px bg-[#E2E8F0] dark:bg-[#334155] my-1" />

              <DropdownMenu.Item
                onClick={handleLogout}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-600 dark:text-red-400 outline-none cursor-pointer hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Выйти
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      ) : (
        // ИЗМЕНЕНО: По умолчанию показываем кнопку "Войти"
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-[#4F46E5] hover:bg-[#4338ca] text-white font-semibold text-sm transition-all active:scale-95 shadow-md hover:shadow-lg hover:shadow-indigo-500/20"
        >
          <UserCircle className="w-5 h-5" />
          Войти / Регистрация
        </button>
      )}

      {/* Модальное окно (теперь передаем handleFakeLogin) */}
      <AuthModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleFakeLogin} // Передаем заглушку входа
      />
    </div>
  );
};

export default Profile;
