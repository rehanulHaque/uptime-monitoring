import Navbar from "./components/Navbar";
import {Routes, Route} from 'react-router-dom'
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import { userAuthStore } from "./store/user";
import { useEffect } from "react";
import AddWebsitePage from "./pages/AddWebsitePage";
import SitePage from "./pages/SitePage";

export default function App() {
  const {checkAuth} = userAuthStore()
  useEffect(() => {
    checkAuth()
  }, [])
  return (
    <div>
      <Navbar/>
      <div className="pt-18">
        <Routes>
        <Route path="/" element={<LandingPage/>}/>
        <Route path="/login" element={<LoginPage/>}/>
        <Route path="/register" element={<RegisterPage/>}/>
        <Route path="/home" element={<HomePage/>}/>
        <Route path="/add-website" element={<AddWebsitePage/>}/>
        <Route path="/site/:id" element={<SitePage/>}/>
      </Routes>
      </div>
    </div>
  )
}