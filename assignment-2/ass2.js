// task 1
for (let i = 2; i <= 100; i += 2) {
  console.log(i);
}


// task 2
function calculate(a, b, operation) {
  switch (operation) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      return b !== 0 ? a / b : 'Cannot divide by zero';
    default:
      return 'Invalid operation';
  }
}


// task 3
function findTax(salary) {
  let taxRate;

  switch (true) {
    case salary > 0 && salary <= 500000:
      taxRate = 0;
      break;
    case salary > 500000 && salary <= 1000000:
      taxRate = 0.1;
      break;
    case salary > 1000000 && salary <= 1500000:
      taxRate = 0.2;
      break;
    case salary > 1500000:
      taxRate = 0.3;
      break;
    default:
      return "Invalid salary";
  }

  const tax = salary * taxRate;
  return tax;
}


// task 4
function sumOfProducts(n1, n2) {
  const s1 = n1.toString().split('').reverse();
  const s2 = n2.toString().split('').reverse();

  let sum = 0;
  const maxLength = Math.max(s1.length, s2.length);

  for (let i = 0; i < maxLength; i++) {
    const d1 = Number(s1[i] || 0);
    const d2 = Number(s2[i] || 0);
    sum += d1 * d2;
  }

  return sum;
}

