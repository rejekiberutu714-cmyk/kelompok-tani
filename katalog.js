
const produk = [
    {
        nama: "Padi",
        kategori: "Padi",
        deskripsi: "Tanaman pangan utama yang menghasilkan beras.",
        gambar: "documentasi/padi2.jpeg"
    },
    {
        nama: "Buah Naga",
        kategori: "Palawija",
        deskripsi: "Buah hasil pertanian yang kaya manfaat.",
        gambar: "documentasi/buahnaga.jpeg"
    },
    {
        nama: "Kopi",
        kategori: "Palawija",
        deskripsi: "Tanaman perkebunan yang menghasilkan biji kopi.",
        gambar: "documentasi/kopi2.jpeg"
    },
    {
        nama: "Buah Naga",
        kategori: "Palawija",
        deskripsi: "Hasil pertanian buah naga dari kelompok tani.",
        gambar: "documentasi/buahnaga1.jpeg"
    },
    {
        nama: "Pisang",
        kategori: "Palawija",
        deskripsi: "Buah pisang hasil pertanian kelompok tani.",
        gambar: "documentasi/pisang2.jpeg"
    },
    {
        nama: "hasil pertanian kopi",
        kategori: "Palawija",
        deskripsi: "Buah kopi hasil pertanian kelompok tani.",
        gambar: "documentasi/kopi3.jpeg"
    }
];

const daftarProduk = document.getElementById("daftarProduk");
const cariProduk = document.getElementById("cariProduk");
const filterKategori = document.getElementById("filterKategori");
const produkKosong = document.getElementById("produkKosong");

function tampilkanProduk() {
    const kataKunci = cariProduk.value.toLowerCase();
    const kategori = filterKategori.value;

    const hasil = produk.filter(item => {
        return item.nama.toLowerCase().includes(kataKunci) &&
            (kategori === "semua" || item.kategori === kategori);
    });

    daftarProduk.innerHTML = "";

    hasil.forEach(item => {
        daftarProduk.innerHTML += `
            <div class="katalog-card">
                <img src="${item.gambar}" alt="${item.nama}">
                <div class="katalog-info">
                    <h3>${item.nama}</h3>
                    <span>${item.kategori}</span>
                    <p>${item.deskripsi}</p>
                </div>
            </div>
        `;
    });

    produkKosong.textContent =
        hasil.length === 0 ? "Produk tidak ditemukan." : "";
}

cariProduk.addEventListener("input", tampilkanProduk);
filterKategori.addEventListener("change", tampilkanProduk);

tampilkanProduk();
