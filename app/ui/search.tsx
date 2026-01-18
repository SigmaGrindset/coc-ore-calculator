"use client"
import { usePathname, useRouter } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { useRef } from "react";

const Search = ({ placeholder }: { placeholder: string }) => {
  const pathname = usePathname()
  const { replace } = useRouter()
  const inputRef = useRef(null)

  const handleSearch = (query: string) => {
    if (query[0] == "#") {
      query = query.substring(1)
    }
    replace(`/${query}`)
  }

  const handleSearchDebounced = useDebouncedCallback(handleSearch, 1000)

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        className="text-lg bg-input-bg rounded-md px-4 py-2 focus:bg-input-bg-focus focus:outline-0"
        placeholder={placeholder}
        onChange={e => {
          handleSearchDebounced(e.target.value)
        }}
      />
    </div>

  );
}

export default Search;
