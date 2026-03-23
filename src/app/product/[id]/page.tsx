"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/store/useStore";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const productId = parseInt(params.id as string, 10);

  // Достаем базу товаров и корзину из Zustand
  const products = useStore((state) => state.products);
  const addToCart = useStore((state) => state.addToCart);

  // Ищем нужный товар
  const product = products.find((p) => p.id === productId);

  // Локальные состояния для отзывов
  const [reviews, setReviews] = useState([
    {
      id: 1,
      author: "GamerPro",
      rating: 5,
      text: "Отличный лут, всё пришло быстро! Продавца рекомендую.",
      date: "Вчера",
    },
  ]);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  if (!isMounted) return null;

  // Если товар не найден (или удален)
  if (!product) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Предмет не найден</h1>
        <button
          onClick={() => router.push("/catalog")}
          className="text-violet-600 hover:underline"
        >
          ← Вернуться в каталог
        </button>
      </div>
    );
  }

  const finalPrice =
    product.discountPercent > 0
      ? Math.round(product.basePrice * (1 - product.discountPercent / 100))
      : product.basePrice;

  const handleAddToCart = () => {
    addToCart(product);
    toast.success("Товар добавлен в инвентарь!");
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewText.trim()) {
      toast.error("Напишите хоть пару слов о товаре!");
      return;
    }

    const newReview = {
      id: Date.now(),
      author: "Ярослав (Вы)", // Берем имя из нашего фейкового профиля
      rating: reviewRating,
      text: reviewText,
      date: "Только что",
    };

    setReviews([newReview, ...reviews]);
    setReviewText("");
    setReviewRating(5);
    toast.success("Ваш отзыв опубликован!", { icon: "✍️" });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-10">
      <button
        onClick={() => router.back()}
        className="text-violet-600 hover:text-violet-500 font-medium transition-colors flex items-center gap-2"
      >
        ← Назад к витрине
      </button>

      {/* КАРТОЧКА ТОВАРА */}
      <div className="glass rounded-3xl overflow-hidden flex flex-col md:flex-row border border-white/60 shadow-sm">
        {/* Левая часть: Картинка */}
        <div className="md:w-1/2 relative min-h-75 md:min-h-100 bg-white/40 shrink-0">
          <Image
            src={product.img}
            alt={product.title}
            fill
            className="object-cover"
          />
          {product.discountPercent > 0 && (
            <div className="absolute top-4 left-4 bg-pink-500 text-white text-sm font-bold px-4 py-1.5 rounded-2xl shadow-[0_0_10px_rgba(236,72,153,0.5)]">
              -{product.discountPercent}%
            </div>
          )}
        </div>

        {/* Правая часть: Информация */}
        <div className="p-8 md:w-1/2 flex flex-col justify-center bg-white/20 backdrop-blur-md">
          <div className="text-sm text-violet-600 mb-2 uppercase tracking-wider font-bold">
            {product.categories.join(" • ")}
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-4">
            {product.title}
          </h1>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-4xl font-extrabold text-[#0F172A]">
              {finalPrice}{" "}
              <span className="text-2xl text-gray-400 font-normal">₽</span>
            </span>
            {product.discountPercent > 0 && (
              <span className="text-xl text-gray-400 line-through">
                {product.basePrice} ₽
              </span>
            )}
            <span className="ml-auto bg-amber-500/10 border border-amber-500/30 text-amber-500 text-sm font-bold px-3 py-1 rounded-2xl flex items-center gap-1">
              ★ {product.rating || 5}
            </span>
          </div>

          <p className="text-[#475569] leading-relaxed mb-8 grow">
            {product.description ||
              "Информация об этом предмете скрыта туманом войны. Продавец не оставил подробного описания."}
          </p>

          <button
            onClick={handleAddToCart}
            className="w-full bg-violet-600 hover:bg-violet-500 active:bg-violet-700 text-white font-bold text-lg py-4 px-6 rounded-2xl transition-all duration-200 shadow-[0_0_15px_rgba(139,92,246,0.4)] hover:shadow-[0_0_25px_rgba(139,92,246,0.6)]"
          >
            Добавить в инвентарь
          </button>
        </div>
      </div>

      {/* БЛОК ОТЗЫВОВ */}
      <div className="glass rounded-3xl p-6 md:p-10 border border-white/60 shadow-sm">
        <h2 className="text-2xl font-bold text-[#0F172A] mb-6">
          Отзывы игроков ({reviews.length})
        </h2>

        {/* Форма добавления отзыва */}
        <form
          onSubmit={handleAddReview}
          className="mb-10 bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-white/60 shadow-inner"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm font-semibold text-[#0F172A]">
              Ваша оценка:
            </span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setReviewRating(star)}
                  className={`text-2xl transition-transform hover:scale-110 ${star <= reviewRating ? "text-amber-400" : "text-gray-300"}`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          <textarea
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder="Что думаете об этом товаре?"
            className="w-full bg-white/80 border border-white/60 text-[#0F172A] px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all resize-none mb-4 placeholder:text-[#94A3B8]"
            rows={3}
          ></textarea>

          <button
            type="submit"
            className="px-6 py-2.5 bg-[#0F172A] hover:bg-gray-800 text-white font-semibold rounded-xl transition-colors shadow-md"
          >
            Отправить отзыв
          </button>
        </form>

        {/* Список отзывов с анимацией Framer Motion */}
        <div className="space-y-4">
          <AnimatePresence>
            {reviews.map((review) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="bg-white/40 backdrop-blur-md p-5 rounded-2xl border border-white/60"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-linear-to-tr from-violet-200 to-purple-300 flex items-center justify-center text-violet-700 font-bold">
                      {review.author.substring(0, 1)}
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0F172A]">
                        {review.author}
                      </h4>
                      <p className="text-xs text-[#64748B]">{review.date}</p>
                    </div>
                  </div>
                  <div className="text-amber-500 font-bold tracking-widest text-sm">
                    {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}
                  </div>
                </div>
                <p className="text-[#475569] mt-3 pl-13">{review.text}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
