// variabel untuk menyimpan porsi makan kucing
// dengan nilai awal nol (0))
let porsi = 0

// siapkan aset suara di variabel
let suaramakan = new Audio("koinn.mp3")
let suaramain = new Audio("berkurang.mp3")
let suarareset = new Audio("reset.mp3")

function tabung() {
  // efek suara makan  
  suaramakan.currentTime = 0
  suaramakan.play()
  
  // 1. ambil teks dari input angkakotak teks
  let teksinput = document.getElementById('input-koin').value
  
  // 2. ubah string menjadi angka
  let jumlahmakanan = Number(teksinput)
  
  // 3. operasi penjumlahan angka
  porsi = porsi  + jumlahmakanan
  
  updatetampilan()
}

// fungsi mengajak main kucing (porsi dikurangi 1)
function tarik() {
  // efek suara main
suaramakan.currentTime = 0
  suaramakan.play()
  
  // 1. ambil teks dari input angkakotak teks
  let teksinput = document.getElementById('input-koin').value
  
  // 2. ubah string menjadi angka
  let jumlahmakanan = Number(teksinput)
  
  // 3. operasi penjumlahan angka
  porsi = porsi  - jumlahmakanan
  
  updatetampilan()
}

function reset() {
  // efek suara reset
  suarareset.currentTime = 0
  suarareset.play()
  
  porsi = 0
  
  updatetampilan()
}

// fungsi untuk memperbarui tampilan html
function updatetampilan() {
  // update angka porsi makan
  document.getElementById('teks-porsi').innerText = porsi
  
  if (porsi >= 40) {
    // ganti gambar kucing menjadi kucing gemuk
    document.getElementById('foto-koin').src = "diamond.jpg"
    
    // menampilkan tulisan kucing gemuk
    document.getElementById('status-koin').innerText = "💎 kaya"
  } else if (porsi >= 20) {
    // ganti gambar kucing menjadi kucing sedang
    document.getElementById('foto-koin').src = "uang.jpg"
    
    // menampilkan tulisan kucing sedang
    document.getElementById('status-koin').innerText = "💸 mulai kaya"
  } else {
    // ganti gambar kucing menjadi kucing kurus 
    document.getElementById('foto-koin').src = "koin.jpg"
    
    // menampilkan tulisan kucing kurus 
    document.getElementById('status-koin').innerText = "🪙 koin"
  }
}