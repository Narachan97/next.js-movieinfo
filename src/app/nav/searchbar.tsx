"use client";

import { useRouter, useSearchParams } from "next/navigation";

import { useEffect, useState } from "react";

interface SearchBarProps {
  setIsSearchToggle: (value: boolean) => void;
}
export default function SearchBar({ setIsSearchToggle }: SearchBarProps) {
  const [search, setSearch] = useState<string>("");
  const searchParams = useSearchParams();
  const name = searchParams.get("name");
  const router = useRouter();
  useEffect(() => {
    setSearch(name || "");
  }, [name]);

  const onChangeSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const onSubmit = () => {
    if (!search || name === search) return;
    router.push(`/search?q=${search}`);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key == "Enter") {
      onSubmit();
    }
  };

  return (
    <div className="relative">
      <span className=" absolute left-0 inset-y-0 pl-3 flex items-center">
        <button onClick={() => setIsSearchToggle(false)}>
          <i className="fas fa-search text-gray-500"></i>
        </button>
      </span>
      <input
        className="focus:border-indigo-600 h-7 w-40 lg:w-64 pl-10 pr-4 rounded-md"
        onBlur={() => setIsSearchToggle(false)}
        value={search}
        onChange={onChangeSearch}
        onKeyDown={onKeyDown}
        type="text"
        placeholder="제목 검색"
      ></input>
    </div>
  );
}
