const API_KEY = process.env.NEXT_PUBLIC_TMDBKey;
export default async function TmdbRank(value: string) {
  try {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/${value}?api_key=${API_KEY}&language=ko-KR&page=1`
    );
    const json = await res.json();
    if (json.results) {
      const data = json.results.map((movie: any) => movie.title);
      return data;
    }
  } catch (error) {
    console.error("API 호출 에러", error);
    return [];
  }
}

export async function getMovieData(movieTitle: string) {
  try {
    const res = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
        movieTitle
      )}&language=ko-KR`
    );

    const data = await res.json();
    const totalPages = data.total_pages;

    if (totalPages > 1) {
      // 2페이지 ~ totalPages 까지의 요청을 배열에 모음
      const requests = [];
      for (let i = 2; i <= totalPages; i++) {
        requests.push(
          fetch(
            `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
              movieTitle
            )}&language=ko-KR&page=${i}`
          ).then((res) => res.json()) // 응답 JSON으로 바로 변환
        );
      }
      const responses = await Promise.all(requests);

      // 모든 페이지의 results 병합
      responses.forEach((page) => {
        if (page.results) {
          data.results.push(...page.results);
        }
      });
    }
    return data;
  } catch (error) {
    console.error("영화 호출에러", error);
    return { page: 1, results: [], total_pages: 0, total_results: 0 };
  }
}
