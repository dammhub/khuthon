"use client";

import { useMemo, useState } from "react";
import { calculateFairyIndex } from "@/lib/fairy";
import Header from "@/components/Header";

const moods = ["찌통주의", "혐관맛집", "새벽감성", "과몰입주의"];
const bannerMetrics = ["재방문율", "완독률", "저장률"];

export default function DiscoverPage() {
  const [selectedMood, setSelectedMood] = useState("과몰입주의");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubscribeModalOpen, setIsSubscribeModalOpen] = useState(false);
  const [isViewerModalOpen, setIsViewerModalOpen] = useState(false);
  const [pendingToon, setPendingToon] = useState<any>(null);
  const [viewerToon, setViewerToon] = useState<any>(null);
  const [supported, setSupported] = useState<number[]>([]);

  const [webtoons, setWebtoons] = useState([
    {
      id: 1,
      title: "새벽 편의점",
      tags: ["새벽감성", "찌통주의"],
      genre: "드라마, 일상",
      image: "/convi.png",
      progress: 42,
      reopenRate: 66,
      completeRate: 61,
      saveRate: 58,
      supporters: 127,
    },
    {
      id: 2,
      title: "우주 먼지 클럽",
      tags: ["과몰입주의", "혐관맛집"],
      genre: "판타지, 로맨스",
      image: "/uju.png",
      progress: 28,
      reopenRate: 65,
      completeRate: 63,
      saveRate: 61,
      supporters: 84,
    },
    {
      id: 3,
      title: "한 걸음의 거리",
      tags: ["찌통주의"],
      genre: "로맨스, 학원",
      image: "/han.png",
      progress: 63,
      reopenRate: 64,
      completeRate: 62,
      saveRate: 60,
      supporters: 31,
    },
    {
      id: 4,
      title: "경희의 붉은 꿈",
      tags: ["새벽감성", "과몰입주의"],
      genre: "캠퍼스, 로맨스",
      image: "/khu.png",
      progress: 35,
      reopenRate: 72,
      completeRate: 68,
      saveRate: 64,
      supporters: 58,
    },
    {
      id: 5,
      title: "해커톤데이",
      tags: ["과몰입주의", "새벽감성"],
      genre: "청춘, 성장",
      image: "/hack.png",
      progress: 24,
      reopenRate: 69,
      completeRate: 71,
      saveRate: 67,
      supporters: 42,
    },
    {
      id: 6,
      title: "보이즈판타지",
      tags: ["혐관맛집", "과몰입주의"],
      genre: "판타지, 로맨스",
      image: "/boyz.png",
      progress: 51,
      reopenRate: 70,
      completeRate: 66,
      saveRate: 73,
      supporters: 96,
    },
  ]);

  const randomMetric = useMemo(() => {
    return bannerMetrics[Math.floor(Math.random() * bannerMetrics.length)];
  }, []);

  const sortedWebtoons = useMemo(() => {
    return [...webtoons].sort(
      (a, b) =>
        calculateFairyIndex(b, selectedMood) -
        calculateFairyIndex(a, selectedMood)
    );
  }, [webtoons, selectedMood]);

  const topWebtoons = useMemo(() => sortedWebtoons.slice(0, 3), [sortedWebtoons]);

  const bannerToon = useMemo(() => {
    const restWebtoons = sortedWebtoons.slice(3);
    return restWebtoons[Math.floor(Math.random() * restWebtoons.length)];
  }, [sortedWebtoons]);

  const handleVisit = (id: number) => {
    setWebtoons((prev) =>
      prev.map((toon) =>
        toon.id === id
          ? { ...toon, reopenRate: Math.min(toon.reopenRate + 15, 100) }
          : toon
      )
    );
  };

  // 💡 핵심 수정 포인트: 어떤 웹툰이든 구독 상태가 아니면 무조건 모달을 띄웁니다.
  const handleWebtoonClick = (toon: any) => {
    if (!isSubscribed) {
      setPendingToon(toon);
      setIsSubscribeModalOpen(true);
      return;
    }

    handleVisit(toon.id);
    setViewerToon(toon);
    setIsViewerModalOpen(true);
  };

  const startFreeTrial = () => {
    setIsSubscribed(true);
    setIsSubscribeModalOpen(false);

    if (pendingToon) {
      handleVisit(pendingToon.id);
      setViewerToon(pendingToon);
      setIsViewerModalOpen(true);
    }
  };

  const getRecommendationReasons = (toon: any, selectedMood: string) => {
    const reasons = [];

    if (toon.tags.includes(selectedMood)) reasons.push("현재 취향과 잘 맞아요");
    if (toon.reopenRate >= 70) reasons.push("재방문율이 높은 작품이에요");
    if (toon.saveRate >= 60) reasons.push("저장률이 높은 작품이에요");
    if (toon.completeRate >= 60) reasons.push("완독률이 높은 작품이에요");
    if (toon.progress <= 45) reasons.push("지금 발견하기 좋은 성장 초기 작품이에요");

    const fallbackReasons = [
      "최근 반응이 좋아지고 있어요",
      "조용히 팬이 늘고 있는 작품이에요",
      "숨은 명작으로 떠오르는 중이에요",
    ];

    while (reasons.length < 3) {
      reasons.push(fallbackReasons[reasons.length % fallbackReasons.length]);
    }

    return reasons.slice(0, 3);
  };

  const handleSupport = (id: number) => {
    if (supported.includes(id)) return;

    setSupported([...supported, id]);

    setWebtoons((prev) =>
      prev.map((toon) =>
        toon.id === id
          ? {
              ...toon,
              supporters: toon.supporters + 1,
              progress: Math.min(toon.progress + 3, 100),
            }
          : toon
      )
    );
  };

  return (
    <>
      <main className="min-h-screen bg-[#fbfbfd] pb-20 text-[#1d1d1f]">
        <Header />

        <section className="mx-auto max-w-7xl px-6 md:px-8 py-12 md:py-16">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-[#1d1d1f]">
            페어리지수 기반 추천
          </h1>

          <p className="mt-5 text-xl md:text-2xl font-medium text-[#86868b]">
            조회수 대신, 끝까지 읽은 사람들의 반응을 보여드립니다.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            {moods.map((mood) => (
              <button
                key={mood}
                onClick={() => setSelectedMood(mood)}
                className={`rounded-full border px-7 py-3 text-lg font-semibold transition-all ${
                  selectedMood === mood
                    ? "border-[#1d1d1f] bg-[#1d1d1f] text-white"
                    : "border-[#d2d2d7] bg-white text-[#1d1d1f] hover:bg-[#f5f5f7]"
                }`}
              >
                #{mood}
              </button>
            ))}
          </div>

          {/* 첫 번째 배너 (TOP 3) */}
          <section className="relative mt-14 rounded-[40px] bg-[#e5e5ea] px-8 py-12 md:p-16 shadow-inner">
            <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between text-[#1d1d1f]">
              <div>
                <p className="text-sm font-bold tracking-widest text-[#86868b]">
                  FAIRY INDEX TOP 3
                </p>
                <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-[#1d1d1f]">
                  지금 당신 취향의 추천작
                </h2>
              </div>

              <div className="hidden rounded-full bg-white/80 backdrop-blur-md px-6 py-3 text-sm font-bold text-[#1d1d1f] shadow-sm md:block">
                {isSubscribed ? "PREMIUM OPEN" : "PREMIUM LOCKED"}
              </div>
            </div>

            <div className="grid gap-10 md:grid-cols-3">
              {topWebtoons.map((toon, index) => (
                <div
                  key={toon.id}
                  onClick={() => handleWebtoonClick(toon)}
                  className="group cursor-pointer overflow-hidden rounded-[32px] bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="flex items-center justify-between px-6 py-5">
                    <p className="text-sm font-bold text-[#1d1d1f]">
                      #{index + 1} 추천작
                    </p>
                    <p className="text-sm font-bold text-[#86868b]">
                      FI {Math.floor(calculateFairyIndex(toon, selectedMood))}
                    </p>
                  </div>

                  <div className="relative h-56 overflow-hidden bg-[#f5f5f7]">
                    <img
                      src={toon.image}
                      alt={toon.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute left-5 top-5 rounded-lg bg-[#0071e3] px-3 py-1.5 text-xs font-bold tracking-wide text-white shadow-md">
                      {isSubscribed ? "OPEN" : "PREMIUM"}
                    </div>
                  </div>

                  <div className="px-6 py-6">
                    <h2 className="text-2xl font-bold tracking-tight text-[#1d1d1f]">
                      {toon.title}
                    </h2>
                    <p className="mt-2 text-md font-medium text-[#86868b]">
                      {toon.genre}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {toon.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#f5f5f7] px-3 py-1 text-xs font-bold text-[#1d1d1f]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center gap-3">
                      <div className="h-1.5 flex-1 rounded-full bg-[#e5e5ea]">
                        <div
                          className="h-1.5 rounded-full bg-[#1d1d1f]"
                          style={{ width: `${toon.progress}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold text-[#86868b]">
                        {toon.progress}%
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 px-6 pb-6 text-center">
                    <div className="rounded-2xl bg-[#f5f5f7] p-3">
                      <p className="text-[11px] font-bold text-[#86868b]">재방문</p>
                      <p className="mt-1 text-lg font-bold text-[#1d1d1f]">
                        {toon.reopenRate}%
                      </p>
                    </div>
                    <div className="rounded-2xl bg-[#f5f5f7] p-3">
                      <p className="text-[11px] font-bold text-[#86868b]">완독</p>
                      <p className="mt-1 text-lg font-bold text-[#1d1d1f]">
                        {toon.completeRate}%
                      </p>
                    </div>
                    <div className="rounded-2xl bg-[#f5f5f7] p-3">
                      <p className="text-[11px] font-bold text-[#86868b]">저장</p>
                      <p className="mt-1 text-lg font-bold text-[#1d1d1f]">
                        {toon.saveRate}%
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <div className="rounded-2xl bg-[#fbfbfd] p-5 border border-[#e5e5ea]">
                      <p className="text-xs font-bold tracking-wide text-[#1d1d1f]">
                        추천 이유
                      </p>
                      <div className="mt-3 space-y-2 text-sm font-medium text-[#86868b]">
                        {getRecommendationReasons(toon, selectedMood).map(
                          (reason) => (
                            <p key={reason}>• {reason}</p>
                          )
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-8">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSupport(toon.id);
                      }}
                      className={`w-full rounded-2xl px-5 py-4 text-base font-bold transition-all ${
                        supported.includes(toon.id)
                          ? "bg-[#0071e3] text-white shadow-md"
                          : "bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e5e5ea]"
                      }`}
                    >
                      {supported.includes(toon.id)
                        ? `『${toon.title}』 함께 성장 중`
                        : `『${toon.title}』 응원하기`}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 두 번째 배너 */}
          {bannerToon && (
            <section className="mt-16 overflow-hidden rounded-[40px] bg-[#1d1d1f] shadow-xl">
              <div className="grid md:grid-cols-[1.2fr_0.8fr]">
                <div className="px-10 py-12 md:p-16 text-white flex flex-col justify-center">
                  <p className="text-sm font-bold tracking-widest text-[#86868b]">
                    FAIRTOON TREND
                  </p>

                  <h2 className="mt-4 text-4xl md:text-5xl font-bold leading-tight tracking-tight text-white">
                    여기서 요즘 <br className="hidden md:block" />
                    <span className="text-[#0071e3]">{randomMetric}</span>이 늘어나는 웹툰!
                  </h2>

                  <p className="mt-6 text-3xl font-bold text-white">
                    『{bannerToon.title}』
                  </p>

                  <p className="mt-2 text-lg font-medium text-[#a1a1a6]">
                    {bannerToon.genre}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {bannerToon.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#333336] px-4 py-2 text-sm font-bold text-white shadow-sm"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => handleWebtoonClick(bannerToon)}
                    className="mt-10 self-start rounded-full bg-white px-8 py-4 text-lg font-bold text-[#1d1d1f] transition-all hover:bg-[#f5f5f7] hover:scale-105"
                  >
                    작품 먼저 발견하기
                  </button>
                </div>

                <div
                  className="min-h-[320px] md:min-h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url('${bannerToon.image}')`,
                  }}
                />
              </div>
            </section>
          )}
        </section>
      </main>

      {/* 구독 모달 */}
      {isSubscribeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-md">
          <div className="w-full max-w-sm overflow-hidden rounded-[32px] bg-white p-8 text-center shadow-2xl">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#0071e3] text-3xl shadow-lg">
              🎁
            </div>

            <h3 className="text-2xl font-bold tracking-tight text-[#1d1d1f]">
              일주일 무료 체험
            </h3>

            <p className="mt-3 text-[#86868b]">
              지금 구독을 시작하시면
              <br />
              <strong className="text-[#0071e3]">첫 7일간 모든 작품이 무료!</strong>
            </p>

            {pendingToon && (
              <p className="mt-4 text-sm font-bold text-[#1d1d1f]">
                『{pendingToon.title}』 바로 감상 가능
              </p>
            )}

            <div className="mt-8 flex flex-col gap-3">
              <button
                onClick={startFreeTrial}
                className="rounded-2xl bg-[#0071e3] py-4 text-lg font-bold text-white transition-all hover:bg-[#005bb5]"
              >
                무료로 시작하기
              </button>

              <button
                onClick={() => setIsSubscribeModalOpen(false)}
                className="rounded-2xl py-3 font-bold text-[#86868b] transition-all hover:text-[#1d1d1f] hover:bg-[#f5f5f7]"
              >
                나중에 하기
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 뷰어 모달 */}
      {isViewerModalOpen && viewerToon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-md">
          <div className="w-full max-w-sm overflow-hidden rounded-[32px] bg-white p-8 text-center shadow-2xl">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#1d1d1f] text-sm font-bold tracking-wide text-white">
              OPEN
            </div>

            <h3 className="text-2xl font-bold tracking-tight text-[#1d1d1f]">
              『{viewerToon.title}』
            </h3>

            <p className="mt-3 text-[#86868b]">뷰어로 이동합니다.</p>

            <button
              onClick={() => {
                 if (viewerToon?.id === 4) {
                 window.location.href = "/webtoon/4";
                return;
                    }

                  setIsViewerModalOpen(false);
                    }}
              className="mt-8 w-full rounded-2xl bg-[#1d1d1f] py-4 text-lg font-bold text-white transition-all hover:bg-[#333336]"
            >
              확인
            </button>
          </div>
        </div>
      )}
    </>
  );
}