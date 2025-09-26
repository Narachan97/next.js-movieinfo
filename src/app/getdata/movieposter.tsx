"use client";
import Image from "next/image";
import { useModal } from "../store/modalStore";

type Props = {
  movie: any; // 영화 객체 (id, title, poster_path 등)
  variant?: "poster" | "backdrop";
  width: number;
  height: number;
  className?: string;
  showModal?: boolean;
};

export default function MoviePoster({
  movie,
  width,
  height,
  className,
  showModal = true,
}: Props) {
  const { open } = useModal();

  const handleClick = () => {
    if (showModal) {
      open(movie); // 영화 객체 전체 넘김
    }
  };

  return (
    <Image
      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
      alt={movie.title ?? "영화 이미지"}
      width={width}
      height={height}
      className={`rounded-lg shadow-md cursor-pointer ${className ?? ""}`}
      onClick={handleClick}
    />
  );
}
