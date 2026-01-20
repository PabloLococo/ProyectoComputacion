import Home from "../pages/home"
import Login from "../pages/login"
import NotFound from "../pages/NotFound"
import Header from "../componets/Header"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminPage from "../pages/AdminPage";
import Register from "../pages/Registro";
export const RouterApp = () => {
    return(
    <BrowserRouter>
        <Header />
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/*" element={<NotFound />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/register" element={<Register />} />
        </Routes>
    </BrowserRouter>
    )
}