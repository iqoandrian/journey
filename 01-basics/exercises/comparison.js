let per1 = 5 === "5";
let per2 = 0 === false;
let per3 = null === undefined;
let per4 = NaN === NaN;
let per5 = 10 > 9;
let per6 = 1 === 1;

console.log(per1);//false   -   false
console.log(per2);//false   -   false
console.log(per3);//false   -   false
console.log(per4);//true    -   false
console.log(per5);//true    -   true
console.log(per6);//true    -   true



function tarifCukur(number) {
    if (0,1,2,3,4,5,6,7,8,9){
        return "Anak-anak";
    } else if (10,11,12,13,14,15,16){
        return "Remaja";
    } else {
        return "Dewasa";
    }
}

console.log(tarifCukur, 6);