import React from 'react'
import './App.css'
import { createBrowserRouter } from 'react-router'
import { Layout } from './components/Layout'
import { Login } from './pages/Login'
import { Home } from './pages/Home'
import { Products } from './pages/Products'
import { RouterProvider } from 'react-router'
import { AddProduct } from './pages/AddProduct'
import { ProtectedRoute } from './components/ProtectedRoute'

const myRouter=createBrowserRouter([{
  path: '/',
  element: <Layout />,
  children : [
    {index:true, element: <Home />},
    {path:'products', element: <Products />},
    {path: 'login', element: <Login />},
    {path: 'add-product', element: <AddProduct />},
    {
            path: 'add-product',
            element: (
                <ProtectedRoute>
                    <AddProduct />
                </ProtectedRoute>
            )
        }
  ]
}])

export const App = () => {
  return (
    <RouterProvider router={myRouter} />
  )
}