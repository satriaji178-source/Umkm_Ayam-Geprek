$(document).ready(function () {
    // Alert Selamat Datang (Hanya di index)
    if (window.location.pathname.endsWith("index.html") || window.location.pathname === "/") {
        // console.log("Selamat datang di Website Ayam Geprek Nyosss");
    }

    // --- EVENT JQUERY 1: HOVER PADA KARTU GALERI ---
    // Efek membesar saat mouse masuk, dan kembali saat keluar
    $(".gallery-card").hover(
        function () {
            $(this).addClass("shadow-lg").css("transform", "scale(1.05)");
        },
        function () {
            $(this).removeClass("shadow-lg").css("transform", "scale(1)");
        }
    );

    // --- LOGIKA HALAMAN PRODUK ---
    
    // Logic: Cek Kategori Usia (jQuery Click)
    $("#btnCekUsia").click(function () {
        let usia = parseInt($("#usia").val());
        let hasil = "";
        let badgeClass = "bg-secondary";

        if (!usia) {
            hasil = "Masukkan usia dengan benar!";
            badgeClass = "bg-danger";
        } else if (usia < 13) {
            hasil = "Anak-anak";
            badgeClass = "bg-info";
        } else if (usia >= 13 && usia <= 23) {
            hasil = "Remaja";
            badgeClass = "bg-primary";
        } else if (usia >= 23 && usia <= 55) {
            hasil = "Dewasa";
            badgeClass = "bg-success";
        } else {
            hasil = "Lansia";
            badgeClass = "bg-warning text-dark";
        }

        $("#hasil-rating")
            .text(hasil)
            .removeClass()
            .addClass(`badge ${badgeClass}`);
    });

    // Logic: Hitung Total Belanja (jQuery Submit/Click)
    $("#formHitung").submit(function (e) {
        e.preventDefault(); // Mencegah reload
        let harga = $("#harga").val();
        let jumlah = $("#jumlah").val();

        if (harga == "" || jumlah == "") {
            alert("Semua kolom wajib diisi!");
            return;
        }

        let total = harga * jumlah;
        let formattedTotal = "Rp " + total.toLocaleString("id-ID");
        
        $("#hasil-total").text(formattedTotal);
        // Tampilkan Modal Bootstrap
        $("#modalTotalBody").text("Total belanja Anda adalah " + formattedTotal);
        var myModal = new bootstrap.Modal(document.getElementById('modalHasil'));
        myModal.show();
    });

    // Populate Testimoni (jQuery Append)
    if ($("#testimoni-list").length) {
        let testimoni = [
            "Ayam gepreknya enak banget, sambalnya pedasnya pas!",
            "Porsi besar, harga mahasiswa.",
            "Pengantaran cepat dan ayamnya masih hangat.",
            "Crispy di luar lembut di dalam."
        ];

        testimoni.forEach(function (item) {
            $("#testimoni-list").append(`<li class="list-group-item list-group-item-action">⭐ ${item}</li>`);
        });
    }

    // --- EVENT JQUERY 2: SUBMIT FORM KONTAK ---
    $("#formKontak").on("submit", function (e) {
        e.preventDefault();

        // Ambil value
        const nama = $("#nama").val().trim();
        const email = $("#email").val().trim();
        const nohp = $("#nohp").val().trim();
        const pesan = $("#pesan").val().trim();

        // Reset Alert
        $("#alertError").addClass("d-none");
        $("#alertSuccess").addClass("d-none");

        // Validasi Sederhana
        if (!nama || !email || !nohp || !pesan) {
            $("#alertError").text("Harap isi semua data wajib!").removeClass("d-none");
            return;
        }

        if (!/^\d+$/.test(nohp) || nohp.length < 10 || nohp.length > 13) {
            $("#alertError").text("Nomor HP harus angka valid (10-13 digit).").removeClass("d-none");
            return;
        }

        // Jika Sukses
        $("#alertSuccess").removeClass("d-none");
        $(this)[0].reset(); // Reset form
    });

    // --- EVENT JQUERY 3: KLIK TOMBOL CLEAR ---
    $("#clearData").click(function () {
        $("#formKontak")[0].reset();
        $(".alert").addClass("d-none");
    });
});