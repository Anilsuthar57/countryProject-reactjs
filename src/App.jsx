import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Home from "./Pages/Home";
import Details from "./Pages/Details";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filtered, setFiltered] = useState("");
  const [clickData, setClickData] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(
        "https://restcountries.com/v3.1/all?fields=name,cca3,flags,region,borders"
      );
      const data = await res.json();
      setCountries(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  const Layout = ({ children }) => (
    <>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      {children}
    </>
  );

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout>
              <Home
                countries={countries}
                darkMode={darkMode}
                setDarkMode={setDarkMode}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                filtered={filtered}
                setFiltered={setFiltered}
                setClickData={setClickData}
                clickData={clickData}
              />
            </Layout>
          }
        />
        <Route
          path="/countries/:name"
          element={
            <Layout>
              <Details darkMode={darkMode} clickData={clickData} />
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
