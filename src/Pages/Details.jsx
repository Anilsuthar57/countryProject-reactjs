import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function Details({ darkMode }) {
  const navigate = useNavigate();
  const { name } = useParams(); 
  const [country, setCountry] = useState(null);

  useEffect(() => {
    const fetchCountry = async () => {
      const res = await fetch(
        `https://restcountries.com/v3.1/name/${name}?fullText=true`
      );
      const data = await res.json();
      setCountry(data[0]);
    };
    fetchCountry();
  }, [name]);

  const handleBack = () => {
    navigate("/");
  };

  const handleBorderClick = async (borderCode) => {
    const res = await fetch(
      `https://restcountries.com/v3.1/alpha/${borderCode}`
    );
    const data = await res.json();
    const borderName = data[0].name.common;

    navigate(`/countries/${borderName}`);
  };

  if (!country) return <p className="p-10">Loading...</p>;

  return (
    <div className={`${darkMode ? "darkbg" : ""} h-screen`}>
      <div className="py-5 px-20">
        <button
          onClick={handleBack}
          className="border py-1 px-5 flex items-center text-center"
        >
          Back
        </button>

        <div className="mt-20 flex justify-between">
          <div className="w-xl">
            <img className="w-full" src={country.flags.svg} alt="" />
          </div>
          <div className="max-w-xl w-full p-5 flex flex-col justify-between">
            <div className="flex justify-between">
              <div className="w-1/2 flex flex-col gap-3">
                <h1 className="text-2xl font-bold mb-5">
                  {country.name.common}
                </h1>
                <p>
                  Native Name:{" "}
                  {Object.values(country.name.nativeName || {})[0]?.common}
                </p>
                <p>Population: {country.population.toLocaleString()}</p>
                <p>Region: {country.region}</p>
                <p>Sub Region: {country.subregion}</p>
                <p>Capital: {country.capital?.[0]}</p>
              </div>
              <div className="flex flex-col gap-3">
                <p>Top Level Domain: {country.tld?.[0]}</p>
                <p>
                  Currencies:{" "}
                  {country.currencies &&
                    Object.values(country.currencies)
                      .map((c) => c.name)
                      .join(", ")}
                </p>
                <p>
                  Languages:{" "}
                  {country.languages &&
                    Object.values(country.languages).join(", ")}
                </p>
              </div>
            </div>
            <div className="flex gap-2 items-center flex-wrap mt-5">
              <p>Border Countries:</p>
              {country.borders?.length > 0 ? (
                country.borders.map((border, index) => (
                  <button
                    key={index}
                    onClick={() => handleBorderClick(border)}
                    className="border px-3 py-1 rounded cursor-pointer hover:bg-gray-200"
                  >
                    {border}
                  </button>
                ))
              ) : (
                <span>No Borders</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Details;
