import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

function Home({
  countries,
  darkMode,
  setSearchQuery,
  searchQuery,
  setFiltered,
  filtered,
}) {
  const navigate = useNavigate();

  const filteredData = countries.filter((data) =>
    data.region.toLowerCase().includes(filtered.toLowerCase())
  );

  const searchData = filteredData.filter((data) =>
    data.name.common.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleClick = (countryName) => {
    navigate(`/countries/${countryName}`);
  };

  return (
    <div className={`${darkMode ? "darkbg" : ""} `}>
      <div className="  px-20 sticky backdrop-blur  top-18  h-20  flex flex-col justify-center z-20">
        <div className="flex justify-between   ">
          <div className="  max-w-md w-full rounded-md shadow-md overflow-hidden">
            <input
              className={`w-full h-full py-4 px-4 bg-white border-none outline-none focus:outline-none focus:ring-0  ${
                darkMode ? "dark" : ""
              }`}
              type="search"
              placeholder="Search for a country"
              onChange={(e) => setSearchQuery(e.target.value)}
              value={searchQuery}
              name="searchQuery"
            />
          </div>
          <div className="relative w-full max-w-[220px]">
            <select
              className={`w-full py-4 bg-white rounded-md   px-4 pr-10 shadow-sm focus:border-none focus:ring-none text-gray-700  ${
                darkMode ? "dark" : ""
              } `}
              defaultValue=""
              onChange={(e) => setFiltered(e.target.value)}
            >
              <option value="" disabled>
                Filter by Region
              </option>
              <option value="africa">Africa</option>
              <option value="america">America</option>
              <option value="asia">Asia</option>
              <option value="europe">Europe</option>
              <option value="oceania">Oceania</option>
            </select>
          </div>
        </div>
      </div>

      {/* card */}
      <div
        className={` h- mt-14 px-20 ${darkMode ? "darkbg" : ""}
              } `}
      >
        <div className="grid grid-cols-4 gap-5  place-items-center">
          {searchData.map((data, i) => (
            <div
              onClick={() => handleClick(data.name.common)}
              key={i}
              className={`shadow-2xl max-w-xs w-full rounded-xl overflow-hidden cursor-pointer hover:scale-102 transition ${
                darkMode ? "dark" : ""
              }`}
            >
              <img src={data.flags.svg} alt={data.flags.alt} />
              <div className="px-5 py-5 flex flex-col gap-2 ">
                <h1 className="text-xl font-semibold py-2">
                  {data.name.common}
                </h1>
                <p>
                  Population: <span>{data.population?.toLocaleString()}</span>
                </p>
                <p>
                  Region: <span>{data.region}</span>
                </p>
                <p>
                  Capital: <span>{data.capital?.[0]}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
