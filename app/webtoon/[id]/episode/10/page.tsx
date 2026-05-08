"use client";

import Link from "next/link";
import { useState } from "react";

export default function Episode10Page() {
  const [comment, setComment] = useState("");
  const [supported, setSupported] = useState(false);

  const [comments, setComments] = useState([
    "마지막 장면 진짜 영화 같았어요.",
    "캠퍼스 분위기 때문에 더 몰입돼요.",
    "경희의 붉은 꿈 제목이랑 엔딩 연출이 너무 잘 어울림...",
  ]);

  const addComment = () => {
    if (comment.trim() === "") return;

    setComments([comment, ...comments]);
    setComment("");
  };

  return (
    <main className="min-h-screen bg-[#111] text-white">
      {/* 상단 헤더 */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4">
          <Link
            href="/webtoon/4"
            className="text-sm font-bold text-white/70 transition hover:text-white"
          >
            ← 작품 상세
          </Link>

          <div className="text-center">
            <p className="text-sm text-white/40">
              경희의 붉은 꿈
            </p>

            <h1 className="text-lg font-black">
              10화. 경희의 붉은 꿈
            </h1>
          </div>

          <button
            onClick={() => setSupported(true)}
            className="rounded-full bg-[#117765] px-5 py-2 text-sm font-black text-white transition hover:bg-[#0d5c4e]"
          >
            {supported ? "후원 완료" : "후원하기"}
          </button>
        </div>
      </header>

      {/* 웹툰 뷰어 */}
      <section className="flex justify-center bg-[#111] px-5 py-10">
        <div className="overflow-hidden rounded-[28px] bg-white shadow-2xl">
          <img
            src="/toon.jpg"
            alt="경희의 붉은 꿈 10화"
            className="block w-[420px] max-w-none md:w-[520px]"
          />
        </div>
      </section>

      {/* 댓글 */}
      <section className="mx-auto max-w-4xl px-5 py-12">
        <div className="rounded-[32px] bg-white p-8 text-black shadow-xl">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-black">
                댓글 & 응원
              </h2>

              <p className="mt-2 text-black/50">
                댓글은 작가에게 전달되는 응원으로 기록됩니다.
              </p>
            </div>

            <button
              onClick={() => setSupported(true)}
              className="rounded-full bg-[#117765] px-6 py-3 font-black text-white transition hover:bg-[#0d5c4e]"
            >
              {supported ? "후원 완료" : "작가 후원하기"}
            </button>
          </div>

          {/* 댓글 입력 */}
          <div className="mt-8 rounded-3xl bg-[#f5f5f7] p-5">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="작가에게 응원 댓글을 남겨보세요."
              className="h-28 w-full resize-none bg-transparent text-lg outline-none"
            />

            <div className="mt-4 flex gap-3">
              <button
                onClick={addComment}
                className="flex-1 rounded-full bg-black py-4 font-black text-white transition hover:bg-[#222]"
              >
                댓글 남기기
              </button>

              <button
                onClick={() => setSupported(true)}
                className="flex-1 rounded-full bg-[#117765] py-4 font-black text-white transition hover:bg-[#0d5c4e]"
              >
                후원하기
              </button>
            </div>
          </div>

          {/* 댓글 목록 */}
          <div className="mt-8 space-y-4">
            {comments.map((item, index) => (
              <div
                key={index}
                className="rounded-3xl bg-[#f5f5f7] p-5"
              >
                <p className="font-black">
                  독자 {index + 1}
                </p>

                <p className="mt-2 leading-7 text-black/60">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}