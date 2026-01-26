import React from "react";
import Navbar from "./navbar";
import { Routes, Route } from "react-router-dom";
import HomePage from "./home";
import AboutComponent from "./about";
import ContactComp from "./contact";
import ProfileComp from "./profile";
import NotFoundComp from "./notFound";

const RouterComp = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/home" element={<HomePage />} />
        <Route path="/about" element={<AboutComponent />} />
        <Route path="/contact" element={<ContactComp />} />
        <Route path="/profile" element={<ProfileComp />} />
        <Route path="*" element={<NotFoundComp />} />
      </Routes>
    </div>
  );
};

export default RouterComp;
