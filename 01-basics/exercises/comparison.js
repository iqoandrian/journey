let banding1 = 5 === "5";
let banding12 = 5 == "5";
let banding2 = 0 === false;
let banding22 = 0 == false;
let banding3 = null === undefined;
let banding32 = null == undefined;
let banding4 = NaN === NaN;
let banding42 = NaN == NaN;
let banding5 = 10 > 9;
let banding6 = 1 === 1;

console.log(banding1);//false   -   false
console.log(banding12);//true   -   true
console.log(banding2);//false   -   false
console.log(banding22);//true   -   true
console.log(banding3);//false   -   false
console.log(banding32);//false  -   true
console.log(banding4);//true    -   false
console.log(banding42);//false  -   false
console.log(banding5);//true    -   true
console.log(banding6);//true    -   true


let x = null;
if (x === null) {
    console.log("Null");
}




function kelompokUmur(number) {
    if (number < 11 ){
        return "Anak-anak";
    } else if (number >= 11 && number < 17){
        return "Remaja";
    } else {
        return "Dewasa";
    }
}

console.log(kelompokUmur(0));//Anak-anak
console.log(kelompokUmur(11));//Remaja
console.log(kelompokUmur(17));//Dewasa