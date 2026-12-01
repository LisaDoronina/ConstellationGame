"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import { useLang } from "../i18n"

const topRightButtonClass =
<<<<<<< HEAD
    "fixed top-5 right-5 z-50 origin-right text-right text-2xl md:top-12 md:right-16 uppercase tracking-[0.18em] text-zinc-300 transition-all duration-200 hover:text-white hover:scale-105 md:text-5xl"
=======
    "absolute top-4 right-4 md:top-12 md:right-16 z-50 origin-right text-right text-2xl uppercase tracking-[0.18em] text-zinc-300 transition-all duration-200 hover:text-white hover:scale-105 md:text-5xl"
>>>>>>> origin/light

function RulesContent() {
  const { t } = useLang()
  const searchParams = useSearchParams()
  const returnTo = searchParams.get("returnTo")
  // Only same-site paths: returnTo comes from the URL.
  const backHref = returnTo?.startsWith("/") && !/^\/[\/\\]/.test(returnTo) ? returnTo : "/menu"

  return (
      <main className="relative isolate min-h-dvh bg-background overflow-y-auto">
        <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH}/background_v3.jpg`}
            alt=""
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[#070b16]/65" />
<<<<<<< HEAD
        <div className="mx-auto flex w-full flex-col px-5 py-5 md:px-18 md:py-12">
          <div className="pointer-events-none mt-10 text-center whitespace-nowrap text-4xl font-bold uppercase tracking-[0.22em] text-foreground md:mt-0 md:text-7xl">
            {t("rules.title")}
=======
        <div className="mx-auto flex w-full flex-col px-4 pt-16 pb-6 md:px-18 md:py-12">
          <div className="pointer-events-none text-center whitespace-nowrap text-4xl font-bold uppercase tracking-[0.22em] text-foreground md:text-7xl">
            Правила
>>>>>>> origin/light
          </div>
          <Link
              href={backHref}
              className={topRightButtonClass}
          >
            {t("back")}
          </Link>


<<<<<<< HEAD
        <div className="mt-8 flex flex-1 flex-col gap-10 md:mt-14 md:ml-10 md:px-0 pb-20">
          <section>
            <h2 className="mb-5 text-3xl font-bold uppercase tracking-[0.18em] text-foreground md:whitespace-nowrap md:text-5xl">
              {t("rules.goal")}
            </h2>
            <div className="mb-8 h-px w-full bg-foreground/20" />
            <p className="max-w-5xl text-2xl tracking-[0.08em] text-zinc-400 md:text-4xl">
              {t("rules.goal.text")}
=======
        <div className="mt-8 flex flex-1 flex-col gap-8 md:mt-14 md:gap-10 md:ml-10 md:px-0 md:pb-20">
          <section>
            <h2 className="mb-5 text-3xl md:whitespace-nowrap md:text-5xl font-bold uppercase tracking-[0.18em] text-foreground">
              Цель игры
            </h2>
            <div className="mb-8 h-px w-full bg-foreground/20" />
            <p className="max-w-4xl text-xl md:text-4xl tracking-[0.08em] text-zinc-400">
              Дойти от начального созвездия до конечного, перемещаясь только по соседним созвездиям.
              Побеждает тот, кто первым достигает финиша.
>>>>>>> origin/light
            </p>
          </section>

          <section>
<<<<<<< HEAD
            <h2 className="mb-4 text-3xl font-bold uppercase tracking-[0.18em] text-foreground md:whitespace-nowrap md:text-5xl">
              {t("rules.flow")}
            </h2>
            <div className="mb-6 h-px w-full bg-foreground/20" />
            <p className="max-w-5xl text-2xl tracking-[0.08em] text-zinc-400 md:text-4xl">
              {t("rules.flow.text")}
=======
            <h2 className="mb-4 text-3xl md:whitespace-nowrap md:text-5xl font-bold uppercase tracking-[0.18em] text-foreground">
              Ход игры
            </h2>
            <div className="mb-6 h-px w-full bg-foreground/20" />
            <p className="max-w-4xl text-xl md:text-4xl tracking-[0.08em] text-zinc-400">
              Вы и ИИ по очереди называете созвездия. Ход должен вести в соседнее созвездие.
>>>>>>> origin/light
            </p>
          </section>

          <section>
<<<<<<< HEAD
            <h2 className="mb-4 text-3xl font-bold uppercase tracking-[0.18em] text-foreground md:whitespace-nowrap md:text-5xl">
              {t("rules.mistakes")}
            </h2>
            <div className="mb-6 h-px w-full bg-foreground/20" />
            <p className="max-w-5xl text-2xl tracking-[0.08em] text-zinc-400 md:text-4xl">
              {t("rules.mistakes.text")}
=======
            <h2 className="mb-4 text-3xl md:whitespace-nowrap md:text-5xl font-bold uppercase tracking-[0.18em] text-foreground">
              Ошибки
            </h2>
            <div className="mb-6 h-px w-full bg-foreground/20" />
            <p className="max-w-4xl text-xl md:text-4xl tracking-[0.08em] text-zinc-400">
              Неверный ход, уже использованное или несуществующее созвездие отнимает одну жизнь.
>>>>>>> origin/light
            </p>
          </section>

          <section>
<<<<<<< HEAD
            <h2 className="mb-4 text-3xl font-bold uppercase tracking-[0.18em] text-foreground md:whitespace-nowrap md:text-5xl">
              {t("rules.end")}
            </h2>
            <div className="mb-6 h-px w-full bg-foreground/20" />
            <p className="max-w-5xl text-2xl tracking-[0.08em] text-zinc-400 md:text-4xl">
              {t("rules.end.text")}
=======
            <h2 className="mb-4 text-3xl md:whitespace-nowrap md:text-5xl font-bold uppercase tracking-[0.18em] text-foreground">
              Победа и поражение
            </h2>
            <div className="mb-6 h-px w-full bg-foreground/20" />
            <p className="max-w-4xl text-xl md:text-4xl tracking-[0.08em] text-zinc-400">
              Игра завершается, когда кто-то достигает финишного созвездия, когда заканчиваются жизни
              или когда больше нет допустимых ходов.
>>>>>>> origin/light
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}

export default function RulesPage() {
  const { t } = useLang()
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-background flex items-center justify-center">
          <p className="text-4xl tracking-[0.08em] text-zinc-400">{t("loading")}</p>
        </main>
      }
    >
      <RulesContent />
    </Suspense>
  )
}



