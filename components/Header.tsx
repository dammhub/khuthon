"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const [role, setRole] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    setRole(localStorage.getItem("fairtoon-role"));
  }, [pathname]);

  const logout = () => {
    localStorage.removeItem("fairtoon-role");
    setRole(null);
    window.location.href = "/discover";
  };

  const isMyPage =
    pathname === "/reader" || pathname === "/creator";

  return (
    <header className="border-b border-black/10 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
        {/* 로고 */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-3xl font-black tracking-[-0.04em] text-[#04364a]"
          >
            FAIRTOON
          </Link>

          <span className="hidden text-sm font-medium text-black/60 md:block">
            신인 작가와 함께 성장하는 공정무역 웹툰 플랫폼
          </span>
        </div>

        {/* 오른쪽 메뉴 */}
        <div className="flex items-center gap-12">
          <nav className="hidden items-center gap-12 text-lg font-bold md:flex">
            <Link
              href="/"
              className="transition hover:text-[#117765]"
            >
              홈
            </Link>

            <Link
              href="/discover"
              className="transition hover:text-[#117765]"
            >
              발견
            </Link>

            <Link
              href="/subscribe"
              className="transition hover:text-[#117765]"
            >
              구독
            </Link>

            {isMyPage && role ? (
              <button
                onClick={logout}
                className="transition hover:text-[#117765]"
              >
                로그아웃
              </button>
            ) : role === "reader" ? (
              <Link
                href="/reader"
                className="transition hover:text-[#117765]"
              >
                독자페이지
              </Link>
            ) : role === "creator" ? (
              <Link
                href="/creator"
                className="transition hover:text-[#117765]"
              >
                작가페이지
              </Link>
            ) : (
              <Link
                href="/login"
                className="transition hover:text-[#117765]"
              >
                로그인
              </Link>
            )}

            {/* 클로버 */}
            <span className="text-3xl text-[#117765]">
              ♧
            </span>
          </nav>
        </div>
      </div>
    </header>
  );
}