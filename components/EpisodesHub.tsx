"use client";
// /episodes — every narrated episode in one place: a player plus a playlist,
// with an optional binge mode that rolls straight into the next episode.
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { SITCOM_EPISODES } from "@/lib/sitcom";
import { SUBJECT } from "@/lib/subject";
import { EpisodePlayer, formatDuration, markEpisodeWatched, useWatchedEpisodes } from "./EpisodePlayer";

export function EpisodesHub() {
  const router = useRouter();
  const params = useSearchParams();
  const watched = useWatchedEpisodes();
  const [binge, setBinge] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);

  const eps = SITCOM_EPISODES;
  const requested = Number(params.get("ep"));
  const current = eps.find((e) => e.num === requested) ?? eps.find((e) => !watched[e.topicId]) ?? eps[0];
  const watchedCount = eps.filter((e) => watched[e.topicId]).length;
  const totalMin = Math.round(eps.reduce((s, e) => s + e.durationSec, 0) / 60);

  if (!current) {
    return (
      <div className="card space-y-3 p-6 text-center">
        <div className="text-4xl" aria-hidden>
          📺
        </div>
        <h1 className="text-xl font-black">{SUBJECT.sitcomSeriesName}</h1>
        <p className="mx-auto max-w-lg text-sm font-bold text-ink">Video coming soon</p>
        <p className="mx-auto max-w-lg text-sm text-ink-2">{SUBJECT.sitcomBlurb}</p>
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          <Link href="/topics" className="btn btn-primary btn-sm">
            📚 Browse Topics
          </Link>
          <Link href="/exam" className="btn btn-secondary btn-sm">
            📝 {SUBJECT.examShort}
          </Link>
        </div>
      </div>
    );
  }

  const pick = (num: number, play: boolean) => {
    setAutoPlay(play);
    router.replace(`/episodes?ep=${num}`, { scroll: false });
    if (play) window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const next = eps[eps.indexOf(current) + 1];
  const isY13 = current.yearLabel === "Year 13";
  const practiceHref = isY13
    ? current.topicId.includes("ia")
      ? "/ia"
      : "/exam"
    : `/topic/${current.topicId}?tab=practise`;
  const practiceLabel = isY13
    ? current.topicId.includes("ia")
      ? `🧪 ${SUBJECT.iaNavLabel}`
      : `📝 ${SUBJECT.examShort}`
    : "✏️ Practise this topic";

  return (
    <div className="space-y-5 pb-8">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex flex-wrap gap-2">
            <span className="chip border-0 bg-brand-soft text-brand">
              📺 {SUBJECT.sitcomSeriesName} · {eps.length} episode{eps.length === 1 ? "" : "s"} · {totalMin} min
            </span>
            <span className="chip">⭐ {watchedCount}/{eps.length} watched</span>
          </div>
          <h1 className="mt-2 text-2xl font-black sm:text-3xl">{SUBJECT.sitcomSeriesName}</h1>
          <p className="text-sm text-ink-2">{SUBJECT.sitcomBlurb}</p>
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-bold">
          <input type="checkbox" checked={binge} onChange={(e) => setBinge(e.target.checked)} className="h-5 w-5" />
          Binge mode (auto-play next)
        </label>
      </header>

      <section className="card overflow-hidden p-1 sm:p-2">
        <EpisodePlayer episode={current} autoPlay={autoPlay} onEnded={() => (binge && next ? pick(next.num, true) : undefined)} />
        <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-3 pb-1">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wide text-brand">
              <span>Episode {current.num} · {current.topicShort}</span>
              {current.yearLabel ? (
                <span className="rounded bg-brand-soft px-1.5 py-0.5 text-[10px] font-extrabold text-brand">
                  {current.yearLabel}
                </span>
              ) : null}
            </div>
            <h2 className="text-lg font-extrabold">&ldquo;{current.title}&rdquo;</h2>
            {current.logline ? <p className="text-sm text-ink-2">{current.logline}</p> : null}
          </div>
          <div className="flex flex-wrap gap-2">
            {current.youtubeId && !watched[current.topicId] ? (
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => markEpisodeWatched(current.topicId)}>
                ✓ Mark watched
              </button>
            ) : null}
            <Link href={practiceHref} className="btn btn-secondary btn-sm">
              {practiceLabel}
            </Link>
            {next ? (
              <button type="button" className="btn btn-primary btn-sm" onClick={() => pick(next.num, true)}>
                Next: Ep {next.num} →
              </button>
            ) : null}
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-extrabold">All episodes</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {eps.map((e) => (
            <button
              key={e.num}
              type="button"
              onClick={() => pick(e.num, true)}
              className={`card overflow-hidden p-0 text-left transition-colors hover:border-brand ${
                e.num === current.num ? "border-2 border-brand" : ""
              }`}
            >
              <div className="relative">
                <Image
                  src={e.poster}
                  alt=""
                  width={640}
                  height={360}
                  unoptimized={e.poster.startsWith("http")}
                  className="aspect-video w-full object-cover"
                />
                <span className="absolute right-2 bottom-2 rounded-md bg-black/75 px-1.5 py-0.5 text-xs font-bold text-white">
                  {formatDuration(e.durationSec)}
                </span>
                {e.yearLabel ? (
                  <span className="absolute top-2 right-2 rounded-md bg-brand px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {e.yearLabel}
                  </span>
                ) : null}
                {watched[e.topicId] ? (
                  <span className="absolute top-2 left-2 rounded-md bg-good px-1.5 py-0.5 text-xs font-bold text-white">Watched ✓</span>
                ) : null}
              </div>
              <div className="p-3">
                <div className="text-xs font-bold text-brand">
                  Ep {e.num} · {e.topicShort}
                </div>
                <div className="font-extrabold leading-snug">{e.title}</div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
