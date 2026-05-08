// ===================================================
// HARI 13 – LOCAL STORAGE
// Ambil data hobi dari browser saat pertama buka
// Kalau ada data → pakai, kalau tidak → array kosong
// ===================================================
let daftarHobi = JSON.parse(localStorage.getItem("hobi")) || [];

// ===================================================
// HARI 12 – SEARCH & FILTER
// Simpan semua user secara global untuk keperluan filter
// ===================================================
let semuaUser = [];


// ===================================================
// HARI 9 – ARRAY & LOOP MODERN
// HARI 13 – LOCAL STORAGE
// Function tambah hobi + simpan ke localStorage
// ===================================================
const tambahHobi = () => {
    let input = document.getElementById("hobiInput");
    let hobi = input.value;

    if (hobi === "") {
        alert("Hobi tidak boleh kosong!");
        return;
    }

    // Hari 9 – push ke array
    daftarHobi.push(hobi);

    // Hari 13 – simpan ke local storage
    localStorage.setItem("hobi", JSON.stringify(daftarHobi));

    renderHobi();

    input.value = "";
}


// ===================================================
// HARI 9 – renderHobi() pakai forEach
// HARI 13 – update localStorage saat hapus
// HARI 8 – pakai arrow function & template string
// ===================================================
const renderHobi = () => {
    let list = document.getElementById("listHobi");
    list.innerHTML = "";

    daftarHobi.forEach((item, index) => {
        let li = document.createElement("li");
        li.textContent = `${item} (klik untuk hapus)`;

        li.onclick = () => {
            // Hari 9 – tantangan level up: pakai filter()
            daftarHobi = daftarHobi.filter((item, i) => i !== index);

            // Hari 13 – update storage setelah hapus
            localStorage.setItem("hobi", JSON.stringify(daftarHobi));

            renderHobi();
        };

        list.appendChild(li);
    });
}


// ===================================================
// HARI 10 & 11 – FETCH API + LOADING & ERROR HANDLING
// HARI 12 – simpan ke semuaUser untuk filter
// ===================================================
const ambilData = async () => {
    let loading = document.getElementById("loading");
    let errorText = document.getElementById("error");
    let list = document.getElementById("dataUser");

    // Hari 11 – tampilkan loading
    loading.style.display = "block";
    errorText.innerHTML = "";
    list.innerHTML = "";

    try {
        let response = await fetch("https://dummyjson.com/users");

        // Hari 11 – cek error dari server
        if (!response.ok) {
            throw new Error("Gagal mengambil data!");
        }

        let data = await response.json();

        // Hari 11 – sembunyikan loading
        loading.style.display = "none";

        // Hari 12 – simpan ke variabel global
        semuaUser = data.users;

        renderUser(semuaUser);

    } catch (error) {
        loading.style.display = "none";
        errorText.innerHTML = "❌ Terjadi error: " + error.message;
    }
}


// ===================================================
// HARI 12 – RENDER USER (pisah dari ambilData)
// HARI 8 – pakai arrow function & template string
// ===================================================
const renderUser = (users) => {
    let list = document.getElementById("dataUser");
    list.innerHTML = "";

    if (users.length === 0) {
        list.innerHTML = "<p>Tidak ditemukan</p>";
        return;
    }

    users.forEach(user => {
        let li = document.createElement("li");
        li.textContent = `${user.firstName} ${user.lastName} - ${user.email}`;
        list.appendChild(li);
    });
}


// ===================================================
// HARI 12 – SEARCH & FILTER REAL-TIME
// HARI 9 – pakai filter()
// HARI 8 – pakai arrow function & template string
// ===================================================
const cariUser = () => {
    let keyword = document.getElementById("searchInput").value.toLowerCase();

    let hasil = semuaUser.filter(user => {
        let nama = `${user.firstName} ${user.lastName}`.toLowerCase();
        return nama.includes(keyword);
    });

    renderUser(hasil);
}


// ===================================================
// JALANKAN SAAT HALAMAN DIBUKA
// ===================================================

// Hari 13 – tampilkan hobi yang tersimpan
renderHobi();

// Hari 12 – pasang event search real-time
document.getElementById("searchInput")
    .addEventListener("keyup", cariUser);

// Hari 10 – ambil data dari API
ambilData();
