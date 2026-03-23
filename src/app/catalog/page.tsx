"use client";

import { useState, useMemo, Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { useStore } from "@/store/useStore";

// Внутренний компонент с логикой, чтобы Next.js не ругался на useSearchParams
function CatalogContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("q")?.toLowerCase() || ""; // Достаем запрос из URL

  const products = useStore((state) => state.products); // Берем все товары из Zustand
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [sortOrder, setSortOrder] = useState<string>("popular");

  // Список категорий для фильтра (можешь менять под свои нужды)
  const categories = [
    { id: "all", label: "Все товары" },
    { id: "WoTBlitz", label: "WoT Blitz" },
    { id: "Accounts", label: "Аккаунты" },
    { id: "currency", label: "Валюта" },
    { id: "Services", label: "Услуги" },
  ];

  // Магия фильтрации и сортировки
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // 1. Поиск по тексту (название или описание)
    if (searchQuery) {
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery) ||
          (p.description && p.description.toLowerCase().includes(searchQuery)),
      );
    }

    // 2. Фильтр по категории
    if (activeCategory !== "all") {
      result = result.filter((p) => p.categories.includes(activeCategory));
    }

    // 3. Сортировка
    result.sort((a, b) => {
      const priceA =
        a.discountPercent > 0
          ? a.basePrice * (1 - a.discountPercent / 100)
          : a.basePrice;
      const priceB =
        b.discountPercent > 0
          ? b.basePrice * (1 - b.discountPercent / 100)
          : b.basePrice;

      if (sortOrder === "cheap") return priceA - priceB;
      if (sortOrder === "expensive") return priceB - priceA;
      return (b.rating || 0) - (a.rating || 0); // Популярные
    });

    return result;
  }, [products, activeCategory, sortOrder, searchQuery]);

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Боковая панель фильтров */}
      <aside className="w-full lg:w-64 shrink-0">
        <div className="glass p-6 rounded-3xl sticky top-24 border border-white/60 shadow-sm">
          <h3 className="font-bold text-lg mb-4 text-(--color-text)">
            Категории
          </h3>
          <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`text-left px-4 py-2.5 rounded-xl font-medium transition-all whitespace-nowrap ${
                  activeCategory === cat.id
                    ? "bg-violet-600 text-white shadow-[0_0_10px_rgba(139,92,246,0.4)]"
                    : "bg-[#EEF2F9] text-[#475569] hover:bg-violet-100 hover:text-violet-600"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Сетка товаров */}
      <div className="flex-1">
        {/* Показываем плашку, если активен поиск */}
        {searchQuery && (
          <div className="mb-6 bg-violet-50 text-violet-700 px-4 py-3 rounded-2xl flex items-center justify-between border border-violet-100">
            <span>
              Результаты по запросу: <strong>«{searchQuery}»</strong>
            </span>
            <Link href="/catalog" className="text-sm font-bold hover:underline">
              Сбросить
            </Link>
          </div>
        )}

        {filteredAndSortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedProducts.map((item) => (
              <div key={item.id} className="h-full">
                <ProductCard
                  {...item}
                  description={item.description || "Описание скрыто"}
                  rating={item.rating || 0}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="glass p-12 rounded-3xl text-center border border-white/60">
            <div className="text-4xl mb-4 opacity-70">🔍</div>
            <h3 className="text-xl font-bold text-[#0F172A] mb-2">
              Ничего не найдено
            </h3>
            <p className="text-[#64748B]">
              Попробуйте изменить запрос или выбрать другую категорию.
            </p>
            <button
              onClick={() => setActiveCategory("all")}
              className="mt-6 px-6 py-2 bg-violet-600 text-white rounded-xl font-medium hover:bg-violet-500 transition shadow-md"
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Главный компонент оборачивает контент в Suspense
export default function CatalogPage() {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  if (!isMounted) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-2">
            Каталог лута
          </h1>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="text-center py-20 animate-pulse">
            Загрузка арсенала...
          </div>
        }
      >
        <CatalogContent />
      </Suspense>
    </div>
  );
}
