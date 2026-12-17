"use client";

import { useEffect, useRef, useState } from "react";
import { SkillData, SkillItem } from "@/src/data/skills";

const ROW_COUNT = 3;
const SPEEDS = [0.05, 0.04, 0.05];

function splitIntoRows<T,>(items: T[], rowCount: number): T[][] {
  const rows: T[][] = Array.from({ length: rowCount }, () => []);

  items.forEach((item, index) => {
    rows[index % rowCount].push(item);
  });

  return rows;
}

type MarqueeRowProps = {
  items: SkillItem[];
  rowIndex: number;
};

function MarqueeRow({ items, rowIndex }: MarqueeRowProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const animationFrameRef = useRef<number | null>(null);
  const previousTimeRef = useRef(0);
  const [copies, setCopies] = useState(3);
  const direction = rowIndex === 1 ? -1 : 1;
  const speed = SPEEDS[rowIndex] ?? 0.05;

  useEffect(() => {
    const scroller = scrollerRef.current;
    const track = trackRef.current;

    if (!scroller || !track) return;

    const updateCopies = () => {
      const firstSet = track.querySelector(
        "[data-marquee-set]"
      ) as HTMLElement | null;

      if (!firstSet) return;

      const setWidth = firstSet.getBoundingClientRect().width;
      const viewportWidth = scroller.clientWidth;

      if (!setWidth || !viewportWidth) return;

      const requiredCopies = Math.ceil(viewportWidth / setWidth) + 2;
      setCopies(Math.max(3, requiredCopies));
    };

    updateCopies();

    const observer = new ResizeObserver(updateCopies);
    observer.observe(scroller);

    const firstSet = track.querySelector("[data-marquee-set]");
    if (firstSet) observer.observe(firstSet);

    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    const track = trackRef.current;

    if (!scroller || !track) return;

    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const animate = (time: number) => {
      if (!previousTimeRef.current) {
        previousTimeRef.current = time;
      }

      const delta = Math.min(time - previousTimeRef.current, 32);
      previousTimeRef.current = time;

      const firstSet = track.querySelector(
        "[data-marquee-set]"
      ) as HTMLElement | null;

      if (
        firstSet &&
        !isPausedRef.current &&
        !isDraggingRef.current &&
        !mediaQuery.matches
      ) {
        const loopWidth = firstSet.getBoundingClientRect().width;

        if (loopWidth > 0) {
          let nextScroll = scroller.scrollLeft + direction * speed * delta;

          if (direction > 0 && nextScroll >= loopWidth) {
            nextScroll -= loopWidth;
          } else if (direction < 0 && nextScroll < loopWidth) {
            nextScroll += loopWidth;
          }

          scroller.scrollLeft = nextScroll;
        }
      }

      animationFrameRef.current =
        window.requestAnimationFrame(animate);
    };

    const firstSet = track.querySelector(
      "[data-marquee-set]"
    ) as HTMLElement | null;

    if (firstSet && direction < 0) {
      scroller.scrollLeft = firstSet.getBoundingClientRect().width;
    }

    previousTimeRef.current = 0;
    animationFrameRef.current =
      window.requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }
      previousTimeRef.current = 0;
    };
  }, [direction, speed, copies]);

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    isPausedRef.current = true;

    if (event.pointerType === "mouse") {
      isDraggingRef.current = true;
      dragStartXRef.current = event.clientX;
      dragStartScrollRef.current = event.currentTarget.scrollLeft;

      event.currentTarget.setPointerCapture(event.pointerId);
    }
  };

  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (!isDraggingRef.current || event.pointerType !== "mouse") return;

    event.currentTarget.scrollLeft =
      dragStartScrollRef.current -
      (event.clientX - dragStartXRef.current);
  };

  const finishPointerInteraction = () => {
    isDraggingRef.current = false;
    isPausedRef.current = false;
    previousTimeRef.current = 0;
  };

  return (
    <div
      ref={scrollerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishPointerInteraction}
      onPointerCancel={finishPointerInteraction}
      onMouseEnter={() => {
        isPausedRef.current = true;
      }}
      onMouseLeave={() => {
        if (!isDraggingRef.current) {
          isPausedRef.current = false;
          previousTimeRef.current = 0;
        }
      }}
      className="cursor-grab overflow-x-auto overscroll-x-contain py-2.5 active:cursor-grabbing scrollbar-none [&::-webkit-scrollbar]:hidden"
      style={{
        touchAction: "pan-x",
        WebkitOverflowScrolling: "touch",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
      aria-label={`Technology stack row ${rowIndex + 1}. Pause by hovering or touching, and drag to explore.`}
    >
      <div
        ref={trackRef}
        className="flex w-max min-w-full"
      >
        {Array.from({ length: copies }, (_, copy) => (
          <div
            key={`copy-${copy}`}
            data-marquee-set={copy === 0 ? "true" : undefined}
            className="flex w-max shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4"
            aria-hidden={copy !== 0}
          >
            {items.map((item, index) => (
              <article
                key={`${item.title}-${copy}-${index}`}
                title={item.title}
                className="glass group flex w-26 shrink-0 select-none flex-col items-center justify-center gap-3 rounded-2xl border border-white/5 px-3 py-4 text-center transition duration-300 hover:-translate-y-1 hover:border-secondary/30 hover:bg-white/5.5 sm:w-31 sm:rounded-3xl sm:py-5"
              >
                <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/4 p-2 sm:h-14 sm:w-14 sm:rounded-2xl">
                  {item.logoPath ? (
                    <img
                      src={item.logoPath}
                      alt={copy === 0 ? `${item.title} logo` : ""}
                      loading="lazy"
                      draggable={false}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <span className="text-[8px] font-bold uppercase leading-tight tracking-wider text-secondary/65">
                      Add
                      <br />
                      logo
                    </span>
                  )}
                </div>

                <span className="line-clamp-2 text-[11px] font-semibold leading-snug text-white/85 sm:text-xs">
                  {item.title}
                </span>
              </article>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  const rows = splitIntoRows(SkillData, ROW_COUNT);

  return (
    <section
      id="tech-stack"
      className="relative scroll-mt-28 overflow-hidden py-16 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(125,231,255,.08),transparent_45%)]" />

      <div className="container-layout relative z-10">
        <div className="mb-10 text-center sm:mb-14">
          <p className="text-caption mb-4 text-secondary">STACK & TOOLS</p>

          <h2 className="heading-section">
            Tech <span className="text-primary">Stack</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-text-muted sm:text-base">
            A growing toolkit I use to explore ideas and build web, mobile, and
            AI-powered products.
          </p>
        </div>

        <div className="space-y-4 overflow-hidden sm:space-y-5">
          {rows.map((row, rowIndex) => (
            <MarqueeRow
              key={`tech-row-${rowIndex + 1}`}
              items={row}
              rowIndex={rowIndex}
            />
          ))}
        </div>
      </div>
    </section>
  );
}