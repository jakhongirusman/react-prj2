import React from "react";
import { Link } from "react-router-dom";

const NavbarPart = () => {
  return (
    <div style={{ display: "flex", justifyContent: "space-evenly" }}>
      <Link to="/home">
        <div style={{ fontSize: "larger", padding: "20px" }}>Home</div>
      </Link>
      <Link to="/products">
        <div style={{ fontSize: "larger", padding: "20px" }}>Products</div>
      </Link>
      <Link to="/about">
        <div style={{ fontSize: "larger", padding: "20px" }}>About</div>
      </Link>
      <Link to="/contact">
        <div style={{ fontSize: "larger", padding: "20px" }}>Contact</div>
      </Link>
      <Link to="/profile">
        <div style={{ fontSize: "larger", padding: "20px" }}>Profile</div>
      </Link>
      <Link to="/api">
        <div style={{ fontSize: "larger", padding: "20px" }}>API Connect</div>
      </Link>
      <Link to="/detail">
        <div style={{ fontSize: "larger", padding: "20px" }}>Detail Page</div>
      </Link>
      <Link to="/notfound">
        <div style={{ width: "100%" }}>Not Found</div>
      </Link>
    </div>
  );
};

export default NavbarPart;
