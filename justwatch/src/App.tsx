import React from "react";
import { Routes, Route } from "react-router-dom";

const Page = () => <h1>Главная страница</h1>;
const Header = () => <h1>Home страница с Header</h1>;
const MoviesListPage = () => <h1>Movies List Page</h1>;
const NotFound = () => <h1>404 — Страница не найдена</h1>;

const App: React.FC = () => {
  return (
    <Routes>
       <Route path="/home" element={<Header />} />
      <Route path="/home" element={<Page />} />
      <Route path="/country/:countryName" element={<MoviesListPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
