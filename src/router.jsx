import React from "react";
import Navbar from "./navbar";
import { Routes, Route } from "react-router-dom";
import HomePage from "./home";
import AboutComponent from "./about";
import ContactComp from "./contact";
import ProfileComp from "./profile";
import NotFoundComp from "./notFound";
import NavbarPart from "./navbar";
import ProductsComp from "./products";
import ApiConnect from "./apiConnect";
import DetailPage from "./detail";
import AdvancedApi from "./AdvancedApi";

const RouterComp = () => {
  return (
    <div>
      <NavbarPart />
      <Routes>
        <Route path="/home" element={<HomePage />} />
        <Route path="/products" element={<ProductsComp />} />
        <Route path="/about" element={<AboutComponent />} />
        <Route path="/contact" element={<ContactComp />} />
        <Route path="/profile" element={<ProfileComp />} />
        <Route path="/api" element={<ApiConnect />} />
        <Route path="/api/:id" element={<DetailPage />} />
        <Route path="/api/advanced" element={<AdvancedApi />} />
        <Route path="*" element={<NotFoundComp />} />
      </Routes>
    </div>
  );
};

export default RouterComp;
