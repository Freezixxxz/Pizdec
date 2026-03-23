"use client";

import Image from "next/image";
import Link from "next/link";
import { ProductCardProps } from "../types/product";
import { useStore } from "@/store/useStore";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const ProductCard = (props: ProductCardProps) => {
  const {
    id,
    img,
    title,
    description,
    basePrice,
    discountPercent,
    rating,
    categories,
    priority = false,
  } = props;

  const addToCart = useStore((state) => state.addToCart);
  const toggleFavorite = useStore((state) => state.toggleFavorite);
  const favorites = useStore((state) => state.favorites);

  const isFavorite = favorites.some((item) => item.id === id);

  const finalPrice =
    discountPercent > 0
      ? Math.round(basePrice * (1 - discountPercent / 100))
      : basePrice;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    addToCart({
      id,
      img,
      title,
      description,
      basePrice,
      discountPercent,
      categories,
    });
    toast.success("Лут добавлен в инвентарь!");
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite({
      id,
      img,
      title,
      description,
      basePrice,
      discountPercent,
      categories,
    });

    if (isFavorite) {
      toast("Удалено из избранного", { icon: "💔" });
    } else {
      toast.success("Добавлено в избранное!", { icon: "💖" });
    }
  };

  const pinkHeartFilter =
    "[filter:invert(46%)_sepia(88%)_saturate(1377%)_hue-rotate(301deg)_brightness(100%)_contrast(101%)]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="glass group rounded-3xl overflow-hidden hover:-translate-y-1 transition-all duration-300 hover:shadow-hover relative flex flex-col h-full border border-white/40 bg-white/40"
    >
      <button
        onClick={handleToggleFavorite}
        className="absolute top-3 right-3 z-10 w-9 h-9 bg-white/90 backdrop-blur-md rounded-2xl flex items-center justify-center hover:bg-white hover:scale-110 transition-all shadow-sm active:scale-90"
      >
        <Image
          src="/icons-header/icon-heart.svg"
          alt="В избранное"
          width={20}
          height={20}
          className={`transition-all duration-300 ${isFavorite ? `${pinkHeartFilter} scale-110` : "opacity-40"}`}
        />
      </button>

      <Link
        href={`/product/${id}`}
        className="block relative h-50 md:h-60 lg:h-65 w-full shrink-0"
      >
        <Image
          src={img}
          alt={title}
          fill
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
        />
        {discountPercent > 0 && (
          <div className="absolute bottom-3 left-3 bg-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.5)] text-white text-sm font-bold px-3 py-1 rounded-2xl">
            -{discountPercent}%
          </div>
        )}
      </Link>

      <div className="p-5 flex flex-col grow space-y-4">
        <Link href={`/product/${id}`} className="block">
          <h3 className="font-semibold text-lg leading-tight line-clamp-2 text-[#0F172A] group-hover:text-violet-600 transition-colors">
            {title}
          </h3>
        </Link>

        <p className="text-sm text-[#475569] line-clamp-2 leading-relaxed grow">
          {description || "Описание скрыто туманом войны"}
        </p>

        <div className="flex items-end justify-between pt-2">
          <div>
            <div className="flex items-baseline gap-1 text-2xl font-bold text-[#0F172A]">
              {finalPrice}{" "}
              <span className="text-base font-normal text-[#94a3b8]">₽</span>
            </div>
            {discountPercent > 0 && (
              <div className="text-sm line-through text-[#94a3b8]">
                {basePrice} ₽
              </div>
            )}
          </div>

          {rating !== undefined && rating > 0 && (
            <div className="text-sm font-bold text-amber-500 flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg">
              ★ {rating}
            </div>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          className="w-full h-12 bg-violet-600 hover:bg-violet-500 active:bg-violet-700 text-white font-semibold rounded-2xl transition-all duration-200 shadow-[0_0_15px_rgba(139,92,246,0.4)] hover:shadow-[0_0_25px_rgba(139,92,246,0.6)] mt-auto"
        >
          В инвентарь
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
