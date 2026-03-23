"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { useStore } from "@/store/useStore";

export default function FavoritesPage() {
  // Достаем избранные товары из нашего хранилища
  const favorites = useStore((state) => state.favorites);

  // Состояние для защиты от ошибок гидратации Next.js
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Функция для очистки всего списка избранного
  const clearFavorites = () => {
    useStore.setState({ favorites: [] });
  };

  // Если компонент еще не примонтировался, ничего не рендерим
  if (!isMounted) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-2">
            Избранное
          </h1>
          <p className="text-[#64748B]">
            {favorites.length > 0
              ? `Сохранено товаров: ${favorites.length}`
              : "Здесь пока ничего нет"}
          </p>
        </div>

        {favorites.length > 0 && (
          <button
            onClick={clearFavorites}
            className="text-sm font-medium text-red-500 hover:text-red-700 hover:bg-red-50 px-4 py-2 rounded-xl transition-colors"
          >
            Очистить список
          </button>
        )}
      </div>

      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in duration-500">
          {favorites.map((item) => (
            <div key={item.id} className="relative group">
              <ProductCard
                {...item}
                /* Заполняем только те поля, которые могут быть undefined */
                description={item.description || ""}
                rating={item.rating || 0}
              />
            </div>
          ))}
        </div>
      ) : (
        /* ПУСТОЕ СОСТОЯНИЕ */
        <div className="glass max-w-2xl mx-auto p-12 rounded-3xl text-center border border-white/60 mt-10 shadow-sm animate-in zoom-in duration-500">
          <div className="text-6xl mb-6 opacity-80">❤️</div>
          <h2 className="text-2xl font-bold text-[#0F172A] mb-3">
            В избранном пока пусто
          </h2>
          <p className="text-[#64748B] mb-8 leading-relaxed">
            Добавляйте товары в избранное, чтобы не потерять их и следить за
            изменением цены.
          </p>
          <Link
            href="/catalog"
            className="inline-block px-8 py-3.5 bg-violet-600 text-white font-semibold rounded-2xl hover:bg-violet-500 transition-colors shadow-[0_0_15px_rgba(139,92,246,0.4)]"
          >
            Перейти к луту
          </Link>
        </div>
      )}
    </div>
  );
}
