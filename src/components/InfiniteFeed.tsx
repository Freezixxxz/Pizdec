"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import ProductCard from "./ProductCard";
import { motion } from "framer-motion";

// 1. Списки данных для случайной генерации
const TITLES = [
  "Сверхмощный аккаунт",
  "Набор золота",
  "Буст до ранга Титан",
  "Редкий скин",
  "Ключ активации",
  "Набор новичка",
  "Пропуск события",
  "Коллекционный танк",
  "Валюта сервера",
];

const CATEGORIES = ["WoTBlitz", "Accounts", "currency", "Services"];

const IMAGES = [
  "https://placehold.co/800x600/0F172A/8B5CF6?text=Loot+Box",
  "https://placehold.co/800x600/0F172A/EC4899?text=Premium+Item",
  "https://placehold.co/800x600/0F172A/10B981?text=Epic+Gear",
  "https://placehold.co/800x600/0F172A/3B82F6?text=Game+Pass",
  "https://placehold.co/800x600/0F172A/F59E0B?text=Special+Offer",
];

// Функция-генератор одного случайного товара
const generateRandomProduct = (id: number) => {
  const basePrice = Math.floor(Math.random() * 10000) + 100;
  const discount = Math.random() > 0.7 ? Math.floor(Math.random() * 40) + 5 : 0;

  return {
    id: id,
    title: `${TITLES[Math.floor(Math.random() * TITLES.length)]} #${id}`,
    basePrice: basePrice,
    discountPercent: discount,
    img: IMAGES[Math.floor(Math.random() * IMAGES.length)],
    categories: [CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)]],
    description:
      "Сгенерированный предмет для бесконечной ленты. Полностью рабочий и готовый к покупке!",
    rating: (Math.random() * (5 - 4) + 4).toFixed(1), // Рейтинг от 4.0 до 5.0
  };
};

const InfiniteFeed = () => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const loaderRef = useRef(null);

  // Функция загрузки новой порции товаров (по 8 штук)
  const loadMoreItems = useCallback(() => {
    if (loading) return;
    setLoading(true);

    // Имитируем задержку сети 0.5 сек
    setTimeout(() => {
      setItems((prev) => {
        const lastId = prev.length > 0 ? prev[prev.length - 1].id : 1000;
        const newBatch = Array.from({ length: 8 }, (_, i) =>
          generateRandomProduct(lastId + i + 1),
        );
        return [...prev, ...newBatch];
      });
      setLoading(false);
    }, 400);
  }, [loading]);

  // Следим за появлением "футера" ленты на экране
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMoreItems();
        }
      },
      { threshold: 1.0 },
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => observer.disconnect();
  }, [loadMoreItems]);

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
        {items.map((product) => (
          <div key={product.id} className="h-full">
            <ProductCard {...product} rating={parseFloat(product.rating)} />
          </div>
        ))}
      </div>

      {/* Элемент-триггер, который запускает загрузку при скролле */}
      <div
        ref={loaderRef}
        className="py-10 flex flex-col items-center justify-center gap-4"
      >
        {loading && (
          <>
            <div className="w-10 h-10 border-4 border-violet-600/20 border-t-violet-600 rounded-full animate-spin"></div>
            <p className="text-violet-600 font-medium animate-pulse">
              Генерация нового лута...
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default InfiniteFeed;
