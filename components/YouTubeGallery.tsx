"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { btnNavy } from "@/components/TrackedLink";
import {
  youtubeChannel,
  youtubeEmbedUrl,
  youtubeThumbUrl,
  youtubeWatchUrl,
  type YoutubeVideo,
} from "@/lib/youtube";

function motionBehavior(): ScrollBehavior {
  if (typeof window === "undefined") return "auto";
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

export function YouTubeGallery({ videos }: { videos: YoutubeVideo[] }) {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const scrollerId = useId();
  const [active, setActive] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const sync = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const cards = [...el.querySelectorAll<HTMLElement>("[data-card]")];
    if (!cards.length) return;

    let closest = 0;
    let best = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft - el.scrollLeft);
      if (distance < best) {
        best = distance;
        closest = index;
      }
    });

    const last = cards[cards.length - 1];
    setActive(closest);
    setCanPrev(el.scrollLeft > 2);
    setCanNext(
      last.offsetLeft + last.offsetWidth > el.scrollLeft + el.clientWidth + 2,
    );
  }, []);

  useEffect(() => {
    sync();
    const el = scrollerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => sync());
    observer.observe(el);
    return () => observer.disconnect();
  }, [sync]);

  const scrollToIndex = useCallback((index: number) => {
    const el = scrollerRef.current;
    const card = el?.querySelectorAll<HTMLElement>("[data-card]")[index];
    if (!el || !card) return;
    el.scrollTo({ left: card.offsetLeft, behavior: motionBehavior() });
  }, []);

  const scrollByCard = useCallback(
    (direction: -1 | 1) => {
      const el = scrollerRef.current;
      if (!el) return;
      const cards = [...el.querySelectorAll<HTMLElement>("[data-card]")];
      if (!cards.length) return;
      let closest = 0;
      let best = Number.POSITIVE_INFINITY;
      cards.forEach((card, index) => {
        const distance = Math.abs(card.offsetLeft - el.scrollLeft);
        if (distance < best) {
          best = distance;
          closest = index;
        }
      });
      const next = Math.min(cards.length - 1, Math.max(0, closest + direction));
      scrollToIndex(next);
    },
    [scrollToIndex],
  );

  return (
    <section
      className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(255,200,61,0.12),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(85,197,192,0.1),transparent_30%),linear-gradient(180deg,#fff8df_0%,#fff9f5_55%,#ffffff_100%)]"
      aria-labelledby="youtube-gallery-heading"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute top-8 right-[12%] h-36 w-36 rounded-full bg-[rgba(85,197,192,0.12)] blur-3xl" />
        <div className="absolute bottom-6 left-[8%] h-40 w-40 rounded-full bg-[rgba(241,91,98,0.08)] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="soft-pill">Parent education</span>
            <h2
              id="youtube-gallery-heading"
              className="mt-4 max-w-xl font-serif text-3xl text-navy md:text-5xl"
            >
              Watch tips from Dr. Shilpa Reddy
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-ink">
              Short paediatric guidance from Tiny Totz Kids Clinic on feeding,
              safety, sleep, and everyday child care.
            </p>
          </div>

          <div className="hidden shrink-0 gap-2 md:flex">
            <CarouselButton
              label="Previous videos"
              controls={scrollerId}
              disabled={!canPrev}
              onClick={() => scrollByCard(-1)}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </CarouselButton>
            <CarouselButton
              label="Next videos"
              controls={scrollerId}
              disabled={!canNext}
              onClick={() => scrollByCard(1)}
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </CarouselButton>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-2 md:hidden">
          <CarouselButton
            label="Previous videos"
            controls={scrollerId}
            disabled={!canPrev}
            onClick={() => scrollByCard(-1)}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </CarouselButton>
          <div
            className="flex min-w-0 flex-1 items-center justify-center gap-1"
            role="group"
            aria-label="Choose a video"
          >
            {videos.map((video, index) => (
              <button
                key={video.id}
                type="button"
                className="grid h-11 w-5 shrink-0 place-items-center"
                aria-label={`Show video ${index + 1} of ${videos.length}, ${video.label}`}
                aria-current={active === index ? "true" : undefined}
                onClick={() => scrollToIndex(index)}
              >
                <span
                  className={`h-2.5 rounded-full transition ${
                    active === index ? "w-5 bg-teal" : "w-2.5 bg-navy/30"
                  }`}
                />
              </button>
            ))}
          </div>
          <CarouselButton
            label="Next videos"
            controls={scrollerId}
            disabled={!canNext}
            onClick={() => scrollByCard(1)}
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </CarouselButton>
        </div>

        <ul
          id={scrollerId}
          ref={scrollerRef}
          onScroll={sync}
          aria-label="YouTube parent education videos"
          className="relative mt-8 flex w-full min-w-0 snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth overscroll-x-contain motion-reduce:scroll-auto [-ms-overflow-style:none] [scrollbar-width:none] md:mt-10 [&::-webkit-scrollbar]:hidden"
        >
          {videos.map((video, index) => {
            const playing = playingId === video.id;
            return (
              <li
                key={video.id}
                data-card
                className="flex shrink-0 snap-start basis-[88%] sm:basis-[72%] md:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${videos.length}`}
              >
                <article className="flex h-full w-full min-w-0 flex-col">
                  <div className="relative">
                    <div
                      aria-hidden
                      className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-teal/20 via-[#ffc83d]/12 to-coral/20 blur-[1px]"
                    />
                    <div className="relative overflow-hidden rounded-[1.75rem] border border-white/70 bg-white p-2 shadow-[0_18px_40px_rgba(37,38,74,0.08)]">
                      <div className="relative aspect-video overflow-hidden rounded-[1.35rem] bg-navy/5">
                        {playing ? (
                          <iframe
                            title={video.title}
                            src={youtubeEmbedUrl(video.id)}
                            className="absolute inset-0 h-full w-full border-0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="strict-origin-when-cross-origin"
                          />
                        ) : (
                          <button
                            type="button"
                            className="group absolute inset-0"
                            onClick={() => setPlayingId(video.id)}
                            aria-label={`Play ${video.title}`}
                          >
                            <Image
                              src={youtubeThumbUrl(video.id)}
                              alt=""
                              fill
                              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 88vw"
                              className="object-cover transition duration-500 group-hover:scale-[1.03]"
                            />
                            <span
                              aria-hidden
                              className="absolute inset-0 bg-gradient-to-t from-navy/50 via-navy/15 to-transparent"
                            />
                            <span className="absolute inset-0 grid place-items-center">
                              <span className="grid h-14 w-14 place-items-center rounded-full bg-navy text-white shadow-[0_12px_28px_rgba(37,38,74,0.28)] transition duration-300 group-hover:scale-105 group-hover:bg-teal">
                                <Play className="h-5 w-5 fill-current pl-0.5" />
                              </span>
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="section-surface relative mt-4 flex flex-1 flex-col rounded-2xl p-5">
                    <span
                      aria-hidden
                      className="mb-3 block h-1 w-10 rounded-full bg-gradient-to-r from-teal via-[#ffc83d] to-coral"
                    />
                    <p className="text-xs font-semibold tracking-[0.14em] text-teal uppercase">
                      Clinic video
                    </p>
                    <h3 className="mt-2 font-serif text-xl leading-snug text-navy md:text-[1.35rem]">
                      {video.label}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">
                      {video.title}
                    </p>
                    <a
                      href={youtubeWatchUrl(video.id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition hover:text-teal"
                    >
                      Watch on YouTube
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <div className="mt-10">
          <a
            href={youtubeChannel.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnNavy} w-fit`}
          >
            View all videos on YouTube
          </a>
        </div>
      </div>
    </section>
  );
}

function CarouselButton({
  label,
  controls,
  disabled,
  onClick,
  children,
}: {
  label: string;
  controls: string;
  disabled: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-white/90 text-navy shadow-[0_8px_18px_rgba(37,38,74,0.05)] transition hover:border-teal hover:text-teal disabled:cursor-not-allowed disabled:opacity-40"
      aria-label={label}
      aria-controls={controls}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
