"use client";

import { useState } from "react";
import Header from "@/components/Header";

export default function LoginPage() {
  const [role, setRole] = useState<"creator" | "reader">("creator");

  const handleLogin = () => {
    localStorage.setItem("fairtoon-role", role);
    window.location.href = "/discover";
  };

  return (
    <main className="min-h-screen bg-[#fbfbfd] text-[#1d1d1f]">
      <Header />

      <section className="mx-auto flex min-h-[80vh] max-w-5xl items-center justify-center px-6">
        <div className="w-full max-w-xl rounded-[48px] bg-white p-10 shadow-2xl">
          <p className="text-sm font-black uppercase tracking-[0.35em] text-[#117765]">
            Login
          </p>

          <h1 className="mt-5 text-5xl font-black tracking-[-0.05em]">
            페어툰 시작하기
          </h1>

          {/* 역할 선택 */}
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {/* 작가 */}
            <button
              onClick={() => setRole("creator")}
              className={`rounded-[28px] p-6 text-left transition-all duration-300 ${
                role === "creator"
                  ? "bg-[#1d1d1f] text-white shadow-xl"
                  : "bg-[#f5f5f7] text-black hover:bg-[#ebebee]"
              }`}
            >
              <p
                className={`text-sm font-black ${
                  role === "creator"
                    ? "text-[#9ee8d8]"
                    : "text-[#117765]"
                }`}
              >
                Creator
              </p>

              <h2 className="mt-3 text-2xl font-black">
                작가
              </h2>

              <p
                className={`mt-2 text-sm leading-6 ${
                  role === "creator"
                    ? "text-white/60"
                    : "text-black/50"
                }`}
              >
                작품 수익과 독자 반응,
                페어리 인덱스를 확인합니다.
              </p>
            </button>

            {/* 독자 */}
            <button
              onClick={() => setRole("reader")}
              className={`rounded-[28px] p-6 text-left transition-all duration-300 ${
                role === "reader"
                  ? "bg-[#1d1d1f] text-white shadow-xl"
                  : "bg-[#f5f5f7] text-black hover:bg-[#ebebee]"
              }`}
            >
              <p
                className={`text-sm font-black ${
                  role === "reader"
                    ? "text-[#9ee8d8]"
                    : "text-[#117765]"
                }`}
              >
                Reader
              </p>

              <h2 className="mt-3 text-2xl font-black">
                독자
              </h2>

              <p
                className={`mt-2 text-sm leading-6 ${
                  role === "reader"
                    ? "text-white/60"
                    : "text-black/50"
                }`}
              >
                최근 본 웹툰과 저장한 작품,
                취향 기반 추천을 관리합니다.
              </p>
            </button>
          </div>

          {/* 입력창 */}
          <div className="mt-10 space-y-4">
            <input
              placeholder="아이디"
              className="w-full rounded-2xl bg-[#f5f5f7] px-5 py-4 text-lg outline-none transition focus:bg-[#efeff1]"
            />

            <input
              placeholder="비밀번호"
              type="password"
              className="w-full rounded-2xl bg-[#f5f5f7] px-5 py-4 text-lg outline-none transition focus:bg-[#efeff1]"
            />
          </div>

          {/* 로그인 버튼 */}
          <button
            onClick={handleLogin}
            className="mt-10 w-full rounded-full bg-[#117765] py-4 text-lg font-black text-white transition-all hover:scale-[1.01] hover:bg-[#0d5c4e]"
          >
            로그인하기
          </button>
        </div>
      </section>
    </main>
  );
}