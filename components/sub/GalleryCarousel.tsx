"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import Image from "next/image";
import type { GallerySlide } from "@/constants/education";

interface GalleryCarouselProps {
  slides: GallerySlide[];
  autoPlayInterval?: number;
}

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 260 : -260,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({
    x: direction > 0 ? -260 : 260,
    opacity: 0,
  }),
};

const GalleryCarousel = ({ slides, autoPlayInterval = 5000 }: GalleryCarouselProps) => {
  const [[current, direction], setPage] = useState<[number, number]>([0, 0]);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval>>();

  const slideCount = slides.length;
  const safeCurrent = slideCount > 0 ? Math.min(current, slideCount - 1) : 0;

  const paginate = useCallback(
    (step: number) => {
      if (slideCount <= 1) return;
      setPage(([prev]) => [((prev + step) % slideCount + slideCount) % slideCount, step]);
    },
    [slideCount]
  );

  const goTo = useCallback(
    (index: number) => {
      if (slideCount <= 0) return;
      const next = ((index % slideCount) + slideCount) % slideCount;
      setPage(([prev]) => {
        if (next === prev) return [prev, 0];
        return [next, next > prev ? 1 : -1];
      });
    },
    [slideCount]
  );

  useEffect(() => {
    if (isPaused || slideCount <= 1) return;
    timerRef.current = setInterval(() => paginate(1), autoPlayInterval);
    return () => clearInterval(timerRef.current);
  }, [isPaused, paginate, autoPlayInterval, slideCount, safeCurrent]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      paginate(-1);
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      paginate(1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    touchStartX.current = null;
    if (Math.abs(diff) < 50) return;
    paginate(diff > 0 ? 1 : -1);
  };

  if (slideCount === 0) return null;

  const slide = slides[safeCurrent];

  return (
    <div
      className="group relative w-full overflow-hidden rounded-2xl border border-line bg-white/5 backdrop-blur-md"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Educational outreach gallery"
    >
      <div
        className="relative h-[320px] w-full bg-ink/40 sm:h-[400px] md:h-[480px]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence custom={direction} initial={false} mode="wait">
          <motion.div
            key={slide.id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${slide.gradient}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${safeCurrent + 1} of ${slideCount}: ${slide.title}`}
          >
            {slide.image ? (
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 1200px"
                loading={safeCurrent === 0 ? "eager" : "lazy"}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                {slide.icon}
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            <div className="relative z-10 w-full self-end p-6 sm:p-8 md:p-10">
              <span className="mb-3 inline-block rounded-full bg-purple-500/20 px-3 py-1 text-xs uppercase tracking-widest text-purple-300 backdrop-blur-sm">
                {slide.organization}
              </span>
              <span className="ml-3 inline-block text-xs text-gray-400">{slide.date}</span>
              <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl md:text-3xl">
                {slide.title}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">
                {slide.caption}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {slideCount > 1 && (
          <>
            <button
              type="button"
              onClick={() => paginate(-1)}
              className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-600 hover:to-purple-700 hover:shadow-glow group-hover:opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
              aria-label="Previous slide"
            >
              <HiChevronLeft className="text-xl" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => paginate(1)}
              className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-600 hover:to-purple-700 hover:shadow-glow group-hover:opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
              aria-label="Next slide"
            >
              <HiChevronRight className="text-xl" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {slideCount > 1 && (
        <div className="flex justify-center gap-2.5 bg-black/30 py-4 backdrop-blur-sm">
          {slides.map((item, index) => (
            <button
              type="button"
              key={item.id}
              onClick={() => goTo(index)}
              className={`rounded-full transition-all duration-300 ${
                index === safeCurrent
                  ? "h-2 w-8 bg-gradient-to-r from-purple-500 to-cyan-500 shadow-[0_0_8px_#a855f7]"
                  : "h-2 w-2 bg-gray-600/60 hover:bg-gray-400"
              }`}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === safeCurrent ? "true" : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default GalleryCarousel;
