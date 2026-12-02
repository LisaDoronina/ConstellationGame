"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import SkyMap from "./sky-map"
import { useLang } from "../i18n"
import { pageShell, cornerTopRight, cornerBottomRight, pageTitle, titleGap, Loading } from "../chrome"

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

      <div className={`${pageShell} relative min-h-dvh`}>
        <h1 className={pageTitle}>{result === "won" ? t("result.won") : t("result.lost")}</h1>
        <Link href={rulesHref} className={cornerTopRight}>
          {t("rules")}
        </Link>

        <p className="mt-4 origin-center self-center text-center text-xl md:text-4xl tracking-[0.08em] text-zinc-400">{reason}</p>

        <div className={`${titleGap} flex w-full justify-between gap-4 md:gap-8`}>
          <div className="flex flex-col gap-1 text-left">
            <p className="text-2xl md:text-5xl font-bold tracking-[0.08em] text-white">{t("start")}</p>
            <p className="text-2xl md:text-5xl tracking-[0.08em] text-zinc-300">{name(start)}</p>
          </div>
          <div className="flex flex-col gap-1 text-right [&>p]:origin-right">
            <p className="text-2xl md:text-5xl font-bold tracking-[0.08em] text-white">{t("finish")}</p>
            <p className="text-2xl md:text-5xl tracking-[0.08em] text-zinc-300">{name(target)}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-1 flex-col items-center gap-6 md:mt-10 md:gap-8">
          {path.length > 0 ? (
            <div className="flex w-full max-w-[min(72rem,110vh)] items-center justify-center overflow-hidden border border-foreground/20 bg-foreground/5">
              <SkyMap path={path} target={target} moveOwners={moveOwners} />
            </div>
          ) : (
            <div className="flex min-h-48 w-full max-w-6xl md:min-h-[28rem] items-center justify-center border border-foreground/20 bg-foreground/5">
              <p className="text-2xl tracking-[0.08em] text-zinc-500 md:text-5xl">{t("result.noImage")}</p>
            </div>
          )}

          <div className="w-full max-w-6xl">
            <p className="text-2xl tracking-[0.08em] text-zinc-400 md:text-4xl">
              {path.length > 0 ? path.map(name).join(" → ") : reason}
            </p>
          </div>
        </div>

        <Link href="/menu" className={`${cornerBottomRight} absolute`}>
          {t("result.home")}
        </Link>
      </div>
    </main>
  )
}

export default function ResultPage() {
  return (
    <Suspense fallback={<Loading />}>
      <ResultContent />
    </Suspense>
  )
}
