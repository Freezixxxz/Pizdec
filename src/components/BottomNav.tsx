"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/store/useStore";
import { useEffect, useState } from "react";
import Image from "next/image";

const BottomNav = () => {
  const pathname = usePathname();
  const cart = useStore((state) => state.cart);
  const favorites = useStore((state) => state.favorites);

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  const navItems = [
    { href: "/", label: "Главная", icon: "🏠" },
    { href: "/catalog", label: "Каталог", icon: "🔍" },
    {
      href: "/cart",
      label: "Корзина",
      img: "/icons-header/icon-cart.svg",
      badge: cart.length,
      badgeColor: "bg-violet-600",
    },
    {
      href: "/favorites",
      label: "Избранное",
      img: "/icons-header/icon-heart.svg",
      badge: favorites.length,
      badgeColor: "bg-pink-500",
    },
    {
      href: "/profile",
      label: "Профиль",
      img: "/icons-header/icon-profile.png",
    },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass bg-white/70 backdrop-blur-xl border-t border-white/60 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] pb-safe rounded-t-3xl">
      <div className="flex items-center justify-around h-20 px-2 pb-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex flex-col items-center justify-center w-full h-full gap-1 group"
            >
              <div
                className={`relative transition-all duration-300 ${isActive ? "-translate-y-1 scale-110" : "opacity-60 group-hover:opacity-100"}`}
              >
                {/* Рендерим либо картинку, либо эмодзи */}
                {item.img ? (
                  <Image
                    src={item.img}
                    alt={item.label}
                    width={24}
                    height={24}
                    className={
                      isActive && item.href === "/favorites"
                        ? "hue-rotate-140 saturate-200"
                        : ""
                    }
                  />
                ) : (
                  <span className="text-2xl">{item.icon}</span>
                )}

                {/* Индикатор активной вкладки (точка снизу) */}
                {isActive && (
                  <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-violet-600 shadow-[0_0_8px_rgba(139,92,246,0.8)]"></span>
                )}

                {/* Счетчик */}
                {isMounted && item.badge && item.badge > 0 ? (
                  <span
                    className={`absolute -top-2 -right-3 w-4 h-4 ${item.badgeColor} text-white text-[10px] font-bold flex items-center justify-center rounded-full shadow-sm`}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </div>
              <span
                className={`text-[10px] font-semibold transition-all ${isActive ? "text-violet-600 opacity-100" : "text-[#64748B] opacity-0 translate-y-2"}`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;
