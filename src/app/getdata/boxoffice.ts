import { BoxofficeResult } from "../interface/interface";

export const boxofficeRank = async (): Promise<BoxofficeResult> => {
  const today = new Date();
  const formattday = `${today.getFullYear()}${(today.getMonth() + 1)
    .toString()
    .padStart(2, "0")}${(today.getDate() - 1).toString().padStart(2, "0")}`;
  try {
    const res = await fetch(
      `https://www.kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=297449aaa313ceedc08e2b8613c8f8b4&targetDt=${formattday}&itemPerPage=10`
    );
    if (!res.ok) {
      throw new Error("Failed to fetch data");
    }
    const json = await res.json();
    const data = json.boxOfficeResult.dailyBoxOfficeList;
    const movieName = data.map((movie: any) => movie.movieNm);
    const firstName = movieName[0];

    return { movieName, firstName };
  } catch (error) {
    console.error("API 호출 에러 ", error);
    return { movieName: [], firstName: null };
  }
};
