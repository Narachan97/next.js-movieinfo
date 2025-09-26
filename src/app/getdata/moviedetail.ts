export async function MovieDetail(movieId: number) {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${movieId}?api_key=${process.env.NEXT_PUBLIC_TMDBKey}&language=ko-KR`
  );
  if (!res.ok) throw new Error("영화 정보를 불러올 수 없음");
  const data = await res.json();
  return data;
}

export async function MovieCredits(movieId: number) {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${process.env.NEXT_PUBLIC_TMDBKey}&language=ko-KR`
  );
  if (!res.ok) throw new Error("배우 정보를 불러올 수 없음");
  const data = await res.json();
  return data;
}
