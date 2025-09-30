import React from "react";

function Header({ setDarkMode, darkMode }) {
  return (
    <header
      className={`sticky top-0  z-50 bg-white  ${darkMode ? "dark" : ""} `}
    >
      <div className="flex justify-between py-5 px-20  shadow-md items-center ">
        <div className="">
          <h1 className="text-3xl font-bold">where in the world?</h1>
        </div>
        <div className="">
          <button
            onClick={() => setDarkMode((prev) => !prev)}
            className="font-medium cursor-pointer"
          >
            <span>{darkMode ? "☀️" : "🌙"}</span>{" "}
            {darkMode ? "light Mode" : "Dark Mode"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
