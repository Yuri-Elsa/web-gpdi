import React, { useState } from "react";
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Renungan from "./pages/Renungan";
import PengumumanGereja from "./pages/Pengumuman_Pendeta";
import Login from "./pages/Login";

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false); // State login

    const handleLogin = () => setIsLoggedIn(true);
    const handleLogout = () => setIsLoggedIn(false);

    return (
        <Router>
            <div className="flex flex-col min-h-screen bg-white text-black font-sans">
                {/* Kirim status login dan fungsi logout ke Navbar */}
                <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />

                <div className="flex-grow">
                    <Routes>
                        <Route path="/" element={<Home />} />

                        {/* Route yang hanya bisa diakses jika login */}
                        <Route
                            path="/renungan"
                            element={
                                isLoggedIn ? (
                                    <Renungan />
                                ) : (
                                    <Navigate to="/login" />
                                )
                            }
                        />
                        <Route
                            path="/pengumuman-gereja"
                            element={
                                isLoggedIn ? (
                                    <PengumumanGereja />
                                ) : (
                                    <Navigate to="/login" />
                                )
                            }
                        />

                        {/* Route Login */}
                        <Route
                            path="/login"
                            element={<Login onLogin={handleLogin} />}
                        />
                    </Routes>
                </div>

                <Footer />
            </div>
        </Router>
    );
}

export default App;
