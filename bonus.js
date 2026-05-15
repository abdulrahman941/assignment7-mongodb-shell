


export function romantoint(s=""){
    if(!s)return 0
 const romanMap={
    "I":1,
    "V":5,
    "X":10,
    "L":50,
    "C":100,
    "D":500,
    "M":1000
 }
let total=0
for(let i=0;i<s.length;i++){
    let currentval=romanMap[s[i]]
    let nextval=romanMap[s[i+1]]

    if(nextval>currentval){
        total-=currentval
    }else{
        total+=currentval
    }
}
return total
}

console.log(romantoint("III"));
console.log(romantoint("LVIII"));
console.log(romantoint("MCMXCIV"));


