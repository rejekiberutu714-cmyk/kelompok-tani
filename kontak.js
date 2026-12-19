
const formKontak = document.getElementById("formKontak");
const pesanStatus = document.getElementById("pesanStatus");

formKontak.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const subjek = document.getElementById("subjek").value.trim();
    const pesan = document.getElementById("pesan").value.trim();

    if (!nama || !email || !subjek || !pesan) {
        pesanStatus.textContent = "Semua kolom wajib diisi!";
        return;
    }

    const dataPesan = {
        nama: nama,
        email: email,
        subjek: subjek,
        pesan: pesan,
        tanggal: new Date().toLocaleString("id-ID")
    };

    let daftarPesan = JSON.parse(
        localStorage.getItem("pesanKelompokTani")
    ) || [];

    daftarPesan.push(dataPesan);

    localStorage.setItem(
        "pesanKelompokTani",
        JSON.stringify(daftarPesan)
    );

    pesanStatus.textContent = "Pesan berhasil disimpan!";

    formKontak.reset();
});
