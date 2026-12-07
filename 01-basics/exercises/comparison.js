let per1 = 5 === "5";
let per12 = 5 == "5";
let per2 = 0 === false;
let per22 = 0 == false;
let per3 = null === undefined;
let per32 = null == undefined;
let per4 = NaN === NaN;
let per42 = NaN == NaN;
let per5 = 10 > 9;
let per6 = 1 === 1;

console.log(per1);//false   -   false
console.log(per12);//true   -   true
console.log(per2);//false   -   false
console.log(per22);//true   -   true
console.log(per3);//false   -   false
console.log(per32);//false  -   true
console.log(per4);//true    -   false
console.log(per42);//false  -   false
console.log(per5);//true    -   true
console.log(per6);//true    -   true


let x = null;
console.log(x === typeof null)



function kelompokUmur(number) {
    if (number < 11 ){
        return "Anak-anak";
    } else if (number >= 11 && number < 17){
        return "Remaja";
    } else {
        return "Dewasa";
    }
}

console.log(kelompokUmur(66));