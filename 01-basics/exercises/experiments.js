const nama = "Nami";
let nomor = 30;
let tambahAbjad = "170" + 1;
let kurangAbjad = "55" - 1;
let tidakDefinisi = typeof undefined;
let kosong = typeof null;
let bagi = 24 / 3;
let sisaBagi = 7 % 3;
let nolKoma = 0.1 + 0.2;

//Percobaan reassign dan redeclare variabel dengan const dan let
//let nama = "Baru";
//console.log(nama);

//nama = "Baru2"
//console.log(nama);

//let nomor = 25;
//console.log(nomor);

nomor = 26;
console.log(nomor); //dibagian ini nilai berhasil diubah

let try1 = "abc" - 1;
let try2 = "55" * "55";
let try3 = "5" + "5";
let try4 = +"55";

console.log(try1);//ab
console.log(try2);//110
console.log(try3);//55
console.log(try4);//55

console.log("---");
console.log(typeof try1);//string
console.log(typeof try2);//number
console.log(typeof try3);//number
console.log(typeof try4);//number