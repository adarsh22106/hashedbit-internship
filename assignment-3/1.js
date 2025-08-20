let states = ["Andhra Pradesh", "Bihar", "Odisha", "Punjab", "Uttar Pradesh", "Maharashtra", "Tamil Nadu", "Assam"];

let filteredStates = states.filter(state => !/^[aeiou]/i.test(state));
console.log(filteredStates);
