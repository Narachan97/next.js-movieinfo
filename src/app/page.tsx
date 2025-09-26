import { Metadata } from "next";
import { boxofficeRank } from "./getdata/boxoffice";
import TmdbRank from "./getdata/tmdb";
import PostImg from "./list/postImg";
import { MovieRankList } from "./list/rankList";
export const metadata: Metadata = {
  title: "cinema village",
  description: " 영화 순위 사이트",
  openGraph: {
    title: "cinema village",
    description: " 영화 순위 사이트",
  },
};

export default async function Home() {
  const { movieName, firstName } = await boxofficeRank();
  const topRank = await TmdbRank("top_rated");
  const popularRank = await TmdbRank("popular");

  return (
    <div className="bg-black">
      {firstName ? <PostImg movieTitle={firstName} /> : <p>데이터 없음</p>}
      <div id="Boxoffice">
        <MovieRankList
          movieRank={movieName}
          name={"국내 영화 순위"}
          delay={7000}
        ></MovieRankList>
      </div>
      <div id="Popluar">
        <MovieRankList
          movieRank={popularRank}
          name={"TMDB 인기 순위"}
          delay={12000}
        ></MovieRankList>
      </div>
      <div id="TopRank">
        <MovieRankList
          movieRank={topRank}
          name={"TMDB 역대 순위"}
          delay={30000}
        ></MovieRankList>
      </div>
    </div>
  );
}
