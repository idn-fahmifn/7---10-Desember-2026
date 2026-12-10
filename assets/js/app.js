let helloJs = "Hallo saya sedang belajar JavaScript";
helloJs = "Saat ini saya sedang Belajar JS";

const belajar = "Ini variable konstan";

let nama = "Fahmi";
let jurusan = "Teknik Informatika";
let hello = "Hallo nama saya " + nama + " Saya dari Jurusan " + jurusan;
hello = `Hallo nama saya ${nama} 
Saya dari jurusan ${jurusan}`;

console.log(helloJs);
console.log(belajar);
console.log(hello);

let angka = "10";
let angka2 = 30.5;
console.log(angka * angka2);
console.log(typeof angka);

let makan = true;
let nikah = false;
console.log(makan);
console.log(nikah);

let buah = ["anggur", "apel", "nanas", "Alpukat"];
console.log(buah);
console.log(buah[2]);

let mahasiswa = {
  nama: "Asep saefulloh",
  jurusan: "Teknik Informatika",
  ipk: 3.76,
  hobby: ["berenang", "futsal"],
  info: {
    domisili: "Jakarta",
    asal: "Kabupaten Bogor",
  },
};

console.log(mahasiswa);
console.log("Nama saya adalah : " + mahasiswa.nama);
console.log("saya berasal dari : " + mahasiswa.info.asal);
console.log("Jurusan saya adalah : " + mahasiswa["jurusan"]);

let libur = false;
let kerja = true;
let gajian = false;
let hiling = true;

// or / and
/**
 * OR ||
 * T + T = T
 * F + F = F
 * T + F = T
 *
 * AND &&
 * T + T = T
 * T + F = F
 * F + F = F
 *
 */

console.log(libur || hiling); // true
console.log(libur && hiling); // false

let bilangan1 = 10;
let bilangan2 = "10";
let bilangan3 = 50;

console.log(bilangan1 == bilangan2); //true
console.log(bilangan1 > bilangan2); //false
console.log(bilangan1 === bilangan2); //false
console.log(bilangan1 >= bilangan2); //true
console.log(bilangan1 != bilangan2); //false
console.log(bilangan1 !== bilangan2); //true

// menentukan predikat nilai
let nilai = 40;

// kondisi jika nilai bukan ngka

if (nilai === null || isNaN(nilai)) {
  console.log("input kamu salah");
} else {
  if (nilai < 0 || nilai > 100) {
    console.log("Masukan Nilai antara 1 - 100");
  } else if (nilai >= 85) {
    console.log("Nilai kamu baik sekali");
  } else if (nilai > 75) {
    console.log("Nilai kamu baik");
  } else if (nilai > 65) {
    console.log("Predikat kamu Cukup");
  } else {
    console.log("Kamu harus remedial");
  }
}

// gimana caranya agar : jika nilai > 100 dan nilai < 0 == Pesan Error

let hari = "senin";
switch (hari.toLowerCase()) {
  case "senin":
    console.log("Task hari ini adalah meeting pekanan");
    break;

  case "selasa":
    console.log("Task hari ini tim front end");
    break;

  case "rabu":
    console.log("Task hari ini adalah tim backend");
    break;

  case "kamis":
    console.log("Task hari ini adalah evaluasi");
    break;

  case "jumat":
    console.log("Work From Home");
    break;

  case "sabtu":
  case "minggu":
    console.log("Hari Libur");
    break;

  default:
    console.log("Silakan masukan kembali input hari anda");
    break;
}

// for loop

for (let i = 0; i < 10; i++) {
  console.log("Saya sedang mengulang " + i);
}

for (let i = 10; i >= 0; i--) {
  console.log("Perhitungan mundur.. " + i);
}

let mobil = ["pajero", "byd", "xenia", "avanza", "yaris", "fortuner", "ertiga"];
for (let i = 0; i < mobil.length; i++) {
  console.log("Data mobil ke.. " + i + " " + mobil[i]);
}

for (let i = 0; i < 10; i++) {
  // break = berhenti.
  // contunue = melewati.

  if (i == 5) {
    break;
  }

  console.log("Saya sedang mengulang " + i);
}

function login() {
  // while loop

  let inputPassword = prompt("Masukan password anda : ");
  const currentPassword = "belajarjs";

  while (currentPassword != inputPassword) {
    alert("🚨 Password Salah!");
    inputPassword = prompt("Masukan password anda : ");
  }

  alert(" ✅ Password benar!");
}

let sapa = (name) => {
  let nama = `Selamat datang, ${name}`;
  return nama;
};

// menghitung kelilig persegin panjang
// let panjang = Number(prompt("masukan panjang"));
// let lebar = Number(prompt("masukan lebar"));

function persegiPanjang(p, l) {
  // rumus keliling
  let keliling = 2 * (p + l);
  return keliling;
}

console.log(persegiPanjang(20, 10));
console.log(sapa("asep"));

// tambah :
function jumlah(a, b) {
  let hasil = a + b;
  return hasil;
}

function kurang(a, b) {
  let hasil = a - b;
  return hasil;
}

function kali(a, b) {
  let hasil = a * b;
  return hasil;
}

function bagi(a, b) {
  let hasil = a / b;
  return hasil;
}

function kalkulator() {
  let bilanganA = Number(prompt("Masukan angka pertama : "));
  let bilanganB = Number(prompt("Masukan angka kedua : "));
  let operator = prompt("masukan operator (+, -, /, *)");
  let result;

  switch (operator) {
    case "+":
      result = jumlah(bilanganA, bilanganB);
      alert(
        `Hasil dari ${bilanganA} ${operator} ${bilanganB} Adalah ${result} `,
      );
      break;

    case "-":
      result = kurang(bilanganA, bilanganB);
      alert(
        `Hasil dari ${bilanganA} ${operator} ${bilanganB} Adalah ${result} `,
      );
      break;

    case "/":
      result = bagi(bilanganA, bilanganB);
      alert(
        `Hasil dari ${bilanganA} ${operator} ${bilanganB} Adalah ${result} `,
      );
      break;

    case "*":
      result = kali(bilanganA, bilanganB);
      alert(
        `Hasil dari ${bilanganA} ${operator} ${bilanganB} Adalah ${result} `,
      );
      break;

    default:
      alert("Operator tidak diketahui");
      break;
  }
}

const judul = document.getElementById("title");
judul.textContent = "Judul ini sudah diubah";
judul.style.color = "#0088cc";

const tagline = document.querySelector(".tagline");
tagline.textContent = "Tagline diambil dari JS";
tagline.classList.add("text-red", "bg-blue");
tagline.classList.remove("uppercase");
tagline.innerHTML = `<span>ini adalah elemen baru</span>`;

const counter = document.querySelector(".counter");
counter.classList.add("text-large", "text-center");
let score = 0;

const tambah = document.getElementById("tambah");
const min = document.getElementById("kurang");

if (score === 0) {
  min.disabled = true;
}

tambah.addEventListener("click", () => {
  score += 1;
  counter.textContent = score;
  min.disabled = false;
});

min.addEventListener("click", () => {
  score -= 1;
  counter.textContent = score;

  if (score === 0) {
    min.disabled = true;
  }
});

// gimana agar gabisa minus? sudah 0 maka button mati.

console.log(judul);
console.log(tagline);


// Mengambil data dari API

async function getData() {
  try {
    // memanggil data menggunakan fetch API

    const api = "https://6b1a280c9db001fe3a88f1bd.mockapi.io/api/v1/foods"
    const res = await fetch(api)
    const data = await res.json()

    console.log(data)


  } catch (error) {
    console.log("ERROR", error)
  }
}

getData()