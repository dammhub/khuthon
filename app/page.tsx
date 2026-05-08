"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fbfbfd] text-[#1d1d1f]">
      <header className="fixed top-0 z-50 w-full border-b border-black/5 bg-white/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-black">페어툰</h1>

          <nav className="flex gap-6 text-sm font-medium text-black/60">
            <Link href="/subscribe">페어툰이란?</Link>
            <Link href="/discover">웹툰 발견하기</Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 pt-24 text-center">
        <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-[#0f6d5f]">
          Fair Webtoon Platform
        </p>

        <h2 className="max-w-5xl text-6xl font-black leading-tight tracking-[-0.05em] md:text-8xl">
          눌러봐,
          <br />
          어차피 무제한이니까.
        </h2>

        <p className="mt-8 max-w-2xl text-xl leading-8 text-black/55">
          페어툰은 인기순이 아니라 댓글 반응, 완독률, 취향을 기반으로
          숨겨진 신인 작가의 웹툰을 발견하는 공정무역 플랫폼입니다.
        </p>

        {/* 버튼 영역 */}
        <div className="mt-12 flex flex-col sm:flex-row gap-5">
          <Link
            href="/subscribe"
            className="flex items-center justify-center rounded-full bg-[#1d1d1f] px-10 py-5 text-xl font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl md:px-12 md:py-6 md:text-2xl"
          >
            페어툰이란?
          </Link>

          <Link
            href="/discover"
            className="flex items-center justify-center rounded-full border border-black/5 bg-white px-10 py-5 text-xl font-bold text-[#1d1d1f] shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl md:px-12 md:py-6 md:text-2xl"
          >
            웹툰 발견하기
          </Link>
        </div>

        {/* 하단 문구 영역 - 크기 축소 및 위치 조정 */}
        <div className="mt-16 text-center"> {/* mt-24에서 mt-16으로 줄여 위로 올림 */}
          <p className="text-2xl font-black leading-tight tracking-[-0.04em] text-[#1d1d1f] md:text-3xl"> {/* 폰트 줄임 */}
            메이저 되기 전에 발견하세요,
          </p>

          <p className="mt-3 text-xl font-bold leading-tight tracking-[-0.04em] text-[#86868b] md:text-2xl"> {/* 폰트 줄임, 간격 줄임 */}
            이 모든 게 단돈 5,900원
          </p>
        </div>
      </section>
    </main>
  );
}