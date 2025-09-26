"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import SearchBar from "./searchbar";

export default function NavBar() {
  const [isSticky, setIsSticky] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchToggle, setIsSearchToggle] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-colors duration-300 max-h-[64px]   
        ${isSticky ? "bg-black/70 backdrop-blur-md" : "bg-black"}`}
    >
      <div className=" flex justify-between p-5 lg:mx-10 text-red-500">
        <div className="flex items-center gap-4 ">
          <Link href="/">Cinema Village</Link>
          <button
            className="sm:hidden relative"
            onClick={() => setIsOpen(!isOpen)}
          >
            <i className="fas fa-bars text-white"></i>
          </button>
          {isOpen && (
            <div className="absolute top-full left-10 mt-5  flex flex-col gap-2 w-48 bg-black/90 p-3 rounded-md sm:hidden">
              <Link href="/#Boxoffice" onClick={() => setIsOpen(!isOpen)}>
                주간 박스오피스 순위
              </Link>
              <Link href="/#Popluar" onClick={() => setIsOpen(!isOpen)}>
                TMDB 순위
              </Link>
              <Link href="/#TopRank" onClick={() => setIsOpen(!isOpen)}>
                TMDB 역대 순위
              </Link>
            </div>
          )}
          <div className="items-center space-x-4 sm:block hidden">
            <Link href="/#Boxoffice">주간 박스오피스 순위</Link>
            <Link href="/#Popluar">TMDB 순위</Link>
            <Link href="/#TopRank">TMDB 역대 순위</Link>
          </div>
        </div>
        <div>
          {!isSearchToggle && (
            <button onClick={() => setIsSearchToggle(!isSearchToggle)}>
              <i className="fas fa-search text-white "></i>
            </button>
          )}
          {isSearchToggle && (
            <SearchBar setIsSearchToggle={setIsSearchToggle} />
          )}
        </div>
      </div>
    </nav>
  );
}
