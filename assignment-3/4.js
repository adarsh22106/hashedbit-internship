let input = "Javascript is everywhere now!";
let vowels = input.match(/[aeiou]/gi)?.length || 0;
let consonants = input.match(/[bcdfghjklmnpqrstvwxyz]/gi)?.length || 0;

console.log("Vowels:", vowels);
console.log("Consonants:", consonants);
