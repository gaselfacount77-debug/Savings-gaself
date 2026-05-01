let transaksi = [];
let idHapus = null;
let chart;

// LOAD DATA
const dataTersimpan = localStorage.getItem("transaksi");
if (dataTersimpan) transaksi = JSON.parse(dataTersimpan);

tampilkanData();
setupModal();

// ================= TAB =================
function showTab(tabId) {
    document.querySelectorAll(".tab").forEach(tab => {
        tab.classList.remove("active");
    });

    document.getElementById(tabId).classList.add("active");
}

// ================= TAMBAH =================
function tambahData() {
    const deskripsi = document.getElementById("deskripsi").value.trim();
    const jumlahInput = document.getElementById("jumlah").value;
    const jumlah = Number(jumlahInput.replace(/\./g, ""));
    const tipe = document.getElementById("tipe").value;

    if (!deskripsi || !jumlahInput) return alert("Isi semua data!");

    transaksi.push({
        id: Date.now(),
        deskripsi,
        jumlah,
        tipe
    });

    simpanData();
    tampilkanData();

    document.getElementById("deskripsi").value = "";
    document.getElementById("jumlah").value = "";
}

// ================= TAMPIL =================
function tampilkanData() {
    const list = document.getElementById("listTransaksi");
    list.innerHTML = "";

    let pemasukan = 0;
    let pengeluaran = 0;

    transaksi.forEach(item => {
        if (item.tipe === "pemasukan") pemasukan += item.jumlah;
        else pengeluaran += item.jumlah;

        const div = document.createElement("div");
        div.className = "item";

        div.innerHTML = `
            <div>${item.deskripsi}</div>
            <div>
                Rp ${formatRupiah(item.jumlah)}
                <button onclick="hapusData(${item.id})">🗑️</button>
            </div>
        `;

        list.appendChild(div);
    });

    document.getElementById("totalPemasukan").innerText = formatRupiah(pemasukan);
    document.getElementById("totalPengeluaran").innerText = formatRupiah(pengeluaran);
    document.getElementById("saldo").innerText = formatRupiah(pemasukan - pengeluaran);

    updateChart();
}

// ================= DELETE =================
function hapusData(id) {
    idHapus = id;
    document.getElementById("modal").style.display = "flex";
}

function setupModal() {
    document.getElementById("btnHapus").onclick = () => {
        transaksi = transaksi.filter(t => t.id !== idHapus);
        simpanData();
        tampilkanData();
        document.getElementById("modal").style.display = "none";
    };
}

function batalHapus() {
    document.getElementById("modal").style.display = "none";
}

// ================= SAVE =================
function simpanData() {
    localStorage.setItem("transaksi", JSON.stringify(transaksi));
}

// ================= FORMAT =================
function formatRupiah(angka) {
    return Number(angka).toLocaleString("id-ID");
}

function formatInput(input) {
    let angka = input.value.replace(/\D/g, "");
    input.value = Number(angka).toLocaleString("id-ID");
}

// ================= CHART =================
function updateChart() {
    let pemasukan = 0;
    let pengeluaran = 0;

    transaksi.forEach(t => {
        if (t.tipe === "pemasukan") pemasukan += t.jumlah;
        else pengeluaran += t.jumlah;
    });

    const ctx = document.getElementById("chart").getContext("2d");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["Pemasukan", "Pengeluaran"],
            datasets: [{
                data: [pemasukan, pengeluaran],
                backgroundColor: ["#00c853", "#ff1744"]
            }]
        }
    });
}


// =========================
// MODE TOGGLE
// =========================
function toggleMode() {
    document.body.classList.toggle("dark");

    // simpan mode
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("mode", "dark");
    } else {
        localStorage.setItem("mode", "light");
    }
}

// =========================
// LOAD MODE SAAT START
// =========================
const savedMode = localStorage.getItem("mode");

if (savedMode === "dark") {
    document.body.classList.add("dark");
}

// ================= PWA SERVICE WORKER =================
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js")
            .then(() => console.log("SW Registered"))
            .catch(err => console.log("SW Error:", err));
    });
}