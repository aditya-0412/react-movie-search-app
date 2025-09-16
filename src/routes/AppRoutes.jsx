import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import DetailsPage from "../pages/DetailsPage";

const AppRoutes = React.memo(() => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/movie/:id" element={<DetailsPage />} />
      </Routes>
    </Router>
  );
});

AppRoutes.displayName = "AppRoutes";
export default AppRoutes;
