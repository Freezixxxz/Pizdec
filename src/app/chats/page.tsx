"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// Фейковые данные чатов
const mockChats = [
  {
    id: 1,
    name: "ProSeller_99",
    item: "Аккаунт WoT Blitz 15к боёв",
    lastMsg: "Да, данные отправлю сразу после оплаты.",
    time: "14:30",
    unread: 1,
    avatar: "PR",
    isOnline: true,
  },
  {
    id: 2,
    name: "GamerBoy",
    item: "5000 Голды",
    lastMsg: "Спасибо! Всё пришло.",
    time: "Вчера",
    unread: 0,
    avatar: "GB",
    isOnline: false,
  },
  {
    id: 3,
    name: "BoostMaster",
    item: "Буст до 10 уровня",
    lastMsg: "Начинаю выполнение заказа через 10 минут.",
    time: "Понед.",
    unread: 0,
    avatar: "BM",
    isOnline: true,
  },
];

export default function ChatsPage() {
  const [activeChat, setActiveChat] = useState(mockChats[0].id);

  // Находим активный чат для отображения информации в шапке
  const currentChatData = mockChats.find((c) => c.id === activeChat);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-[#0F172A] mb-8">Мои диалоги</h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col lg:flex-row gap-6 h-150"
      >
        {/* ЛЕВАЯ КОЛОНКА: Список чатов */}
        <div className="w-full lg:w-1/3 glass rounded-3xl border border-white/60 shadow-sm flex flex-col overflow-hidden shrink-0">
          <div className="p-4 border-b border-white/40 bg-white/20">
            <input
              type="text"
              placeholder="Поиск по сообщениям..."
              className="w-full bg-white/50 backdrop-blur-sm border border-white/60 text-[#0F172A] px-4 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all placeholder:text-[#94A3B8] text-sm"
            />
          </div>

          <div className="overflow-y-auto flex-1 p-3 space-y-2 scrollbar-hide">
            {mockChats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => setActiveChat(chat.id)}
                className={`p-3 rounded-2xl cursor-pointer transition-all flex gap-4 items-center border ${
                  activeChat === chat.id
                    ? "bg-white/80 border-violet-200 shadow-sm"
                    : "hover:bg-white/40 border-transparent"
                }`}
              >
                {/* Аватар */}
                <div className="relative w-12 h-12 rounded-2xl bg-linear-to-tr from-violet-100 to-purple-200 flex items-center justify-center text-violet-700 font-bold shrink-0 shadow-inner">
                  {chat.avatar}
                  {chat.isOnline && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
                  )}
                </div>

                {/* Инфо */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <h4 className="font-semibold text-[#0F172A] truncate">
                      {chat.name}
                    </h4>
                    <span className="text-xs text-[#94A3B8] ml-2 shrink-0 font-medium">
                      {chat.time}
                    </span>
                  </div>
                  <p className="text-[11px] font-bold text-violet-600 truncate mb-1 uppercase tracking-wider">
                    {chat.item}
                  </p>
                  <p className="text-sm text-[#475569] truncate">
                    {chat.lastMsg}
                  </p>
                </div>

                {/* Непрочитанные */}
                {chat.unread > 0 && (
                  <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.5)]">
                    {chat.unread}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ПРАВАЯ КОЛОНКА: Окно переписки */}
        <div className="hidden lg:flex flex-1 glass rounded-3xl border border-white/60 shadow-card flex-col overflow-hidden">
          {/* Шапка чата */}
          <div className="p-4 md:p-6 border-b border-white/40 bg-white/40 backdrop-blur-md flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-linear-to-tr from-violet-100 to-purple-200 flex items-center justify-center text-violet-700 font-bold text-lg shadow-sm">
                {currentChatData?.avatar}
              </div>
              <div>
                <h3 className="font-bold text-[#0F172A] text-lg leading-tight">
                  {currentChatData?.name}
                </h3>
                <p
                  className={`text-xs font-medium mt-0.5 ${currentChatData?.isOnline ? "text-emerald-600" : "text-[#94A3B8]"}`}
                >
                  {currentChatData?.isOnline ? "Онлайн" : "Был(а) недавно"}
                </p>
              </div>
            </div>
            <button className="text-sm px-5 py-2.5 bg-white text-violet-600 border border-violet-100 hover:bg-violet-50 hover:border-violet-200 rounded-xl font-semibold transition-all shadow-sm">
              Перейти к лоту
            </button>
          </div>

          {/* Область сообщений */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-linear-to-b from-transparent to-white/20">
            <div className="flex justify-center">
              <span className="text-xs font-medium text-[#64748B] bg-white/60 backdrop-blur-sm px-4 py-1.5 rounded-full shadow-sm border border-white/40">
                Сегодня
              </span>
            </div>

            {/* Сообщение собеседника */}
            <div className="flex gap-3 max-w-[80%]">
              <div className="w-8 h-8 rounded-xl bg-linear-to-tr from-violet-100 to-purple-200 flex items-center justify-center text-violet-700 font-bold text-xs shrink-0 mt-auto shadow-sm">
                {currentChatData?.avatar}
              </div>
              <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl rounded-bl-none shadow-sm border border-white/60 text-[#0F172A] text-sm">
                Привет! Вижу заказ на аккаунт. Готов передать данные.
              </div>
            </div>

            {/* Наше сообщение */}
            <div className="flex gap-3 max-w-[80%] ml-auto justify-end">
              <div className="bg-violet-600 p-4 rounded-2xl rounded-br-none shadow-[0_5px_15px_rgba(139,92,246,0.3)] text-white text-sm">
                Привет! Отлично, жду логин и пароль. Заранее спасибо!
              </div>
            </div>

            {/* Сообщение собеседника (последнее) */}
            <div className="flex gap-3 max-w-[80%]">
              <div className="w-8 h-8 rounded-xl bg-linear-to-tr from-violet-100 to-purple-200 flex items-center justify-center text-violet-700 font-bold text-xs shrink-0 mt-auto shadow-sm">
                {currentChatData?.avatar}
              </div>
              <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl rounded-bl-none shadow-sm border border-white/60 text-[#0F172A] text-sm">
                {currentChatData?.lastMsg}
              </div>
            </div>
          </div>

          {/* Поле ввода */}
          <div className="p-4 bg-white/40 backdrop-blur-md border-t border-white/60">
            <div className="flex items-center gap-3 bg-white/80 p-2 rounded-2xl border border-white/60 shadow-inner">
              <button className="w-10 h-10 flex items-center justify-center text-[#94A3B8] hover:text-violet-600 hover:bg-violet-50 transition-colors rounded-xl">
                📎
              </button>
              <input
                type="text"
                placeholder="Написать продавцу..."
                className="flex-1 bg-transparent border-none focus:outline-none text-[#0F172A] px-2 placeholder:text-[#94A3B8]"
              />
              <button className="w-10 h-10 flex items-center justify-center bg-violet-600 hover:bg-violet-500 text-white rounded-xl shadow-md transition-all active:scale-95">
                ➤
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
