let helloJs = "Hallo saya sedang belajar JavaScript" 
helloJs = "Saat ini saya sedang Belajar JS"

const belajar = 'Ini variable konstan'


let nama = "Fahmi"
let jurusan = "Teknik Informatika"
let hello = "Hallo nama saya " + nama + 
" Saya dari Jurusan " + jurusan
hello = `Hallo nama saya ${nama} 
Saya dari jurusan ${jurusan}`

console.log(helloJs)
console.log(belajar)
console.log(hello)

let angka = "10"
let angka2 = 30.5
console.log(angka * angka2)
console.log(typeof(angka))

let makan = true
let nikah = false
console.log(makan)
console.log(nikah)

let buah = ["anggur", "apel", "nanas", "Alpukat"]
console.log(buah)
console.log(buah[2])


let mahasiswa = {
    "nama" : "Asep saefulloh",
    "jurusan" : "Teknik Informatika",
    "ipk" : 3.76,
    "hobby" : ["berenang", "futsal"],
    "info" : {
        "domisili" : "Jakarta", 
        "asal" : "Kabupaten Bogor"
    }
}

console.log(mahasiswa)
console.log("Nama saya adalah : " + mahasiswa.nama)
console.log("saya berasal dari : " + mahasiswa.info.asal)
console.log("Jurusan saya adalah : " + mahasiswa['jurusan'])

