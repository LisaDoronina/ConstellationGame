"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import { useLang } from "../i18n"
import { pageShell, cornerTopRight, pageTitle, titleGap, sectionHeading, divider, sectionGap, Loading } from "../chrome"

// Text lives in i18n.jsx under rules.<key> and rules.<key>.text.
const sections = ["goal", "flow", "mistakes", "end"]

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
      <div className={pageShell}>
        <h1 className={pageTitle}>{t("rules.title")}</h1>
        <Link href={backHref} className={cornerTopRight}>
          {t("back")}
        </Link>

        <div className={`flex flex-col ${titleGap} ${sectionGap}`}>
          {sections.map((key) => (
            <section key={key}>
              <h2 className={sectionHeading}>{t(`rules.${key}`)}</h2>
              <div className={divider} />
              <p className="max-w-5xl text-2xl md:text-4xl tracking-[0.08em] text-zinc-400">{t(`rules.${key}.text`)}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}

export default function RulesPage() {
  return (
    <Suspense fallback={<Loading />}>
      <RulesContent />
    </Suspense>
  )
}
