
const produk = [
    {
        nama: "Padi Berkualitas",
        gambar: "documentasi/padi2.jpeg",
        deskripsi: "Padi pilihan hasil pertanian Kelompok Tani Makmur."
    },

    {
        nama: "pisang hijau",
        gambar: "documentasi/pisang2.jpeg",
        deskripsi: "pisang segar dengan kualitas hasil panen terbaik."
    },

    {
        nama: "benih kopi unggul",
        gambar: "documentasi/kopi.jpeg",
        deskripsi: "benih kopi siap tanam."
    }
];

const daftarProduk = document.getElementById("daftar-produk");

produk.forEach(function(item) {

    daftarProduk.innerHTML += `
        <div class="produk-card">

            <img src="${item.gambar}" alt="${item.nama}">

            <div class="produk-info">
                <h3>${item.nama}</h3>
                <p>${item.deskripsi}</p>
            </div>

        </div>
    `;

});
