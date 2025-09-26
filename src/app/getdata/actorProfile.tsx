import Image from "next/image";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export type Actor = {
  id: number;
  name: string;
  original_name: string;
  character: string;
  profile_path: string | null;
};

export default function ActorProfile({ actor }: { actor: Actor }) {
  return (
    <div>
      {actor.profile_path ? (
        <div className="flex flex-col items-center text-center">
          <Image
            key={actor.id}
            width={70}
            height={50}
            src={`https://image.tmdb.org/t/p/w500${actor.profile_path}`}
            alt={actor.name}
            className="mb-1 lg:w-[70px] w-[50px] rounded-md"
          />
          <p className="text-xs lg:text-sm lg:line-clamp-2">
            이름:{actor.name}
          </p>
          <p className="text-xs lg:text-sm ">배역:{actor.character}</p>
        </div>
      ) : (
        <div>
          <p>이미지가 준비되지 않았습니다.</p>
          <p>{actor.name}</p>
        </div>
      )}
    </div>
  );
}

type RatingBarProps = {
  score: number;
};
export const RatingBar = ({ score }: RatingBarProps) => {
  return (
    <div className=" flex items-center space-x-2  justify-end">
      <p className="lg:text-sm text-xs text-white">평점 :</p>
      <div className="lg:w-12 lg:h-12  w-8 h-8">
        <CircularProgressbar
          value={(score ?? 0) * 10} // 0–100 변환
          text={`${(score ?? 0).toFixed(1)}/10`}
          styles={buildStyles({
            pathColor: score > 7 ? "green" : score > 4 ? "orange" : "red",
            textColor: "white",
            trailColor: "#333",
          })}
        />
      </div>
    </div>
  );
};
