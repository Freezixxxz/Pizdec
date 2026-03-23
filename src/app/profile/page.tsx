"use client";

import { useRouter } from "next/navigation"; // <-- Добавь этот импорт
import toast from "react-hot-toast"; // <-- Добавь этот импорт
import { useState, useEffect } from "react";
import { useStore } from "@/store/useStore";
import Link from "next/link";
import Image from "next/image";

// Убрали "chats" из типов
type TabType = "purchases" | "sales" | "balance";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<TabType>("purchases");

  const purchasedItems = useStore((state) => state.purchasedItems);
  const balance = useStore((state) => state.balance);
  const userName = useStore((state) => state.userName);
  const logout = useStore((state) => state.logout);
  const router = useRouter();

  const handleLogout = () => {
    logout();
    toast.success("Вы вышли из аккаунта", { icon: "👋" });
    router.push("/");
  };
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  // Убрали вкладку Чаты отсюда
  const tabs: { id: TabType; label: string }[] = [
    { id: "purchases", label: "Мои покупки" },
    { id: "sales", label: "Мои продажи" },
    { id: "balance", label: "Кошелек" },
  ];

  if (!isMounted) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-3xl overflow-hidden shadow-sm border border-white/40">
            <Image
              src="/icons-header/icon-profile.png"
              alt="Профиль"
              width={80}
              height={80}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2 text-[#0F172A]">
              Личный кабинет
            </h1>
            <p className="text-[#64748B] text-lg">
              {userName} • Баланс:{" "}
              <span className="font-bold text-violet-600">{balance} ₽</span>{" "}
              {/* <-- Поставили {userName} */}
            </p>
          </div>
        </div>

        {/* Кнопка выхода */}
        <button
          onClick={handleLogout}
          className="px-6 py-2.5 bg-red-50 hover:bg-red-100 text-red-500 font-bold rounded-xl transition-colors border border-red-200 self-start md:self-auto"
        >
          Выйти
        </button>
      </div>

      <div className="flex gap-2 mb-8 border-b border-white/40 pb-2 overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-2.5 rounded-2xl font-semibold transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? "bg-violet-600 text-white shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                : "bg-white/40 text-[#475569] hover:bg-white/80 hover:text-[#0F172A] dark:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "purchases" && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white">
            Инвентарь (Куплено)
          </h2>

          {purchasedItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {purchasedItems.map((item, index) => (
                <div
                  key={index}
                  className="glass p-5 rounded-3xl hover:shadow-md transition-shadow border border-white/60 flex gap-4 items-center"
                >
                  <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <Link href={`/product/${item.id}`}>
                      <p className="font-bold text-[#0F172A] line-clamp-2 hover:text-violet-600 transition-colors">
                        {item.title}
                      </p>
                    </Link>
                    <p className="text-xl font-extrabold mt-1 text-violet-600">
                      {item.purchasePrice} ₽
                    </p>
                    <p className="text-xs text-[#64748B] mt-1 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.5)] dark:text-white"></span>
                      Куплено {item.purchaseDate}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass p-12 text-center rounded-3xl border border-white/60">
              <p className="text-gray-500 mb-4 dark:text-white">
                Вы еще ничего не купили.
              </p>
              <Link
                href="/catalog"
                className="text-violet-600 font-bold hover:underline"
              >
                Отправиться за лутом →
              </Link>
            </div>
          )}
        </div>
      )}

      {activeTab === "balance" && (
        <div className="glass rounded-3xl p-10 text-center animate-in fade-in slide-in-from-bottom-2 duration-300 max-w-xl mx-auto border border-white/60 shadow-sm bg-white/40 ">
          <p className="text-[#64748B] font-medium mb-2 uppercase tracking-widest text-sm dark:text-white">
            Доступно
          </p>
          <p className="text-5xl md:text-6xl font-extrabold mb-8 text-[#0F172A] dark:text-white">
            {balance} ₽
          </p>
          <div className="flex gap-4">
            <button className="flex-1 bg-violet-600 hover:bg-violet-500 text-white py-4 rounded-2xl font-bold shadow-[0_0_15px_rgba(139,92,246,0.4)] transition-all active:scale-[0.98] dark:text-white">
              Пополнить
            </button>
            <button className="flex-1 bg-white hover:bg-gray-50 text-[#0F172A] py-4 rounded-2xl font-bold border border-[#E2E8F0] shadow-sm transition-all active:scale-[0.98]">
              Вывести
            </button>
          </div>
        </div>
      )}

      {/* Оставили заглушку только для Продаж */}
      {activeTab === "sales" && (
        <div className="glass p-12 text-center rounded-3xl border border-white/60 opacity-70">
          <p className="text-lg font-medium">
            Этот раздел находится в разработке 🛠️
          </p>
        </div>
      )}
    </div>
  );
}
