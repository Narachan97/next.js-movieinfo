"use client";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import { getMovieData } from "../getdata/tmdb";
import Image from "next/image";
import MoviePoster from "../getdata/movieposter";
import MovieModal from "../modal/modal";
type MovieRankListProps = {
  movieRank: string[]; // 영화 제목 배열이라고 가정
  name: string; // 리스트 이름
  delay: number;
};

export const MovieRankList = ({
  movieRank,
  name,
  delay,
}: MovieRankListProps) => {
  const [posterPath, setPosterPath] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      if (!movieRank) return;
      for (const title of movieRank) {
        await posterGet(title);
      }
    };
    fetchData();
  }, [movieRank]);

  const posterGet = async (movieTitle: string) => {
    if (!movieTitle) return;
    const movieData = await getMovieData(movieTitle);
    if (!movieData.results || movieData.results.length === 0) return null;
    const result = movieData.results[0];

    setPosterPath((prev) => {
      const unique = new Set(prev.map((m) => m.id));
      if (!unique.has(result.id)) {
        return [...prev, result];
      }
      return prev;
    });
  };

  return (
    <div className="pt-5 mx-auto text-center lg:text-left container pb-4 ">
      <h2 className="text-xl lg:text-2xl mt-5 text-white  mb-5 ">{name}</h2>

      {posterPath.length > 0 && (
        <Swiper
          modules={[Autoplay]}
          spaceBetween={16}
          breakpoints={{
            0: { slidesPerView: 2, spaceBetween: 8 }, // 작은 화면 → 자동 계산
            640: { slidesPerView: 2, spaceBetween: 12 }, // 640px 이상
            1024: { slidesPerView: 3, spaceBetween: 16 },
            1280: { slidesPerView: 5, spaceBetween: 20 },
          }}
          loop
          autoplay={{
            delay: delay,
            disableOnInteraction: false,
          }}
        >
          {posterPath.map((movie, idx) => (
            <SwiperSlide key={movie.id}>
              <div className="cursor-pointer  ml-5 w-[150px] md:w-[220px] lg:w-[250px] flex flex-col justify-center items-center ">
                <div className="flex justify-between  items-end ">
                  <span className="text-white ml-auto text-4xl lg:text-5xl font-bold  origin-bottom scale-y-[1.5]">
                    {idx + 1}
                  </span>
                  <MoviePoster
                    movie={movie}
                    width={200}
                    height={250}
                    className="aspect-[3/3] hover:scale-110 transform-scale duration-200"
                  />
                </div>
                <p className="mt-2 text-lg font-medium text-center text-blue-200 ">
                  {movie.title}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
      <div className="my-6 h-px bg-gradient-to-r from-white/15 via-white/5 to-transparent" />
      <div className="text-white text-left">
        <MovieModal></MovieModal>
      </div>
    </div>
  );
};
