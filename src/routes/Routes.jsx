import React from "react";
import Home from "../pages/Home";
import Blog from "../pages/Blogs";
import Contact from "../pages/Contact";
import BlogDetail from "../pages/BlogDetails";
import PageNotFound from "../pages/PageNotFound";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "../components/MainLayout";

const Routes = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        { path: "/", element: <Home /> },
        { path: "/blog", element: <Blog /> },
        { path: "/blog/:id", element: <BlogDetail /> },
        { path: "/contact-us", element: <Contact /> },
        { path: "*", element: <PageNotFound /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default Routes;
