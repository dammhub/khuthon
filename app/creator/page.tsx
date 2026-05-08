import Link from "next/link";
import Header from "@/components/Header";

const myWebtoons = [
  {
    title: "새벽 편의점",
    status: "연재중",
    episodes: 10,
    readers: "12,480",
    completeRate: 94,
    revisitRate: 78,
    saveRate: 64,
    support: "428,000원",
    comment: "10화에서 응원 댓글이 가장 많이 달렸어요.",
  },
  {
    title: "오늘도 미완성",
    status: "준비중",
    episodes: 3,
    readers: "4,120",
    completeRate: 87,
    revisitRate: 61,
    saveRate: 52,
    support: "96,000원",
    comment: "초반 이탈이 적어 연재 가능성이 높아요.",
  },
];

export default function CreatorPage() {
  return (
    <main className="min-h-screen bg-[#fbfbfd] text-[#1d1d1f]">
      <Header />

      <section className="mx-auto max-w-7xl px-8 py-16">
        <div className="text-center">
          <p className="text-sm font-black uppercase tracking-[0.4em] text-[#117765]">
            Creator Studio
          </p>

          <h1 className="mt-6 text-7xl font-black leading-tight tracking-[-0.06em]">
            내 작품이
            <br />
            어떻게 읽히는지.
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-xl leading-8 text-black/55">
            조회수보다 중요한 건 독자가 끝까지 읽고, 다시 돌아오고,
            응원으로 이어지는 순간입니다.
          </p>

          <button className="mt-10 rounded-full bg-[#1d1d1f] px-8 py-4 text-lg font-black text-white shadow-sm">
            새 작품 등록
          </button>
        </div>

        <section className="mt-20 grid gap-5 md:grid-cols-4">
          <StatCard title="이번 달 총 수익" value="₩524,000" desc="구독 + 후원" dark />
          <StatCard title="평균 완독률" value="91%" desc="끝까지 읽은 독자 비율" />
          <StatCard title="평균 재방문율" value="70%" desc="다시 돌아온 독자 비율" />
          <StatCard title="응원 댓글" value="128개" desc="작가에게 남긴 반응" />
        </section>

        <section className="mt-8 grid gap-8 md:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[44px] bg-white p-10 shadow-xl">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-[#117765]">
              My Webtoons
            </p>

            <h2 className="mt-4 text-5xl font-black tracking-[-0.04em]">
              작품별 독자 반응
            </h2>

            <div className="mt-10 space-y-6">
              {myWebtoons.map((toon) => (
                <div key={toon.title} className="rounded-[34px] bg-[#f5f5f7] p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="rounded-full bg-white px-4 py-2 text-xs font-black text-[#117765] shadow-sm">
                        {toon.status}
                      </span>

                      <h3 className="mt-4 text-3xl font-black text-[#1d1d1f]">
                        {toon.title}
                      </h3>

                      <p className="mt-2 text-sm font-medium text-black/55">
                        총 {toon.episodes}화 등록 · 독자 {toon.readers}명
                      </p>
                    </div>

                    <button className="rounded-full bg-white px-6 py-3 text-sm font-black text-black shadow-sm">
                      관리
                    </button>
                  </div>

                  <div className="mt-7 grid gap-4 md:grid-cols-3">
                    <ReactionCard label="완독률" value={`${toon.completeRate}%`} desc="끝까지 읽은 독자" />
                    <ReactionCard label="재방문율" value={`${toon.revisitRate}%`} desc="다시 돌아온 독자" />
                    <ReactionCard label="저장률" value={`${toon.saveRate}%`} desc="다음에 보려고 저장" />
                  </div>

                  <div className="mt-6 rounded-[24px] bg-white p-5">
                    <p className="text-sm font-black text-[#117765]">
                      작가 인사이트
                    </p>
                    <p className="mt-2 text-lg font-black text-[#1d1d1f]">
                      {toon.comment}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-8">
            <div className="rounded-[44px] bg-[#1d1d1f] p-10 text-white shadow-xl">
              <p className="text-sm font-black uppercase tracking-[0.25em] text-[#9ee8d8]">
                Revenue
              </p>

              <h2 className="mt-4 text-5xl font-black tracking-[-0.04em]">
                수익 요약
              </h2>

              <p className="mt-5 text-lg leading-8 text-white/65">
                후원과 구독 수익이 작가에게 어떻게 돌아가는지 확인합니다.
              </p>

              <div className="mt-10 space-y-6">
                <RevenueBar label="작가 정산" value="82%" width="82%" />
                <RevenueBar label="플랫폼 운영" value="12%" width="12%" />
                <RevenueBar label="신인 발굴 기금" value="6%" width="6%" />
              </div>
            </div>

            <div className="rounded-[44px] bg-white p-10 shadow-xl">
              <p className="text-sm font-black uppercase tracking-[0.25em] text-[#117765]">
                Creator Growth Report
              </p>

              <h2 className="mt-4 text-4xl font-black tracking-[-0.04em]">
                다음 회차를 위한
                <br />
                작가 리포트
              </h2>

              <p className="mt-5 text-lg leading-8 text-black/55">
                독자가 어디서 오래 머물렀는지, 어떤 반응이 후원으로 이어졌는지 분석해
                다음 회차 제작에 필요한 힌트를 제공합니다.
              </p>

              <div className="mt-8 rounded-[28px] bg-[#f5f5f7] p-6">
                <p className="text-sm font-black text-[#117765]">
                  이번 주 핵심 인사이트
                </p>

                <h3 className="mt-3 text-2xl font-black">
                  10화 후반부에서 댓글과 저장률이 가장 높았어요.
                </h3>

                <p className="mt-3 leading-7 text-black/55">
                  독자들은 조용한 위로 장면에 가장 오래 머물렀습니다.
                  다음 회차에서도 감정선이 천천히 쌓이는 장면을 유지해보세요.
                </p>
              </div>

              <div className="mt-5 grid gap-4">
                <ReportItem
                  title="이탈 구간"
                  desc="3화 초반 설명 장면에서 독자 이탈이 가장 많았습니다."
                />
                <ReportItem
                  title="반응이 좋았던 장면"
                  desc="주인공이 손님에게 따뜻한 컵라면을 건네는 장면에서 댓글이 증가했습니다."
                />
                <ReportItem
                  title="후원 전환 포인트"
                  desc="작가의 짧은 후기와 다음 화 예고를 본 독자의 후원 비율이 높았습니다."
                />
              </div>
            </div>
          </aside>
        </section>
      </section>
    </main>
  );
}

function StatCard({
  title,
  value,
  desc,
  dark,
}: {
  title: string;
  value: string;
  desc: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`rounded-[34px] p-7 shadow-lg ${
        dark ? "bg-[#1d1d1f] text-white" : "bg-white text-[#1d1d1f]"
      }`}
    >
      <p className={dark ? "text-sm font-black text-white/60" : "text-sm font-black text-black/55"}>
        {title}
      </p>
      <h2 className="mt-4 text-4xl font-black tracking-[-0.04em]">{value}</h2>
      <p className={dark ? "mt-3 text-sm font-medium text-white/60" : "mt-3 text-sm font-medium text-black/55"}>
        {desc}
      </p>
    </div>
  );
}

function ReactionCard({
  label,
  value,
  desc,
}: {
  label: string;
  value: string;
  desc: string;
}) {
  return (
    <div className="rounded-[24px] bg-white p-5 shadow-sm">
      <p className="text-sm font-black text-black/55">{label}</p>
      <p className="mt-2 text-3xl font-black text-[#1d1d1f]">{value}</p>
      <p className="mt-2 text-sm font-medium text-black/45">{desc}</p>
    </div>
  );
}

function RevenueBar({
  label,
  value,
  width,
}: {
  label: string;
  value: string;
  width: string;
}) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm font-black text-white">
        <span>{label}</span>
        <span>{value}</span>
      </div>

      <div className="h-3 rounded-full bg-white/15">
        <div className="h-3 rounded-full bg-[#9ee8d8]" style={{ width }} />
      </div>
    </div>
  );
}

function ReportItem({
  title,
  desc,
}: {
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-[24px] border border-black/5 bg-white p-5 shadow-sm">
      <p className="text-sm font-black text-[#117765]">{title}</p>
      <p className="mt-2 leading-7 text-black/60">{desc}</p>
    </div>
  );
}