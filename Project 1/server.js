
const express = require("express");
const app = express();

app.use(express.json());

// Data dummy
let dataInformasi = [
    {
        id: 1,
        judul: "Profil Perusahaan",
        deskripsi: "TechNova merupakan perusahaan teknologi."
    },
    {
        id: 2,
        judul: "Visi dan Misi",
        deskripsi: "Menjadi perusahaan teknologi yang inovatif."
    },
    {
        id: 3,
        judul: "Layanan",
        deskripsi: "Layanan pembuatan website dan aplikasi."
    }
];

// READ - Menampilkan semua data
app.get("/api/informasi", (req, res) => {
    res.json(dataInformasi);
});

// READ - Menampilkan data berdasarkan ID
app.get("/api/informasi/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const data = dataInformasi.find(item => item.id === id);

    if (!data) {
        return res.status(404).json({
            pesan: "Data tidak ditemukan"
        });
    }

    res.json(data);
});

// CREATE - Menambahkan data
app.post("/api/informasi", (req, res) => {
    const { judul, deskripsi } = req.body;

    if (!judul || !deskripsi) {
        return res.status(400).json({
            pesan: "Judul dan deskripsi wajib diisi"
        });
    }

    const dataBaru = {
        id: dataInformasi.length > 0
            ? Math.max(...dataInformasi.map(item => item.id)) + 1
            : 1,
        judul: judul,
        deskripsi: deskripsi
    };

    dataInformasi.push(dataBaru);

    res.status(201).json({
        pesan: "Data berhasil ditambahkan",
        data: dataBaru
    });
});

// UPDATE - Mengubah data
app.put("/api/informasi/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const data = dataInformasi.find(item => item.id === id);

    if (!data) {
        return res.status(404).json({
            pesan: "Data tidak ditemukan"
        });
    }

    const { judul, deskripsi } = req.body;

    if (!judul || !deskripsi) {
        return res.status(400).json({
            pesan: "Judul dan deskripsi wajib diisi"
        });
    }

    data.judul = judul;
    data.deskripsi = deskripsi;

    res.json({
        pesan: "Data berhasil diubah",
        data: data
    });
});

// DELETE - Menghapus data
app.delete("/api/informasi/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = dataInformasi.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            pesan: "Data tidak ditemukan"
        });
    }

    dataInformasi.splice(index, 1);

    res.json({
        pesan: "Data berhasil dihapus"
    });
});

// Menjalankan server
app.listen(3000, () => {
    console.log("Server berjalan di http://localhost:3000");
});
