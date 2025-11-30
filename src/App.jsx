import React from 'react'
import { Button } from './components/ui/button'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'

const router = createBrowserRouter([
  {
    path:'/',
    element:<> <Navbar/>  <Home/></>
  },
   {
    path:'/login',
    element:<> <Login/> </>
  },
   {
    path:'/signup',
    element:<> <Signup/> </>
  }
])

const App = () => {
  return (
    <>
    <RouterProvider router={router}/>

    </>
  )
}

export default App