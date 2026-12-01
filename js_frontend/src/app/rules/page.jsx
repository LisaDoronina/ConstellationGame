"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import { useLang } from "../i18n"

const topRightButtonClass =
    "fixed top-5 right-5 z-50 origin-right text-right text-2xl md:top-12 md:right-16 uppercase tracking-[0.18em] text-zinc-300 transition-all duration-200 hover:text-white hover:scale-105 md:text-5xl"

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
        <div className="mx-auto flex w-full flex-col px-5 py-5 md:px-18 md:py-12">
          <div className="pointer-events-none mt-10 text-center whitespace-nowrap text-4xl font-bold uppercase tracking-[0.22em] text-foreground md:mt-0 md:text-7xl">
            {t("rules.title")}
          </div>
          <Link
              href={backHref}
              className={topRightButtonClass}
          >
            {t("back")}
          </Link>


        <div className="mt-8 flex flex-1 flex-col gap-10 md:mt-14 md:ml-10 md:px-0 pb-20">
          <section>
            <h2 className="mb-5 text-3xl font-bold uppercase tracking-[0.18em] text-foreground md:whitespace-nowrap md:text-5xl">
              {t("rules.goal")}
            </h2>
            <div className="mb-8 h-px w-full bg-foreground/20" />
            <p className="max-w-5xl text-2xl tracking-[0.08em] text-zinc-400 md:text-4xl">
              {t("rules.goal.text")}
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-3xl font-bold uppercase tracking-[0.18em] text-foreground md:whitespace-nowrap md:text-5xl">
              {t("rules.flow")}
            </h2>
            <div className="mb-6 h-px w-full bg-foreground/20" />
            <p className="max-w-5xl text-2xl tracking-[0.08em] text-zinc-400 md:text-4xl">
              {t("rules.flow.text")}
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-3xl font-bold uppercase tracking-[0.18em] text-foreground md:whitespace-nowrap md:text-5xl">
              {t("rules.mistakes")}
            </h2>
            <div className="mb-6 h-px w-full bg-foreground/20" />
            <p className="max-w-5xl text-2xl tracking-[0.08em] text-zinc-400 md:text-4xl">
              {t("rules.mistakes.text")}
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-3xl font-bold uppercase tracking-[0.18em] text-foreground md:whitespace-nowrap md:text-5xl">
              {t("rules.end")}
            </h2>
            <div className="mb-6 h-px w-full bg-foreground/20" />
            <p className="max-w-5xl text-2xl tracking-[0.08em] text-zinc-400 md:text-4xl">
              {t("rules.end.text")}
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



