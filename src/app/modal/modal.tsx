"use client";
import { useEffect, useState } from "react";
import { useModal } from "../store/modalStore";
import { MovieCredits, MovieDetail } from "../getdata/moviedetail";
import Image from "next/image";
import MoviePoster from "../getdata/movieposter";
import ActorProfile, { Actor, RatingBar } from "../getdata/actorProfile";

export default function MovieModal() {
  const { movieId, close } = useModal();
  const [detailData, setDetailData] = useState<any | null>();
  const [creditData, setCreditData] = useState<any | null>();
  const [story, setStroy] = useState<boolean>(false);

  useEffect(() => {
    if (!movieId) return;

    window.history.pushState({ modal: true }, "");
    const handlePopState = (e: PopStateEvent): void => {
      close();
    };
    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [movieId, close]);

  useEffect(() => {
    if (!movieId) return;
    MovieDetail(movieId.id).then(setDetailData).catch(console.error);
    MovieCredits(movieId.id).then(setCreditData).catch(console.error);
  }, [movieId]);
  if (!movieId) return null;

  return (
    <div
      className="fixed    flex items-center justify-center inset-0 z-50  backdrop-blur-sm rounded-2xl  "
      onClick={close}
    >
      <div
        className="container max-w-[600px] mx-auto w-[85%] h-[85vh] lg:w-[40%] lg:h-[80vh]  bg-black rounded-2xl overflow-hidden "
        onClick={(e) => e.stopPropagation()}
      >
        <header className="w-full lg:h-[25%] h-[20%] relative">
          {detailData && (
            <>
              <Image
                src={`https://image.tmdb.org/t/p/w780${
                  detailData.backdrop_path ?? detailData.poster_path
                }`}
                alt={detailData.title ?? "영화 이미지"}
                fill
                className="object-fill"
              />
              {/* X 버튼 */}
              <button
                onClick={close}
                className="absolute top-2 right-2 bg-black/60 text-white rounded-full px-2 py-1 hover:bg-black/80"
              >
                ✕
              </button>
            </>
          )}
        </header>
        <section className="flex pt-4 pl-2">
          <div className="relative">
            <MoviePoster
              movie={movieId}
              width={180}
              height={200}
              className="w-[120px] min-w-[120px] h-[150px] min-h-[150px] lg:h-[200px] lg:w-[180px] "
            ></MoviePoster>

            {detailData ? (
              <div className="pt-2">
                <RatingBar score={detailData.vote_average ?? 0} />
              </div>
            ) : (
              <div className="flex items-center justify-center h-20">
                <h2 className="text-gray-400">불러오는중...</h2>
              </div>
            )}
          </div>
          {detailData && (
            <div className="ml-4 mr-4 space-y-1 overflow-auto lg:overflow-clip">
              <h2 className="lg:text-lg text-sm  line-clamp-2">
                제목: {detailData.title}
                <span> | 원제 : {detailData.original_title}</span>
              </h2>
              <div className="flex flex-col lg:flex-row gap-2 lg:text-base text-xs">
                <span>상영시간 : {detailData.runtime}분 </span>
                <span className="hidden lg:inline">|</span>
                <span>개봉 년도 : {detailData.release_date}</span>
              </div>
              <div className="flex gap-2 whitespace-nowrap lg:text-base text-xs">
                장르:
                {detailData.genres.map((genre: any) => (
                  <span
                    key={genre.id}
                    className="px-0.5 py-0.5 text-xs  lg:px-1 lg:py-1 bg-gray-200 text-gray-800 lg:text-sm rounded"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>

              <div
                className={` cursor-pointer lg:text-base text-xs max-h-[100px] lg:max-h-[140px] ${
                  story ? "overflow-y-scroll" : "line-clamp-4"
                }`}
                onClick={() => setStroy(!story)}
              >
                줄거리 :
                {detailData.overview && detailData.overview.trim() !== ""
                  ? detailData.overview
                  : "등록된 줄거리가 없습니다."}
              </div>
            </div>
          )}
        </section>
        <div className="hidden lg:grid lg:grid-cols-5 gap-4 p-4">
          {creditData?.cast.slice(0, 5).map((actor: Actor) => (
            <ActorProfile key={actor.id} actor={actor}></ActorProfile>
          ))}
        </div>
        <div className=" grid grid-cols-3 gap-4 p-4 lg:hidden">
          {creditData?.cast.slice(0, 6).map((actor: Actor) => (
            <ActorProfile key={actor.id} actor={actor}></ActorProfile>
          ))}
        </div>
      </div>
    </div>
  );
}
