import React from 'react'
import Home from '../pages/Home'
import Blog from '../pages/Blogs'
import Contactus from '../pages/Contactus'
import BlogDetail from '../pages/BlogDetails'
import PageNotFound from '../pages/PageNotFound'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const Routes = () => {
  const router = createBrowserRouter([
        {path: "/", element: <Home />},
        {path: "/blog", element: <Blog />},
        {path: "/blog/:id", element: <BlogDetail />},
        {path: "/contact-us", element: <Contactus />},
        {path: "*", element: <PageNotFound />},
    ])
    return (
        <RouterProvider router={router}/>
    )
}
export default Routes
