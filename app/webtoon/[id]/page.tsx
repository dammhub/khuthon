"use client";

import Link from "next/link";
import { useState } from "react";
import Header from "@/components/Header";

const webtoons = [
  {
    id: "4",
    title: "경희의 붉은 꿈",
    author: "경희",
    genre: "캠퍼스, 로맨스",
    image: "/khu.png",
    description:
      "경희대학교 캠퍼스를 배경으로, 같은 공간을 지나치던 두 사람이 서로의 꿈과 사랑을 발견해 가는 청춘 로맨스입니다.",
  },
];

const episodes = [
  "1화. 붉은 벽돌길에서",
  "2화. 중앙도서관의 우연",
  "3화. 축제 전야",
  "4화. 비 오는 청운관 앞",
  "5화. 같은 강의실, 다른 마음",
  "6화. 동아리방의 고백",
  "7화. 야경 아래의 약속",
  "8화. 사라진 학생증",
  "9화. 봄날의 대운동장",
  "10화. 경희의 붉은 꿈",
];

export default function WebtoonDetailPage() {
  const [comment, setComment] = useState("");
  const [supported, setSupported] = useState(false);

  const webtoon = webtoons[0];

  return (
    <main className="min-h-screen bg-[#fbfbfd] text-black">
      <Header />

      <section className="mx-auto max-w-6xl px-6 py-12">
        <Link href="/discover" className="font-bold text-[#117765]">
          ← 발견 페이지로
        </Link>

        <section className="mt-10 grid gap-10 rounded-[40px] bg-white p-8 shadow-xl md:grid-cols-[1.15fr_0.85fr] md:p-10">
          <div
            className="min-h-[320px] rounded-[32px] bg-cover bg-center shadow-lg md:min-h-[420px]"
            style={{ backgroundImage: `url('${webtoon.image}')` }}
          />

          <div className="flex flex-col justify-center">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-[#117765]">
              Campus Romance
            </p>

            <h1 className="mt-5 text-5xl font-black leading-tight tracking-[-0.05em] md:text-6xl">
              {webtoon.title}
            </h1>

            <p className="mt-5 text-2xl font-bold text-[#117765]">
              {webtoon.author} · {webtoon.genre}
            </p>

            <p className="mt-8 text-xl leading-9 text-black/60">
              {webtoon.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full bg-[#eef5f3] px-5 py-3 font-bold text-[#117765]">
                #캠퍼스로맨스
              </span>

              <span className="rounded-full bg-[#eef5f3] px-5 py-3 font-bold text-[#117765]">
                #경희대학교
              </span>

              <span className="rounded-full bg-[#eef5f3] px-5 py-3 font-bold text-[#117765]">
                #청춘성장
              </span>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <button className="rounded-2xl bg-[#117765] px-6 py-5 text-lg font-black text-white shadow-lg transition hover:scale-[1.02]">
                관심 등록
              </button>

              <button
                onClick={() => setSupported(true)}
                className="rounded-2xl bg-black px-6 py-5 text-lg font-black text-white shadow-lg transition hover:scale-[1.02]"
              >
                {supported ? "후원 완료" : "작가 후원하기"}
              </button>

              <button className="rounded-2xl border border-black/10 bg-white px-6 py-5 text-lg font-black shadow-sm transition hover:bg-[#f3f3f3]">
                공유하기
              </button>
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-10 md:grid-cols-[1fr_380px]">
          <div>
            <div className="mb-8 flex items-center justify-between border-b border-black/10 pb-5">
              <h2 className="text-4xl font-black">회차 목록</h2>

              <p className="font-bold text-black/40">총 10화</p>
            </div>

            <div className="space-y-6">
              {episodes.map((episode, index) => (
                <Link
                  key={episode}
                  href={index === 9 ? "/webtoon/4/episode/10" : "#"}
                  className="flex items-center gap-6 rounded-[28px] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-[#f5fbfa] hover:shadow-xl"
                >
                  <div
                    className="h-28 w-44 rounded-[20px] bg-cover bg-center"
                    style={{
                      backgroundImage: `url('${webtoon.image}')`,
                    }}
                  />

                  <div className="flex-1">
                    <h3 className="text-2xl font-black">{episode}</h3>

                    <p className="mt-3 text-base text-black/45">
                      2026.05.
                      {String(index + 1).padStart(2, "0")}
                    </p>
                  </div>

                  <div className="rounded-full bg-[#04364a] px-7 py-4 text-lg font-black text-white shadow-md">
                    보기
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <aside className="rounded-[32px] bg-white p-7 shadow-xl">
            <h2 className="text-3xl font-black">댓글 & 응원</h2>

            <p className="mt-3 text-sm leading-7 text-black/50">
              댓글은 단순 평가가 아니라 작가에게 직접 전달되는 응원으로
              기록됩니다.
            </p>

            <div className="mt-7 space-y-4">
              <Comment
                name="단지널사랑해"
                text="캠퍼스 분위기가 너무 예뻐요. 다음 화 기다릴게요!"
              />

              <Comment
                name="자몽스터"
                text="경희대 배경이라 더 몰입돼요. 축제 에피소드 기대됩니다."
              />

              <Comment
                name="그랑가에와데려왓논"
                text="청춘 로맨스 감성이 좋아서 계속 보고 싶어요."
              />
            </div>

            <div className="mt-7 rounded-3xl bg-[#f5f5f7] p-5">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="작가에게 응원 댓글을 남겨보세요."
                className="h-28 w-full resize-none bg-transparent text-lg outline-none"
              />

              <div className="mt-5 flex gap-3">
                <button className="flex-1 rounded-full bg-black py-4 font-black text-white">
                  댓글 남기기
                </button>

                <button
                  onClick={() => setSupported(true)}
                  className="flex-1 rounded-full bg-[#117765] py-4 font-black text-white"
                >
                  후원하기
                </button>
              </div>
            </div>
          </aside>
        </section>
      </section>
    </main>
  );
}

function Comment({ name, text }: { name: string; text: string }) {
  return (
    <div className="rounded-3xl bg-[#f5f5f7] p-5">
      <p className="font-black">{name}</p>

      <p className="mt-2 leading-7 text-black/60">{text}</p>
    </div>
  );
}