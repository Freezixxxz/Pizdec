"use client";

import { useEffect, useState } from "react";
import Slider from "../components/Slider/Slider";
import InfiniteFeed from "../components/InfiniteFeed"; // Импортируем нашу новую ленту

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  if (!isMounted) return null;

  return (
    <main className="space-y-12 py-4">
      <section>
        <Slider />
      </section>

      <section>
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-[#0F172A]">
            Бесконечный арсенал
          </h1>
        </div>

        {/* Вместо обычного мапа вызываем компонент ленты */}
        <InfiniteFeed />
      </section>
    </main>
  );
}
