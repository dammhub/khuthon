"use client";

import Header from "@/components/Header";

export default function SubscribePage() {
  return (
    <main className="bg-[#fbfbfd] text-[#1d1d1f] pb-24">
      <Header />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-6 pt-32 pb-16 text-center">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.35em] text-[#117765]">
            Fair Webtoon Platform
          </p>

          <h1 className="mt-6 text-6xl font-black leading-tight tracking-[-0.06em] md:text-8xl">
            더 많은 작품을,
            <br />
            더 공정하게.
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-xl leading-9 text-black/55">
            페어툰은 독자에게는 새로운 취향을 발견하는 구독 경험을,
            작가에게는 더 공정한 수익 구조와 성장 인사이트를 제공합니다.
          </p>
        </div>
      </section>

      {/* For Readers */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2">
        <div>
          <p className="mb-5 text-sm font-black uppercase tracking-[0.35em] text-[#117765]">
            For Readers
          </p>

          <h2 className="text-6xl font-black leading-tight tracking-[-0.06em] md:text-7xl">
            독자에게,
            <br />
            취향을 넓히는
            <br />
            구독.
          </h2>
        </div>

        <div className="rounded-[48px] bg-white p-10 shadow-xl">
          <h3 className="text-3xl font-black">숨은 작품을 무제한으로.</h3>

          <p className="mt-6 text-xl leading-9 text-black/55">
            다양한 신인 작가와 숨은 작가의 작품을 월 구독으로 자유롭게
            감상할 수 있습니다.
          </p>

          <div className="mt-8 space-y-4 text-lg font-bold">
            <p>✓ 다양한 신인 웹툰 무제한 감상</p>
            <p>✓ AI 기반 취향 추천</p>
            <p>✓ 완독률과 저장률 중심 추천</p>
            <p>✓ 마음에 드는 작가 직접 후원</p>
          </div>
        </div>
      </section>

      {/* FAIRY INDEX */}
      <section className="mx-auto max-w-6xl px-6 py-32">
        <div className="text-center">
          <p className="text-7xl font-black tracking-[-0.08em] text-[#1d1d1f] md:text-[7rem]">
            FAIRY INDEX
          </p>

          <p className="mt-7 text-3xl font-medium tracking-[-0.04em] text-black/45 md:text-4xl">
            숫자가 아니라, 몰입을 봅니다.
          </p>
        </div>

        <div className="mx-auto mt-28 grid max-w-5xl border-t-[2px] border-black/15 md:grid-cols-3">
          <div className="border-b-[2px] border-black/15 px-8 py-10 text-center md:border-b-0 md:border-r-[2px]">
            <p className="text-sm font-black tracking-[0.3em] text-[#117765]">
              COMPLETE
            </p>

            <h3 className="mt-5 text-4xl font-black tracking-[-0.05em]">
              완독률
            </h3>

            <p className="mt-5 text-lg leading-8 text-black/50">
              끝까지 읽은 작품일수록 더 높은 가치를 부여합니다.
            </p>
          </div>

          <div className="border-b-[2px] border-black/15 px-8 py-10 text-center md:border-b-0 md:border-r-[2px]">
            <p className="text-sm font-black tracking-[0.3em] text-[#117765]">
              REVISIT
            </p>

            <h3 className="mt-5 text-4xl font-black tracking-[-0.05em]">
              재방문율
            </h3>

            <p className="mt-5 text-lg leading-8 text-black/50">
              독자가 다시 돌아오는 작품을 중요하게 분석합니다.
            </p>
          </div>

          <div className="px-8 py-10 text-center">
            <p className="text-sm font-black tracking-[0.3em] text-[#117765]">
              SAVE
            </p>

            <h3 className="mt-5 text-4xl font-black tracking-[-0.05em]">
              저장률
            </h3>

            <p className="mt-5 text-lg leading-8 text-black/50">
              오래 기억하고 싶은 작품을 추천에 반영합니다.
            </p>
          </div>
        </div>
      </section>

      {/* For Creators & Revenue */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2">
        <div className="order-2 rounded-[48px] bg-[#1d1d1f] p-10 text-white shadow-2xl md:order-1">
          <h3 className="text-3xl font-black">
            더 적게 떼고,
            <br />
            더 많이 돌려주는 구조.
          </h3>

          <p className="mt-6 text-xl leading-9 text-white/65">
            기존 플랫폼이 높은 수수료를 가져가는 구조와 달리, 페어툰은 약
            10% 수준의 최소 운영비만 남깁니다.
          </p>

          <div className="mt-8 space-y-6">
            <CompareBar
              label="기존 플랫폼 수수료"
              value="약 45%"
              width="45%"
              color="bg-[#ffcf5a]"
            />

            <CompareBar
              label="페어툰 운영 수수료"
              value="약 10%"
              width="10%"
              color="bg-[#9ee8d8]"
            />
          </div>
        </div>

        <div className="order-1 text-right md:order-2">
          <p className="mb-5 text-sm font-black uppercase tracking-[0.35em] text-[#117765]">
            For Creators
          </p>

          <h2 className="text-6xl font-black leading-tight tracking-[-0.06em] md:text-7xl">
            작가에게,
            <br />
            더 오래
            <br />
            버틸 수 있는
            <br />
            플랫폼.
          </h2>
        </div>
      </section>

      {/* Creator Insight */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2">
        <div>
          <p className="mb-5 text-sm font-black uppercase tracking-[0.35em] text-[#117765]">
            Creator Insight
          </p>

          <h2 className="text-6xl font-black leading-tight tracking-[-0.06em] md:text-7xl">
            감으로 쓰지 않고,
            <br />
            반응을 보고
            <br />
            성장합니다.
          </h2>
        </div>

        <div className="rounded-[48px] bg-white p-10 shadow-xl">
          <h3 className="text-3xl font-black">작품별 독자 반응 리포트.</h3>

          <p className="mt-6 text-xl leading-9 text-black/55">
            완독률, 재방문율, 저장률, 댓글 반응을 분석해 다음 회차 제작에
            필요한 힌트를 제공합니다.
          </p>

          <div className="mt-8 grid gap-4">
            <Insight title="완독률" desc="어느 회차를 끝까지 읽었는지 확인합니다." />
            <Insight title="재방문율" desc="다시 돌아온 독자의 비율을 보여줍니다." />
            <Insight
              title="댓글·후원 반응"
              desc="어떤 장면이 응원으로 이어졌는지 분석합니다."
            />
          </div>
        </div>
      </section>

      {/* Monthly Plan */}
      <section className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-6xl rounded-[56px] bg-[#1d1d1f] p-12 text-center text-white shadow-2xl">
          <p className="text-sm font-black uppercase tracking-[0.35em] text-[#9ee8d8]">
            Monthly Plan
          </p>

          <h2 className="mt-6 text-7xl font-black tracking-[-0.06em] md:text-8xl">
            ₩5,900
          </h2>

          <p className="mt-6 text-xl text-white/65">
            월 구독으로 다양한 신인 웹툰을 자유롭게 감상하세요.
          </p>

          <div className="mx-auto mt-10 grid max-w-3xl gap-4 text-left md:grid-cols-2">
            <PlanItem text="신인·숨은 작가 작품 무제한 감상" />
            <PlanItem text="AI 기반 페어리 추천" />
            <PlanItem text="작가 직접 후원 기능" />
            <PlanItem text="구독료 공정 배분 구조" />
          </div>

          <button className="mt-12 rounded-full bg-white px-10 py-4 text-lg font-black text-black transition-transform hover:scale-105">
            구독 시작하기
          </button>
        </div>
      </section>
    </main>
  );
}

function CompareBar({
  label,
  value,
  width,
  color,
}: {
  label: string;
  value: string;
  width: string;
  color: string;
}) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm font-black text-white">
        <span>{label}</span>
        <span>{value}</span>
      </div>

      <div className="h-5 rounded-full bg-white/20">
        <div className={`h-5 rounded-full ${color}`} style={{ width }} />
      </div>
    </div>
  );
}

function Insight({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-[24px] bg-[#f5f5f7] p-5">
      <p className="font-black text-[#117765]">{title}</p>
      <p className="mt-2 leading-7 text-black/55">{desc}</p>
    </div>
  );
}

function PlanItem({ text }: { text: string }) {
  return (
    <div className="rounded-2xl bg-white/10 p-5 font-bold text-white">
      ✓ {text}
    </div>
  );
}