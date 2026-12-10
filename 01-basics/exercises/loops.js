const nama = "Messi";
let umur = 34;

console.log(`Nama saya ${nama} umur saya ${umur}`);//Nama saya Messi umur saya 34
console.log(`${1 + 2}`);//3
console.log("1 + 2 = " + 1 + 2);//1 + 2 = 3

for (let i = 1; i < 11; i++) {
    console.log(i);//1,2,3,4,5,6,7,8,9,10
}

let total = 0;
for (let i = 1; i <= 100; i++) {
    total += i;
}
console.log(total);//kalo sampe 4 hasilnya 10, kalo sampe 100 banyak => 5050

let sisa = 5;
while (sisa >= 1) {
    console.log(sisa);//5,4,3,2,1
    sisa--;
}

for (let i = 1; i <= 30; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("Fizzbuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}