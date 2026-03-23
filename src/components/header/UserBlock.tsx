"use client";

import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/store/useStore";
import { useEffect, useState } from "react";

const UserBlock = () => {
  const cart = useStore((state) => state.cart);
  const favorites = useStore((state) => state.favorites);
  const balance = useStore((state) => state.balance);
  const isLoggedIn = useStore((state) => state.isLoggedIn);
  const userName = useStore((state) => state.userName);

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  return (
    <div className="flex items-center gap-2 md:gap-4">
      {/* Иконки чатов, избранного и корзины (остаются всегда) */}
      <Link
        href="/chats"
        className="hidden md:flex relative w-10 h-10 md:w-12 md:h-12 items-center justify-center rounded-2xl hover:bg-white/60 transition-colors group"
      >
        <Image
          src="/icons-header/icon-chats.svg"
          alt="Чаты"
          width={24}
          height={24}
          className="group-hover:scale-110 transition-transform"
        />
        <span className="absolute top-1 right-1 md:top-2 md:right-2 w-4 h-4 bg-emerald-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full shadow-sm">
          1
        </span>
      </Link>

      <Link
        href="/favorites"
        className="hidden md:flex relative w-10 h-10 md:w-12 md:h-12 items-center justify-center rounded-2xl hover:bg-white/60 transition-colors group"
      >
        <Image
          src="/icons-header/icon-heart.svg"
          alt="Избранное"
          width={24}
          height={24}
          className="group-hover:scale-110 transition-transform"
        />
        {isMounted && favorites.length > 0 && (
          <span className="absolute top-1 right-1 md:top-2 md:right-2 w-4 h-4 bg-pink-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full shadow-sm">
            {favorites.length}
          </span>
        )}
      </Link>

      <Link
        href="/cart"
        className="hidden md:flex relative w-10 h-10 md:w-12 md:h-12 items-center justify-center rounded-2xl hover:bg-white/60 transition-colors group"
      >
        <Image
          src="/icons-header/icon-cart.svg"
          alt="Корзина"
          width={24}
          height={24}
          className="group-hover:scale-110 transition-transform"
        />
        {isMounted && cart.length > 0 && (
          <span className="absolute top-1 right-1 md:top-2 md:right-2 w-4 h-4 bg-violet-600 text-white text-[10px] font-bold flex items-center justify-center rounded-full shadow-sm">
            {cart.length}
          </span>
        )}
      </Link>

      {/* --- БЛОК ПРОФИЛЯ / КНОПКА ВОЙТИ --- */}
      {isMounted && isLoggedIn ? (
        <Link
          href="/profile"
          className="hidden sm:flex items-center gap-3 pl-2 md:pl-4 border-l border-white/40"
        >
          <div className="text-right hidden lg:block">
            <p className="text-sm font-bold text-[#0F172A]">{userName}</p>
            <p className="text-xs text-violet-600 font-medium">{balance} ₽</p>
          </div>
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl overflow-hidden shadow-sm hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] transition-all">
            <Image
              src="/icons-header/icon-profile.png"
              alt="Профиль"
              width={48}
              height={48}
              className="object-cover w-full h-full"
            />
          </div>
        </Link>
      ) : (
        <div className="pl-2 md:pl-4 border-l border-white/40">
          <Link
            href="/register"
            className="px-5 md:px-6 py-2.5 md:py-3 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-2xl shadow-[0_0_15px_rgba(139,92,246,0.4)] transition-all text-sm whitespace-nowrap active:scale-95"
          >
            Войти
          </Link>
        </div>
      )}
    </div>
  );
};

export default UserBlock;
