import Image from "next/image";
import { getMovieData } from "../getdata/tmdb";
import MoviePoster from "../getdata/movieposter";
import MovieModal from "../modal/modal";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q: string }>;
}) {
  const { q } = await searchParams;
  const data = await getMovieData(encodeURIComponent(q));

  // API 결과가 없을 때 처리
  if (!data || !data.results || data.results.length === 0) {
    return (
      <div className="bg-black text-white h-full-screen min-h-[calc(100vh-64px)]">
        검색 결과가 없습니다.
      </div>
    );
  }

  // 여기에 이제 해당되는 영화 불러오기
  return (
    <div className="bg-black text-white min-h-[calc(100vh-64px)] max-h-full ">
      <div className=" container pl-3 lg:mx-auto grid gap-2 grid-cols-2 md:grid-cols-6">
        {data.results.map((movie: any) => (
          <div key={movie.id}>
            <div className="hover:scale-110 transition-all duration-300">
              <MoviePoster
                movie={movie}
                width={160}
                height={240}
                className="w-[160px] h-[240px]"
              />
            </div>
          </div>
        ))}
      </div>
      <MovieModal></MovieModal>
    </div>
  );
}
