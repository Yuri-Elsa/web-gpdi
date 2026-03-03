import React, { useState } from "react";
import {
    Edit,
    Trash2,
    Eye,
    Plus,
    X,
    AlertCircle,
    ArrowLeft,
} from "lucide-react";

const PengumumanGereja = () => {
    // -------------------------------------------------------------------------
    // 1. STATE DATA (DUMMY)
    // -------------------------------------------------------------------------
    // [DUMMY DATA]: Ganti array ini dengan state kosong `[]` dan ambil data dari API menggunakan useEffect.
    const [announcements, setAnnouncements] = useState([
        {
            id: 1,
            title: "Judul Pengumuman Penting 1",
            scope: "Global",
            author: "Pendeta",
            date: "2023-10-27 10:00",
            status: "Publish",
            content:
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat...",
        },
        {
            id: 2,
            title: "Judul Pengumuman Rayon A",
            scope: "Rayon",
            author: "Ketua Rayon",
            date: "2023-10-27 10:00",
            status: "Publish",
            content: "Isi pengumuman untuk rayon tertentu...",
        },
    ]);

    // -------------------------------------------------------------------------
    // 2. UI STATES (TETAP DIPERTAHANKAN)
    // -------------------------------------------------------------------------
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
    const [viewDetailItem, setViewDetailItem] = useState(null);
    const [selectedItem, setSelectedItem] = useState(null);
    const [formData, setFormData] = useState({
        title: "",
        scope: "Global",
        content: "",
        notify: false,
    });

    // -------------------------------------------------------------------------
    // 3. HANDLERS (LOGIKA BACKEND)
    // -------------------------------------------------------------------------

    const handleSave = async (targetStatus) => {
        // [BACKEND LOGIC]: Ganti logika lokal ini dengan pemanggilan API (POST/PUT).
        // const response = await fetch('/api/announcements', { method: 'POST', body: JSON.stringify({...}) });

        const currentTimestamp = new Date()
            .toLocaleString("sv-SE")
            .slice(0, 16);

        if (selectedItem) {
            // [BACKEND LOGIC]: Update data ke database berdasarkan selectedItem.id
            setAnnouncements(
                announcements.map((item) =>
                    item.id === selectedItem.id
                        ? {
                              ...item,
                              ...formData,
                              status: targetStatus,
                              date: currentTimestamp,
                          }
                        : item,
                ),
            );
        } else {
            // [BACKEND LOGIC]: Simpan data baru ke database.
            // ID jangan gunakan Date.now(), biarkan Database yang membuat Auto Increment ID.
            const newAnnouncement = {
                id: Date.now(),
                ...formData,
                author: "Pendeta", // [DUMMY]: Ambil nama author dari session/auth login user
                date: currentTimestamp,
                status: targetStatus,
            };
            setAnnouncements([newAnnouncement, ...announcements]);
        }
        setIsFormOpen(false);
    };

    const confirmDelete = async () => {
        // [BACKEND LOGIC]: Panggil API DELETE /api/announcements/${selectedItem.id}
        setAnnouncements(announcements.filter((a) => a.id !== selectedItem.id));
        setIsDeleteModalOpen(false);
        setIsSuccessModalOpen(true);
    };

    // -------------------------------------------------------------------------
    // 4. VIEW LOGIC (MODAL & DETAIL)
    // -------------------------------------------------------------------------

    if (viewDetailItem) {
        return (
            <div className="bg-white min-h-screen font-sans">
                <div className="max-w-4xl mx-auto pt-12 px-6">
                    <button
                        onClick={() => setViewDetailItem(null)}
                        className="flex items-center gap-2 text-gray-600 hover:text-black mb-8 font-semibold"
                    >
                        <ArrowLeft size={20} /> Kembali ke Daftar
                    </button>
                    <h1 className="text-4xl font-bold text-center mb-10 tracking-tight">
                        {viewDetailItem.title}
                    </h1>
                    <div className="mb-8">
                        <p className="text-xl font-medium">
                            Pembuat: {viewDetailItem.author}
                        </p>
                    </div>
                    <div className="space-y-6 text-gray-800 leading-relaxed text-lg text-justify pb-20">
                        <p>{viewDetailItem.content}</p>
                        {/* [DUMMY DATA]: Teks di bawah ini hanya untuk simulasi visual teks panjang */}
                        <p className="text-gray-400 italic text-sm">
                            (Bagian ini akan berisi isi lengkap pengumuman dari
                            database...)
                        </p>
                    </div>
                </div>
                {/* FOOTER - [DUMMY DATA]: Informasi versi dan tahun bisa diambil dari file config atau backend */}
                <footer className="border-t-2 border-black mt-10 py-6 px-10 flex justify-between text-sm font-bold">
                    <div>
                        <p>Sistem Informasi GPdI Jemaat Sibulele</p>
                        <p className="font-normal">Versi Sistem: 1.0-alpha</p>
                        <p className="font-normal">Tahun: 2024</p>
                    </div>
                    <div className="text-right space-y-1">
                        <p>Panduan Penggunaan</p>
                        <p>Hubungi Administrator</p>
                        <p>Kebijakan Privasi Internal</p>
                    </div>
                </footer>
            </div>
        );
    }

    return (
        <div className="bg-gray-100 min-h-screen p-8 font-sans">
            {/* [DUMMY DATA]: Ayat hari ini bisa diambil dari API Ayat Alkitab Harian */}
            <div className="max-w-6xl mx-auto bg-white p-6 shadow-sm rounded-lg mb-6 text-center border">
                <h1 className="text-3xl font-bold mb-2">Pengumuman Gereja</h1>
                <p className="text-gray-600 italic">
                    Informasi Resmi untuk Jemaat
                </p>
                <div className="bg-gray-200 h-40 mt-6 flex items-center justify-center rounded">
                    <span className="text-gray-500 italic">
                        "Sebab rancangan-Ku bukanlah rancanganmu..." (Yesaya
                        55:8)
                    </span>
                </div>
            </div>

            <div className="max-w-6xl mx-auto flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Daftar Pengumuman</h2>
                <button
                    onClick={() => {
                        setSelectedItem(null);
                        setFormData({
                            title: "",
                            scope: "Global",
                            content: "",
                            notify: false,
                        });
                        setIsFormOpen(true);
                    }}
                    className="flex items-center gap-2 border border-black px-4 py-2 bg-white hover:bg-gray-50 font-bold"
                >
                    <Plus size={18} /> Buat Pengumuman
                </button>
            </div>

            <div className="max-w-6xl mx-auto space-y-6 mb-20">
                {/* [BACKEND LOGIC]: Jika data sedang loading dari API, tampilkan Spinner/Loading */}
                {announcements.length === 0 && (
                    <p className="text-center text-gray-500">
                        Belum ada pengumuman.
                    </p>
                )}

                {announcements.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white p-6 shadow-sm border-l-4 border-gray-300"
                    >
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="text-lg font-bold">{item.title}</h3>
                            <span
                                className={`px-3 py-1 rounded text-sm font-bold ${item.status === "Publish" ? "bg-green-500 text-white" : "bg-gray-300 text-gray-700"}`}
                            >
                                Status : {item.status}
                            </span>
                        </div>
                        <div className="flex gap-4 text-sm mb-3">
                            <span
                                className={`px-2 py-0.5 rounded text-white text-xs font-bold ${item.scope === "Global" ? "bg-green-500" : "bg-green-700"}`}
                            >
                                {item.scope}
                            </span>
                            <span className="text-gray-500">
                                Tanggal & Jam Publish: {item.date}
                            </span>
                            <span className="font-semibold">
                                Pembuat : {item.author}
                            </span>
                        </div>
                        <p className="text-gray-700 mb-4 line-clamp-2">
                            {item.content}
                        </p>
                        <div className="flex gap-2">
                            <button
                                onClick={() => {
                                    setSelectedItem(item);
                                    setFormData({
                                        title: item.title,
                                        scope: item.scope,
                                        content: item.content,
                                        notify: false,
                                    });
                                    setIsFormOpen(true);
                                }}
                                className="bg-yellow-500 text-white px-6 py-1 rounded font-bold"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => {
                                    setSelectedItem(item);
                                    setIsDeleteModalOpen(true);
                                }}
                                className="bg-red-600 text-white px-6 py-1 rounded font-bold"
                            >
                                Hapus
                            </button>
                            <button
                                onClick={() => setViewDetailItem(item)}
                                className="bg-[#0b1385] text-white px-6 py-1 rounded font-bold"
                            >
                                Detail
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* MODAL FORM & DELETE TETAP SAMA SEPERTI SEBELUMNYA */}
            {/* ... */}
        </div>
    );
};

export default PengumumanGereja;
