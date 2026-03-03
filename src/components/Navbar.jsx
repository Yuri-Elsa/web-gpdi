import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bell } from "lucide-react"; // Gunakan library icon

const Navbar = ({ isLoggedIn, onLogout }) => {
    const navigate = useNavigate();

    return (
        <nav className="bg-[#0b1385] text-white py-4 px-8 flex justify-between items-center w-full shadow-md">
            <div className="flex items-center space-x-3">
                {/* Logo sesuai gambar */}
                <div className="w-8 h-8 overflow-hidden rounded-full bg-white flex items-center justify-center">
                    <img
                        src="/path-to-your-logo.png"
                        alt="GPdI Logo"
                        className="w-6 h-6"
                    />
                </div>
                <span className="font-semibold text-sm hidden lg:block">
                    Gereja Pantekosta di Indonesia
                </span>
            </div>

            <ul className="flex space-x-6 text-sm items-center">
                {/* Tampilan Jika BELUM Login (Sesuai image_176a80.png) */}
                {!isLoggedIn ? (
                    <>
                        <li>
                            <Link to="/" className="hover:text-gray-300">
                                Beranda
                            </Link>
                        </li>
                        <li>
                            <a href="#" className="hover:text-gray-300">
                                Profil Gereja
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-gray-300">
                                Jadwal Ibadah
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-gray-300">
                                Pelayanan
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-gray-300">
                                Galeri Kegiatan
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-gray-300">
                                Pengumuman
                            </a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-gray-300">
                                Kontak
                            </a>
                        </li>
                    </>
                ) : (
                    /* Tampilan SETELAH Login (Sesuai image_1766fc.png) */
                    <>
                        <li>
                            <Link
                                to="/renungan"
                                className="font-bold hover:text-gray-300"
                            >
                                Renungan Harian
                            </Link>
                        </li>
                        <li>
                            <a href="#" className="hover:text-gray-300">
                                Manajemen Ibadah Rayon
                            </a>
                        </li>
                        <li>
                            <Link
                                to="/pengumuman-gereja"
                                className="hover:text-gray-300"
                            >
                                Pengumuman
                            </Link>
                        </li>
                        <li className="relative">
                            <Bell size={20} className="cursor-pointer" />
                            <span className="absolute -top-1 -right-1 bg-red-500 w-2 h-2 rounded-full"></span>
                        </li>
                        <li className="pl-4">Nama User</li>
                    </>
                )}
            </ul>

            <div>
                {!isLoggedIn ? (
                    <button
                        onClick={() => navigate("/login")}
                        className="bg-red-600 hover:bg-red-700 text-white px-8 py-1.5 rounded-full text-sm font-bold transition-all"
                    >
                        LOGIN
                    </button>
                ) : (
                    <button
                        onClick={onLogout}
                        className="bg-red-600 hover:bg-red-700 text-white px-8 py-1.5 rounded-full text-sm font-bold transition-all uppercase"
                    >
                        LOGOUT
                    </button>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
