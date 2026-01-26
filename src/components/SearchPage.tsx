import { useEffect, useState } from "react";
import { usePokemonSearch } from "../hooks/usePokemons";
import { validateLength, validateSearchTerm } from "../utils/validators";
import debounce from "lodash.debounce";

function SearchPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const [isSearchTermLongEnough, setIsSearchTermLongEnough] = useState(false);
  const [isSearchTermLetters, setIsSearchTermLetters] = useState(false);

  useEffect(() => {
    setIsSearchTermLongEnough(validateLength(searchTerm));
    setIsSearchTermLetters(validateSearchTerm(searchTerm));
  }, [searchTerm]);

  const { data, error } = usePokemonSearch(
    searchTerm,
    isSearchTermLongEnough || isSearchTermLetters
  );

  const handleSearch = debounce((e) => {
    setSearchTerm(e.target.value);
  }, 500);

  return (
    <div className="flex flex-col text-center justicy-center text-white">
      <video
        autoPlay
        loop
        muted
        className="fixed top-0 left-0 w-full h-full object-cover -z-10"
      >
        <source src="videos/may_waterfall.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <input
        type="text"
        placeholder="Enter Pokemon Name"
        className="border-1 border-white w-1/4 mx-auto mt-4 backdrop-blur rounded-lg text-center bg-black/60 py-2 text-2xl font-bold"
        onChange={(e) => handleSearch(e)}
      />
      {(!isSearchTermLongEnough || !isSearchTermLetters) && (
        <div className="bg-black/50 border-1 border-white backdrop-blur w-1/4 mx-auto mt-4 p-4 rounded-lg">
          {!isSearchTermLongEnough && (
            <h3 className="text-red-400">
              Pokemon name must be more than 2 letters!
            </h3>
          )}
          {!isSearchTermLetters && (
            <h3 className="text-red-400">
              Pokemon name must contain only letters or only numbers
            </h3>
          )}
        </div>
      )}
      <table className="table-auto border-collapse border border-gray-400 bg-black/50 mt-4 backdrop-blur w-1/2 mx-auto rounded-lg">
        <thead>
          <tr>
            <th className="border border-gray-300 px-4 py-2 text-4xl rounded-t-lg">
              Pokemon Type
            </th>
          </tr>
        </thead>
        {data && typeof data !== "function" && searchTerm !== "" && (
          <tbody>
            <tr>
              <td className="border border-gray-300 px-4 py-2 text-2xl font-bold rounded-b-lg">
                {data.types[0].type.name || error}
              </td>
            </tr>
          </tbody>
        )}
      </table>
    </div>
  );
}

export default SearchPage;
