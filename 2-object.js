let buku = {
  id: 1,
  judul: "Bumi Manusia",
  penulis: "Pramoedya Ananta Toer",
  harga: 95000,
  detail: {
    tahun: 1980,
    halaman: 535
  }
};

console.log(buku.judul);
console.log(buku["penulis"]);
console.log(buku.detail.tahun);

let daftarBuku = ["Laskar Pelangi", "Bumi Manusia", "Sang Pemimpi"];
console.log(daftarBuku[0]);
console.log(daftarBuku[1]);
console.log(daftarBuku.length);