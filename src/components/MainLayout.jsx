import React from "react";
import { Outlet } from "react-router-dom";
import ScrollRestoration from "./ScrollRestoration";

const MainLayout = () => {
  return (
    <>
      <ScrollRestoration />
      {/* You can also include Navbar/Footer here if you want */}
      <Outlet />
    </>
  );
};

export default MainLayout;
