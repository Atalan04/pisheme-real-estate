import { Routes, Route } from "react-router-dom";

import HomePage from "../pages/HomePage";
import AboutPage from "../pages/AboutPage";
import ComparePage from "../pages/ComparePage";
import ContactPage from "../pages/ContactPage";
import FavoritePage from "../pages/FavoritePage";
import PropertiesPage from "../pages/PropertiesPage";
import NotFoundPage from "../pages/NotFoundPage";

function Router() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/compare" element={<ComparePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/favorites" element={<FavoritePage />} />
        <Route path="/properties" element={<PropertiesPage />} />
        <Route path="/404" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default Router;
