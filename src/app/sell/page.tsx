"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore } from "@/store/useStore";

export default function SellPage() {
  // Достаем функцию добавления товара из нашего хранилища
  const addProduct = useStore((state) => state.addProduct);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Состояния полей формы
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("WoTBlitz");
  const [description, setDescription] = useState("");

  // Обработчик загрузки картинки (создаем временную ссылку на файл)
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImagePreview(imageUrl);
    }
  };

  // Обработка отправки формы
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Имитируем задержку сети для красоты
    setTimeout(() => {
      // 1. Создаем объект нового товара
      const newProduct = {
        id: Date.now(), // Генерируем уникальный ID на основе текущего времени
        title: title,
        basePrice: Number(price),
        discountPercent: 0, // По умолчанию без скидки
        img: imagePreview || "/images/products/img-1.jpg", // Берем загруженную картинку или заглушку
        categories: [category],
        description: description,
        rating: 5, // Даем новому товару авансом 5 звезд :)
      };

      // 2. Добавляем товар в Zustand
      addProduct(newProduct);

      // 3. Показываем экран успеха
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center animate-in zoom-in duration-500">
        <div className="w-24 h-24 bg-violet-100 text-violet-600 rounded-full flex items-center justify-center text-5xl mx-auto mb-6 shadow-[0_0_15px_rgba(139,92,246,0.4)] border border-violet-200">
          ✓
        </div>
        <h1 className="text-3xl font-bold text-[#0F172A] mb-4">
          Лут успешно выставлен!
        </h1>
        <p className="text-[#64748B] mb-8">
          Ваше объявление «{title}» теперь доступно в каталоге. Покупатели уже
          могут его увидеть и добавить в инвентарь.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => {
              setIsSuccess(false);
              setTitle("");
              setPrice("");
              setDescription("");
              setImagePreview(null);
            }}
            className="px-8 py-3 bg-white/80 hover:bg-white text-[#0F172A] font-medium rounded-2xl border border-[#E2E8F0] shadow-sm transition-all"
          >
            Добавить еще один
          </button>
          <Link
            href="/catalog"
            className="px-8 py-3 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-2xl shadow-[0_0_15px_rgba(139,92,246,0.4)] transition-all"
          >
            Перейти в каталог
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-2">
          Разместить лут
        </h1>
        <p className="text-[#64748B]">
          Заполните информацию о товаре, чтобы выставить его на маркет.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="glass p-6 md:p-8 rounded-3xl shadow-sm space-y-8 border border-white/60"
      >
        {/* Загрузка фото */}
        <div>
          <label className="block text-sm font-semibold text-[#0F172A] mb-3">
            Скриншот / Фотография товара
          </label>
          <div className="relative w-full h-48 md:h-64 bg-[#EEF2F9] rounded-2xl border-2 border-dashed border-[#CBD5E1] hover:border-violet-500 transition-colors flex flex-col items-center justify-center overflow-hidden group cursor-pointer">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              required={!imagePreview}
            />

            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Превью"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="text-center px-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-xl mx-auto mb-3 shadow-sm text-violet-600">
                  📷
                </div>
                <p className="font-medium text-[#475569]">
                  Нажмите или перетащите фото сюда
                </p>
                <p className="text-xs text-[#94A3B8] mt-1">PNG, JPG до 5 MB</p>
              </div>
            )}

            {imagePreview && (
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                <span className="text-white font-medium bg-black/50 px-4 py-2 rounded-xl backdrop-blur-sm">
                  Изменить фото
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Название */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-[#0F172A] mb-2">
              Название
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Например: Аккаунт WoT Blitz 15к боёв"
              className="w-full bg-[#EEF2F9] border border-[#E2E8F0] text-[#0F172A] px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:bg-white transition-all placeholder:text-[#94A3B8]"
              required
            />
          </div>

          {/* Категория */}
          <div>
            <label className="block text-sm font-semibold text-[#0F172A] mb-2">
              Категория
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-[#EEF2F9] border border-[#E2E8F0] text-[#0F172A] px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:bg-white transition-all appearance-none cursor-pointer"
            >
              <option value="WoTBlitz">World of Tanks Blitz</option>
              <option value="Accounts">Аккаунты</option>
              <option value="currency">Игровая валюта</option>
              <option value="Services">Услуги (Буст)</option>
            </select>
          </div>

          {/* Цена */}
          <div>
            <label className="block text-sm font-semibold text-[#0F172A] mb-2">
              Цена (₽)
            </label>
            <div className="relative">
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0"
                min="10"
                className="w-full bg-[#EEF2F9] border border-[#E2E8F0] text-[#0F172A] px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:bg-white transition-all placeholder:text-[#94A3B8]"
                required
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] font-medium pointer-events-none">
                ₽
              </span>
            </div>
          </div>
        </div>

        {/* Описание */}
        <div>
          <label className="block text-sm font-semibold text-[#0F172A] mb-2">
            Описание лута
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={5}
            placeholder="Опишите все преимущества вашего товара. Чем подробнее, тем быстрее купят!"
            className="w-full bg-[#EEF2F9] border border-[#E2E8F0] text-[#0F172A] px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:bg-white transition-all resize-none placeholder:text-[#94A3B8]"
            required
          ></textarea>
        </div>

        {/* Кнопка отправки */}
        <div className="pt-4 border-t border-white/40">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-4 rounded-2xl font-bold text-lg transition-all shadow-md flex items-center justify-center gap-2 ${
              isSubmitting
                ? "bg-violet-400 text-white cursor-not-allowed"
                : "bg-violet-600 hover:bg-violet-500 hover:shadow-[0_0_20px_rgba(139,92,246,0.6)] active:scale-[0.98] text-white"
            }`}
          >
            {isSubmitting ? "Публикуем лот..." : "Выставить на маркет"}
          </button>
        </div>
      </form>
    </div>
  );
}
