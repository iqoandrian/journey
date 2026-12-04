// tugas: bikin variabel

const nama = "Nami";
let nomor = 30;
let tambahAbjad = "170" + 1;
let kurangAbjad = "55" - 1;
let tidakDefinisi = typeof undefined;
let kosong = typeof null;
let bagi = 24 / 3;
let sisaBagi = 7 % 3;
let nolKoma = 0.1 + 0.2;

// prediksi output
console.log(nama); //Nami
console.log(nomor); //30
console.log(tambahAbjad); //171
console.log(kurangAbjad); //54
console.log(tidakDefinisi); //undefined
console.log(kosong); //undefined
console.log(bagi); //8
console.log(sisaBagi); //1
console.log(nolKoma); //0.3

//prediksi tipe
console.log("-------"); //batas cek
console.log(typeof nama); //string
console.log(typeof nomor); //number
console.log(typeof tambahAbjad); //NaN
console.log(typeof kurangAbjad); //string
console.log(typeof tidakDefinisi); //undefined
console.log(typeof kosong); //undefined
console.log(typeof bagi); //number
console.log(typeof sisaBagi); //number
console.log(typeof nolKoma); //number