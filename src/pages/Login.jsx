import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ onLogin }) => {
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        // Logika Testing: Izinkan login dengan input apapun (tidak kosong)
        if (phone && password) {
            onLogin(); // Mengubah state isLoggedIn di App.js menjadi true
            navigate("/pengumuman-gereja"); // Langsung arahkan ke halaman pengumuman
        } else {
            alert("Silakan masukkan Nomor HP dan Password untuk mencoba.");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] bg-white px-4">
            {/* Header Login */}
            <div className="text-center mb-8">
                <h1 className="text-3xl font-mono font-bold uppercase tracking-wider">
                    Sistem Informasi Jemaat
                </h1>
                <p className="text-gray-600 mt-2">
                    Silahkan Login untuk mengakses layanan internal gereja
                </p>
            </div>

            {/* Box Login (Sesuai Desain image_176a80.png) */}
            <div className="w-full max-w-2xl bg-[#e5e7eb] p-10 rounded-sm border border-gray-400 shadow-sm">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Input Nomor HP */}
                    <div>
                        <label className="block text-lg font-bold mb-2">
                            Nomor Induk Jemaat /No HP
                        </label>
                        <input
                            type="text"
                            placeholder="08xxxxxxxxxx"
                            className="w-full p-3 border border-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-blue-800"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                    </div>

                    {/* Input Password */}
                    <div>
                        <label className="block text-lg font-bold mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="Masukkan password"
                            className="w-full p-3 border border-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-blue-800"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    {/* Opsi Tambahan */}
                    <div className="flex justify-between items-center text-sm">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" className="w-4 h-4" />
                            <span className="font-bold">Ingat Saya</span>
                        </label>
                        <a href="#" className="font-bold italic underline">
                            Lupa Password?
                        </a>
                    </div>

                    {/* Tombol Masuk */}
                    <button
                        type="submit"
                        className="w-full bg-[#0b1385] text-white py-3 text-xl font-bold hover:bg-blue-900 transition-colors shadow-md"
                    >
                        Masuk
                    </button>

                    {/* Footer Box */}
                    <p className="text-sm text-gray-700 mt-6 leading-relaxed">
                        Akun hanya tersedia bagi jemaat yang telah terdaftar
                        oleh Admin atau Pendeta.
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;
