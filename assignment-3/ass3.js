// // question 1
// let states = ["Andhra Pradesh", "Bihar", "Odisha", "Punjab", "Uttar Pradesh", "Maharashtra", "Tamil Nadu", "Assam"];

// let filteredStates = states.filter(state => !/^[aeiou]/i.test(state));
// console.log(filteredStates);

// // question 2
// let str = 'I love my India';
// let reversed = str.split(' ').reverse().join(' ');
// console.log(reversed);


// // question 3
// let arr = 'INDIA'.split('');
// arr.splice(3, 2, 'O', 'N', 'E', 'S', 'I', 'A');
// let result = arr.join('');
// console.log(result); // 'INDONESIA'


// // question 4
// let input = "Javascript is everywhere now!";
// let vowels = input.match(/[aeiou]/gi)?.length || 0;
// let consonants = input.match(/[bcdfghjklmnpqrstvwxyz]/gi)?.length || 0;

// console.log("Vowels:", vowels);       // e.g., 9
// console.log("Consonants:", consonants); // e.g., 15


// // question 5
// function correctfn(str, wrong, correct) {
//   return str.replace(wrong, correct);
// }

// console.log(correctfn("He is wrng guy", "wrng", "wrong"));
// // Output: "He is wrong guy"


// // question 6
// let inputArr = [1, 2, 3, 9, 10, 7, 5, 4, 3];
// let output = inputArr.filter(num => num > 5);
// console.log(output); // [9, 10, 7]


// // question 7
// const students = [
//   { name: "Ram", scores: [80, 70, 60] },
//   { name: "Mohan", scores: [80, 70, 90] },
//   { name: "Sai", scores: [60, 70, 80] },
//   { name: "Hemang", scores: [90, 90, 80, 80] },
// ];

// let result = students.map(student => {
//   let avg = student.scores.reduce((a, b) => a + b, 0) / student.scores.length;
//   return { name: student.name, average: avg };
// });

// console.log(result);


// // question 8
// function repeatedSum(num) {
//   while (num >= 10) {
//     num = num.toString().split('').reduce((a, b) => a + +b, 0);
//   }
//   return num;
// }

// console.log(repeatedSum(456)); // 6


// // question 9
// function countWords(paragraph) {
//   return paragraph.trim().split(/\s+/).length;
// }

// console.log(countWords("This is a paragraph with multiple words."));
// // Output: 7


// // question 10
// function reverseStr(str) {
//   return str.split('').reverse().join('');
// }

// console.log(reverseStr("Hello")); // "olleH"


// // question 11
// let input = {
//   student1: {
//     subject1: 44,
//     subject2: 56,
//     subject3: 87,
//     subject4: 97,
//     subject5: 37
//   },
//   student2: {
//     subject1: 44,
//     subject2: 56,
//     subject3: 87,
//     subject4: 97,
//     subject5: 37
//   },
//   student3: {
//     subject1: 44,
//     subject2: 56,
//     subject3: 87,
//     subject4: 97,
//     subject5: 37
//   }
// };

// let output = Object.entries(input).map(([key, subjects]) => {
//   let scores = Object.values(subjects);
//   let avg = scores.reduce((a, b) => a + b, 0) / scores.length;
//   return { [key]: { average: avg } };
// });

// console.log(output);

