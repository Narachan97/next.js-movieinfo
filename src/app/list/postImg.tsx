"use client";
import { useEffect, useState } from "react";
import { getMovieData } from "../getdata/tmdb";

export default function PostImg({ movieTitle }: { movieTitle: string }) {
  const [posturl, setPosturl] = useState<string>();
  const [videourl, setVideourl] = useState<string>();
  const [youtube, setYoutube] = useState<string>();

  useEffect(() => {
    const fetchPoster = async () => {
      if (!movieTitle) return;
      const movieData = await getMovieData(movieTitle);
      const firstResult = movieData.results[0];
      if (firstResult) {
        setVideourl(firstResult.id);
        setPosturl(`https://image.tmdb.org/t/p/w400${firstResult.poster_path}`);
      }
    };
    fetchPoster();
  }, [movieTitle]);

  useEffect(() => {
    const fetchVideo = async () => {
      if (!movieTitle && !videourl) return;
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${videourl}/videos?api_key=460b0a97023202f5144501426e8e44fc&language=ko-KR`
        );
        const json = await res.json();
        const video = json.results;
        const youtube = youtubeVideo(video);
        if (youtube) {
          setYoutube(youtube);
        }
      } catch (error) {
        console.error("API 호출 에러 ", error);
      }
    };
    fetchVideo();
  }, [videourl]);
  const youtubeVideo = (videos: any) => {
    if (!videos || videos.length === 0) return null;
    const youtubeVideo = videos.find(
      (video: any) => video.site === "YouTube" && video.type === "Trailer"
    );
    return youtubeVideo
      ? `https://www.youtube.com/watch?v=${youtubeVideo.key}`
      : null;
  };

  return (
    <div className="w-full px-0 max-h-screen ">
      {posturl ? (
        <div
          className="w-full bg-contain bg-center h-[70vh]"
          style={{
            backgroundImage: ` linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 40%),
      linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, transparent 20%),
            url(${posturl})`,
          }}
        >
          <h2 className="text-2xl font-bold text-white p-4">{movieTitle}</h2>

          {youtube ? (
            <div className="flex justify-center items-center p-4">
              <div className="relative w-full max-w-4xl aspect-video md:max-w-2xl lg:max-w-4xl">
                <iframe
                  src={youtube.replace("watch?v=", "embed/")}
                  title={`${movieTitle} Trailer`}
                  className="absolute top-0 left-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          ) : (
            <p className="text-center text-gray-300 p-4">로딩중..</p>
          )}
        </div>
      ) : (
        <p className="text-center text-gray-500">로딩 중...</p>
      )}
    </div>
  );
}
