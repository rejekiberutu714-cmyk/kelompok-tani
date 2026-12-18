
const produkPertanian = [
    {
        id: 1,
        nama_produk: "Beras",
        kategori: "Padi",
        deskripsi: "Hasil pertanian berupa beras berkualitas."
    },
    {
        id: 2,
        nama_produk: "Jagung",
        kategori: "Palawija",
        deskripsi: "Tanaman palawija hasil budidaya petani."
    },
    {
        id: 3,
        nama_produk: "Sayuran",
        kategori: "Sayuran",
        deskripsi: "Berbagai jenis sayuran hasil pertanian."
    },
    {
        id: 4,
        nama_produk: "Padi",
        kategori: "Padi",
        deskripsi: "Tanaman pangan utama yang dibudidayakan."
    },
    {
        id: 5,
        nama_produk: "Kacang Tanah",
        kategori: "Palawija",
        deskripsi: "Tanaman palawija yang memiliki banyak manfaat."
    },
    {
        id: 6,
        nama_produk: "Cabai",
        kategori: "Sayuran",
        deskripsi: "Hasil pertanian berupa tanaman cabai."
    }
];

const inputCari = document.getElementById("cariProduk");
const selectKategori = document.getElementById("filterKategori");
const wadahProduk = document.getElementById("daftarProduk");
const produkKosong = document.getElementById("produkKosong");

function tampilkanProduk(data) {
    wadahProduk.innerHTML = "";

    if (data.length === 0) {
        produkKosong.textContent = "Produk tidak ditemukan.";
        return;
    }

    produkKosong.textContent = "";

    data.forEach(item => {
        const kartu = document.createElement("div");

        kartu.className = "katalog-card";

       kartu.innerHTML = `
    <div class="katalog-icon">🌾</div>
    <div class="katalog-info">
        <span>${item.kategori}</span>
        <h3>${item.nama_produk}</h3>
        <p>${item.deskripsi}</p>
    </div>
`;

        wadahProduk.appendChild(kartu);
    });
}

function filterProduk() {
    const kataKunci = inputCari.value.toLowerCase();
    const kategori = selectKategori.value;

    const hasil = produkPertanian.filter(item => {
        const cocokNama = item.nama_produk
            .toLowerCase()
            .includes(kataKunci);

        const cocokKategori =
            kategori === "semua" ||
            item.kategori === kategori;

        return cocokNama && cocokKategori;
    });

    tampilkanProduk(hasil);
}

inputCari.addEventListener("input", filterProduk);
selectKategori.addEventListener("change", filterProduk);

tampilkanProduk(produkPertanian);
