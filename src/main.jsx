import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import "./index.css";
import App from "./App.jsx";
import BgChanger from "./pages/BgChanger.jsx";
import StrongPasswordGenerator from "./pages/StrongPasswordGenerator.jsx";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<App />} />
            <Route path="/bg-color-changer" element={<BgChanger />} />
            <Route
                path="/strong-password-generator"
                element={<StrongPasswordGenerator />}
            />
        </Routes>
    </BrowserRouter>
);
