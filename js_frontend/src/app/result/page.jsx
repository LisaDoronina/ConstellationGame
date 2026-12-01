"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import SkyMap from "./sky-map"
import { useLang } from "../i18n"

const topRightButtonClass =
  "pointer-events-auto origin-right text-right text-2xl uppercase tracking-[0.18em] text-zinc-300 transition-all duration-200 hover:text-white hover:scale-105 md:text-5xl"

const actionButtonClass =
  "pointer-events-auto origin-right whitespace-nowrap text-right text-3xl uppercase tracking-[0.18em] text-foreground transition-all duration-200 hover:scale-105 hover:text-white md:text-6xl"

function ResultContent() {
  const { t, name } = useLang()
  const searchParams = useSearchParams()
  const result = searchParams.get("result") || "lost"
  const reason = searchParams.get("reason") || t("result.unknown")
  const start = searchParams.get("start") || "—"
  const target = searchParams.get("target") || "—"
  const rawPath = searchParams.get("path")
  const rawMoveOwners = searchParams.get("moveOwners")

  const parseList = (raw) => {
    try {
      const list = JSON.parse(raw)
      return Array.isArray(list) ? list.map(String) : []
    } catch {
      return []
    }
  }
  const path = parseList(rawPath)
  const moveOwners = parseList(rawMoveOwners)
  const rulesHref = `/rules?returnTo=${encodeURIComponent(`/result?${searchParams.toString()}`)}`

  return (
    <main className="relative isolate min-h-dvh bg-background">
        <img
          src={`${process.env.NEXT_PUBLIC_BASE_PATH}/background_v3.jpg`}
          alt=""
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[#070b16]/65" />

<<<<<<< HEAD
        <div className="relative mx-auto flex min-h-dvh w-full flex-col px-5 py-5 md:px-16 md:py-12">
          <div className="relative flex flex-col items-center gap-3 md:flex-row md:items-start md:justify-center">
            <div className="pointer-events-none whitespace-nowrap text-center text-4xl font-bold uppercase tracking-[0.22em] text-foreground md:text-7xl">
              {result === "won" ? t("result.won") : t("result.lost")}
            </div>
            <Link href={rulesHref} className={`order-first self-end md:order-none md:absolute md:right-0 ${topRightButtonClass}`}>
              {t("rules")}
            </Link>
          </div>

        <div className="mt-8 mx-auto flex w-full max-w-6xl justify-between gap-4 md:mt-14 md:gap-8">
          <div className="flex flex-col text-left md:block">
            <p className="text-2xl font-bold tracking-[0.08em] text-white md:text-5xl">{t("start")}</p>
            <p className="text-2xl tracking-[0.08em] text-zinc-400 md:ml-14 md:text-5xl">{name(start)}</p>
          </div>

          <div className="flex flex-col-reverse text-right md:block [&>p]:origin-right">
            <p className="text-2xl tracking-[0.08em] text-zinc-400 md:mr-14 md:text-5xl">{name(target)}</p>
            <p className="text-2xl font-bold tracking-[0.08em] text-white md:text-5xl">{t("finish")}</p>
=======
        <div className="relative mx-auto flex min-h-screen w-full flex-col px-4 pt-16 pb-6 md:px-16 md:py-12">
          <div className="relative flex items-start justify-center">
            <div className="pointer-events-none whitespace-nowrap text-center text-4xl font-bold uppercase tracking-[0.22em] text-foreground md:text-7xl">
              {result === "won" ? "Победа" : "Поражение"}
            </div>
            <Link href={rulesHref} className={`absolute -top-12 right-0 md:top-auto ${topRightButtonClass}`}>
              Правила
            </Link>
          </div>

          <p className="mt-4 origin-center self-center text-center text-xl md:text-4xl tracking-[0.08em] text-zinc-400">{reason}</p>

        <div className="mt-8 mx-auto flex w-full max-w-6xl justify-between gap-4 md:mt-14 md:gap-8">
          <div className="text-left">
            <p className="text-3xl md:text-5xl font-bold tracking-[0.08em] text-white">Старт</p>
            <p className="text-2xl md:ml-14 md:text-5xl tracking-[0.08em] text-zinc-400">{start}</p>
          </div>

          <div className="text-right [&>p]:origin-right">
            <p className="text-2xl md:mr-14 md:text-5xl tracking-[0.08em] text-zinc-400">{target}</p>
            <p className="text-3xl md:text-5xl font-bold tracking-[0.08em] text-white">Финиш</p>
>>>>>>> origin/light

          </div>
        </div>

<<<<<<< HEAD
        <div className="mt-6 flex flex-1 flex-col items-center gap-6 pb-24 md:mt-10 md:gap-8">
=======
        <div className="mt-6 flex flex-1 flex-col items-center gap-4 md:mt-10 md:gap-8 md:pb-24">
>>>>>>> origin/light
          {path.length > 0 ? (
            <div className="flex w-full max-w-[min(72rem,110vh)] items-center justify-center overflow-hidden border border-foreground/20 bg-foreground/5">
              <SkyMap path={path} target={target} moveOwners={moveOwners} />
            </div>
          ) : (
<<<<<<< HEAD
            <div className="flex min-h-48 w-full max-w-6xl md:min-h-[28rem] items-center justify-center border border-foreground/20 bg-foreground/5">
              <p className="text-2xl tracking-[0.08em] text-zinc-500 md:text-5xl">{t("result.noImage")}</p>
=======
            <div className="flex min-h-48 md:min-h-[28rem] w-full max-w-6xl items-center justify-center border border-foreground/20 bg-foreground/5">
              <p className="text-2xl md:text-5xl tracking-[0.08em] text-zinc-500">Изображение маршрута недоступно</p>
>>>>>>> origin/light
            </div>
          )}

          <div className="w-full max-w-6xl">
<<<<<<< HEAD
            <p className="text-2xl tracking-[0.08em] text-zinc-400 md:text-4xl">
              {path.length > 0 ? path.map(name).join(" → ") : reason}
=======
            <p className="block transform-none text-xl md:text-4xl tracking-[0.08em] text-zinc-400">
              {path.join(" → ")}
>>>>>>> origin/light
            </p>
          </div>

        </div>
<<<<<<< HEAD
          <Link href="/menu" className={`absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 md:bottom-12 md:right-14 ${actionButtonClass}`}>
            {t("result.home")}
=======
          <Link href="/menu" className={`mt-6 self-end md:absolute md:bottom-12 md:right-14 md:mt-0 md:self-auto ${actionButtonClass}`}>
            В меню
>>>>>>> origin/light
          </Link>
        </div>
    </main>
  )
}

export default function ResultPage() {
  const { t } = useLang()
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-background flex items-center justify-center">
          <p className="text-2xl tracking-[0.08em] text-zinc-400 md:text-4xl">{t("loading")}</p>
        </main>
      }
    >
      <ResultContent />
    </Suspense>
  )
}


