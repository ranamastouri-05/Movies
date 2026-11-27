import { useState } from 'react'


import { BrowserRouter, Routes, Route, Link, Outlet, Navigate} from "react-router-dom";
import './App.css'
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PrivateRoute from "./components/authentification/PrivateBrowser";

function App() {
  const [count, setCount] = useState(0)
  const isAuth = false; // exemple simplifié
  return (
    <>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute isAuth={isAuth}>
              <Dashboard />
            </PrivateRoute>
          }
        />
      </Routes>

    </>
  )
}

export default App
