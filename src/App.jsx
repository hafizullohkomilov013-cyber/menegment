import React from 'react'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home'
import Abaut from './pages/Abaut'
import Contact from './pages/Contact'

function App() {

  let routes = createBrowserRouter([
    {
      path: "/",
      element:<Home/>
    },
    {
      path: "/about",
      element:<Abaut/>
    }, 
    {
      path:"/contact",
      element:<Contact/>
    }
  ])
  return (
    <RouterProvider router={routes} />
  )
}

export default App
